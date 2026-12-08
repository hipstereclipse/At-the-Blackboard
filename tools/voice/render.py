"""Build and package the Blackboard recordings using the Feroxworks production cast."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
from zipfile import ZIP_DEFLATED, ZipFile

from pacing import DEFINITION_PAUSE_MS, PAUSE_MS, render_paced

ROOT = Path(__file__).resolve().parents[2]
APP = ROOT / "docs"
LINES = Path(__file__).with_name("lines.json")


def contents(path):
    return json.loads(path.read_text(encoding="utf-8"))


def flatten(tree, prefix=""):
    if isinstance(tree, str):
        yield prefix, tree
        return
    items = tree.items() if isinstance(tree, dict) else enumerate(tree)
    for key, child in items:
        yield from flatten(child, f"{prefix}/{key}".lstrip("/"))


def package_tutor():
    app = APP
    with tempfile.NamedTemporaryFile(dir=ROOT, prefix=".blackboard-", suffix=".zip", delete=False) as f:
        temporary = Path(f.name)
    try:
        with ZipFile(temporary, "w", ZIP_DEFLATED, compresslevel=8) as archive:
            for path in sorted(app.rglob("*")):
                if path.is_file():
                    archive.write(path, path.relative_to(app))
            for extra in [ROOT / "linux/install.py", ROOT / "linux/launch.py", ROOT / "tools/voice/render.py", ROOT / "tools/voice/pacing.py", ROOT / "README.md"]:
                archive.write(extra, extra.relative_to(ROOT))
        with ZipFile(temporary) as archive:
            bad = archive.testzip()
            if bad:
                raise ValueError(f"Could not verify {bad} in release archive")
        temporary.replace(ROOT / "At-the-Blackboard.zip")
    finally:
        temporary.unlink(missing_ok=True)


def install(bank, lines, complete=True):
    index = contents(bank / "feynman/index.json")["clips"]["feynman"]
    if complete and set(lines.values()) - set(index):
        raise ValueError("Voice bank is incomplete.")
    dest = APP / "assets/voice"
    dest.mkdir(parents=True, exist_ok=True)
    packed = APP / "voice-bank.js"
    header = "const recordedVoice = "
    previous = {}
    if packed.exists():
        previous = json.loads(packed.read_text().removeprefix(header).removesuffix(";\n"))
    pauses = contents(LINES.with_name("sentence-pauses.json"))
    manifest = {}
    for key, text in lines.items():
        if text not in index:
            continue
        source = bank / index[text]
        original = source.read_bytes()
        digest = hashlib.sha256(original).hexdigest()
        offsets = pauses.get(digest, [])
        lesson, _, stage = key.partition("/")
        handoff = lesson != "shared" and stage in {"orientation", "foundation", "explain", "symbols", "worked", "review"}
        pause_ms = DEFINITION_PAUSE_MS if stage in {"symbols", "review"} else PAUSE_MS
        target = dest / source.name
        if offsets or handoff:
            recipe = json.dumps([digest, pause_ms, offsets, handoff]).encode()
            version = hashlib.sha256(recipe).hexdigest()[:12]
            target = dest / f"{source.stem}-{version}.ogg"
            changed = not target.exists()
            if changed:
                render_paced(source, target, offsets, handoff, pause_ms)
        else:
            changed = not target.exists() or original != target.read_bytes()
            if changed:
                tmp = target.with_suffix(".part")
                shutil.copyfile(source, tmp)
                tmp.replace(target)
        fallback = target.with_suffix(".mp3")
        if changed or not fallback.exists():
            temporary = fallback.with_suffix(".mp3.part")
            try:
                subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", str(target),
                                "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "64k",
                                "-f", "mp3", str(temporary)], check=True)
                temporary.replace(fallback)
            finally:
                temporary.unlink(missing_ok=True)
        duration = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
                             "format=duration", "-of", "csv=p=0", str(target)], text=True))
        manifest[key] = {"duration": round(duration, 3), "file": "assets/voice/" + target.name,
                         "fallback": "assets/voice/" + fallback.name, "text": text}
        if handoff:
            manifest[key]["sentenceStarts"] = [0] + [
                round((ms + pause_ms * n) / 1000, 3) for n, ms in enumerate(offsets, 1)
            ]
    temporary = packed.with_suffix(".tmp")
    temporary.write_text(header + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n")
    temporary.replace(packed)
    if complete:
        current_paths = {row["file"] for row in manifest.values()}
        for row in previous.values():
            stale = (APP / row["file"]).resolve()
            if stale.parent == dest.resolve() and stale.suffix == ".ogg" and row["file"] not in current_paths:
                stale.unlink(missing_ok=True)
                stale.with_suffix(".mp3").unlink(missing_ok=True)
    print(f"Installed {len(manifest)} voice lines.", flush=True)


def generate_takes(ferox, staging, texts):
    staging.mkdir(parents=True, exist_ok=True)
    production = ferox / "tmp/golden-flux-voice-production"
    script = ferox / "scripts/generate-golden-flux-voices.py"
    profile = contents(production / "voice-references-qwen.json")["feynman"]
    profile["audio"] = str((production / profile["audio"]).resolve())
    references = staging / "reference.json"
    references.write_text(json.dumps({"feynman": profile}))
    catalogue = staging / "catalogue.json"
    utterances = [{"speaker": "feynman", "text": text,
                   "id": hashlib.sha256(("feynman\0" + text).encode()).hexdigest()[:24]}
                  for text in dict.fromkeys(texts)]
    catalogue.write_text(json.dumps({"schemaVersion": 1, "lines": utterances}))
    qwen = production / "casting/local-qwen"
    bank = staging / "bank"
    env = {**os.environ, "QWEN_BATCH_MAX_PROMPT": "1024", "QWEN_MAX_REQUEST_S": "600",
           "QWEN_BATCH_MAX_FRAMES": "750"}
    # The Feroxworks engine listens on a socket. Give it a loopback-only network namespace.
    command = ["unshare", "--user", "--map-root-user", "--net", "sh", "-c",
               'ip link set lo up && exec "$@"', "blackboard-voice"]
    subprocess.run(command + [sys.executable, str(script), str(catalogue), "--engine", "qwen-local",
                    "--qwen-binary", str(qwen / "c-engine/qwen_tts"), "--qwen-model",
                    str(qwen / "models/Qwen3-TTS-12Hz-0.6B-Base"), "--voice-references",
                    str(references), "--output", str(bank), "--qwen-batch", "2",
                    "--max-bytes", "400", "--format", "opus", "--opus-bitrate", "24"],
                   env=env, check=True)
    return bank


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ferox", required=True, type=Path)
    parser.add_argument("--staging", required=True, type=Path)
    parser.add_argument("--stage-only", action="store_true", help="Leave the original takes in staging for sentence alignment")
    parser.add_argument("--check-in-only", action="store_true", help="Render the bundled spoken chat check-in")
    args = parser.parse_args()
    staging = args.staging.resolve()
    if args.check_in_only:
        text = "Are you satisfied?"
        bank = generate_takes(args.ferox.resolve(), staging / "chat-check-in", [text])
        original = bank / contents(bank / "feynman/index.json")["clips"]["feynman"][text]
        dest = APP / "assets/chat-voice"
        dest.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(original, dest / "satisfied.ogg")
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", str(original), "-map_metadata",
                        "-1", "-c:a", "libmp3lame", "-b:a", "64k", str(dest / "satisfied.mp3")], check=True)
        return
    lines = dict(flatten(contents(LINES)))
    bank = generate_takes(args.ferox.resolve(), staging, lines.values())
    if not args.stage_only:
        install(bank, lines)
        package_tutor()


if __name__ == "__main__":
    main()
