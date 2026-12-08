"""Serve the installed physics tutor on loopback and optionally render spoken answers."""
import argparse
import errno
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from threading import Lock
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import URLError
from urllib.request import urlopen
from urllib.parse import urlsplit
import webbrowser

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
sys.path.insert(0, str(ROOT / "tools/voice"))
from render import generate_takes, contents

CACHE = Path(os.environ.get("XDG_CACHE_HOME", Path.home() / ".cache")) / "at-the-blackboard/voice"
render_lock = Lock()


def engine_ready(ferox):
    if not ferox:
        return False
    production = ferox / "tmp/golden-flux-voice-production"
    cast = production / "casting/local-qwen"
    return all(p.exists() for p in [ferox / "scripts/generate-golden-flux-voices.py",
               production / "voice-references-qwen.json", cast / "c-engine/qwen_tts",
               cast / "models/Qwen3-TTS-12Hz-0.6B-Base"])


def recording(ferox, text):
    CACHE.mkdir(parents=True, exist_ok=True, mode=0o700)
    digest = hashlib.sha256(text.encode()).hexdigest()
    result = CACHE / (digest + ".ogg")
    if result.exists():
        return result
    with tempfile.TemporaryDirectory(dir=CACHE) as directory:
        work = Path(directory)
        # Ferox verifies the reference and model hashes before reusing a cast profile.
        profiles = CACHE / "profiles"
        profiles.mkdir(exist_ok=True, mode=0o700)
        (work / "bank").mkdir()
        (work / "bank/.qwen-voices").symlink_to(profiles, target_is_directory=True)
        bank = generate_takes(ferox, work, [text])
        src = contents(bank / "feynman/index.json")["clips"]["feynman"][text]
        (bank / src).replace(result)
    return result


class TutorHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DOCS), **kwargs)

    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Frame-Options", "DENY")
        super().end_headers()

    def valid_host(self):
        if self.headers.get("Host") == self.server.authority:
            return True
        self.send_error(403)
        return False

    def list_directory(self, path):
        self.send_error(404)
        return None

    def send_head(self):
        if not self.valid_host():
            return None
        target = Path(self.translate_path(self.path)).resolve()
        if not target.is_relative_to(DOCS.resolve()):
            self.send_error(403)
            return None
        # Browsers request ranges when the learner scrubs a music or speech track.
        header = self.headers.get("Range")
        if header and target.is_file() and target.suffix in {".mp3", ".ogg"}:
            size = target.stat().st_size
            match = re.fullmatch(r"bytes=(\d*)-(\d*)", header)
            if match and any(match.groups()):
                first, last = match.groups()
                start = int(first) if first else max(0, size - int(last))
                end = min(int(last), size-1) if first and last else size-1
                if 0 <= start <= end:
                    self.send_response(206)
                    self.send_header("Content-Type", self.guess_type(str(target)))
                    self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
                    self.send_header("Accept-Ranges", "bytes")
                    self.send_header("Content-Length", str(end-start+1))
                    self.end_headers()
                    f = target.open("rb")
                    f.seek(start)
                    self.byte_count = end-start+1
                    return f
            self.send_error(416)
            return None
        return super().send_head()

    def copyfile(self, source, output):
        left = getattr(self, "byte_count", None)
        if left is None:
            return super().copyfile(source, output)
        while left:
            block = source.read(min(65536, left))
            if not block:
                break
            output.write(block)
            left -= len(block)

    def do_GET(self):
        if urlsplit(self.path).path != "/__voice/status":
            return super().do_GET()
        if not self.valid_host():
            return
        data = json.dumps({"app":"at-the-blackboard", "available": engine_ready(self.server.ferox)}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if not self.valid_host():
            return
        if self.path != "/__voice/render":
            return self.send_error(404)
        if self.headers.get("Origin") != "http://" + self.server.authority:
            return self.send_error(403)
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if self.headers.get_content_type() != "application/json" or not 0 < length <= 32768:
                return self.send_error(400)
            data = json.loads(self.rfile.read(length))
            text = data.get("text") if isinstance(data, dict) else None
            if not isinstance(text, str) or not 0 < len(text.strip()) <= 8000:
                return self.send_error(400)
        except (ValueError, UnicodeError):
            return self.send_error(400)
        if not engine_ready(self.server.ferox):
            return self.send_error(424)
        if not render_lock.acquire(blocking=False):
            return self.send_error(503)
        try:
            audio = recording(self.server.ferox, text.strip())
            self.send_response(200)
            self.send_header("Content-Type", "audio/ogg")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(audio.stat().st_size))
            self.end_headers()
            with audio.open("rb") as f:
                shutil.copyfileobj(f, self.wfile)
        except (BrokenPipeError, ConnectionResetError):
            pass
        except (OSError, subprocess.SubprocessError, ValueError, KeyError):
            self.send_error(500)
        finally:
            render_lock.release()


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--open", action="store_true", help="Open the tutor in your default browser")
    p.add_argument("--port", type=int, default=52481)
    p.add_argument("--ferox", type=Path)
    args = p.parse_args()
    authority = f"127.0.0.1:{args.port}"
    url = "http://" + authority
    ferox = args.ferox
    if not ferox and os.environ.get("FEROXWORKS_ROOT"):
        ferox = Path(os.environ["FEROXWORKS_ROOT"])
    if not DOCS.joinpath("index.html").exists():
        p.error("Install the tutor using linux/install.py first.")
    try:
        server = ThreadingHTTPServer(("127.0.0.1", args.port), TutorHandler)
    except OSError as exc:
        if exc.errno != errno.EADDRINUSE:
            raise
        try:
            with urlopen(url + "/__voice/status", timeout=2) as response:
                existing = json.load(response).get("app") == "at-the-blackboard"
        except (URLError, ValueError, OSError):
            existing = False
        if not existing:
            p.error("The local tutor port is in use by another program.")
        if args.open:
            webbrowser.open(url)
        return
    server.authority = authority
    server.ferox = ferox.resolve() if ferox else None
    if args.open:
        webbrowser.open(url)
    with server:
        server.serve_forever()


if __name__ == "__main__":
    main()
