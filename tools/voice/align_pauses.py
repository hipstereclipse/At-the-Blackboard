"""Align punctuation to the original staged performances, then build the tutor.

Run in the offline Whisper environment with --model <small.pt> --staging <bank parent>
after render.py --stage-only. Checked-in timings suffice for the shipped recordings.
"""
import argparse
import hashlib
import json
import re
from pathlib import Path

import numpy as np
import torch
import whisper
from whisper.audio import HOP_LENGTH, SAMPLE_RATE, load_audio, log_mel_spectrogram, pad_or_trim
from whisper.timing import find_alignment
from whisper.tokenizer import get_tokenizer

from render import LINES, contents, flatten, install, package_tutor


def quiet_boundary(energy, lower, upper, center):
    start = int(lower * SAMPLE_RATE)
    end = int(upper * SAMPLE_RATE)
    if end <= start:
        start = max(0, int(center * SAMPLE_RATE) - 1280)
        end = min(len(energy), int(center * SAMPLE_RATE) + 1280)
    samples = np.arange(start, end, 80)
    db = 20 * np.log10(energy[samples] + 1e-8)
    quiet = np.flatnonzero(db < min(-40, float(db.min()) + 10))
    groups = np.split(quiet, np.flatnonzero(np.diff(quiet) != 1) + 1)
    valleys = [group for group in groups if len(group) >= 3]
    if valleys:
        def distance(group):
            lo, hi = samples[group[[0, -1]]] / SAMPLE_RATE
            return abs(np.clip(center, lo, hi) - center) - min(.1, hi - lo) * .4
        valley = min(valleys, key=distance)
        index = valley[len(valley) // 2]
    else:
        index = np.argmin(db + 30 * np.abs(samples / SAMPLE_RATE - center))
    return round(float(samples[index]) * 1000 / SAMPLE_RATE)


def align(model, tokenizer, path, text):
    text = " " + text
    boundaries = {m.end() for m in re.finditer(r"[.!?](?=\s+\S)", text)}
    audio = load_audio(str(path))
    mel = log_mel_spectrogram(pad_or_trim(audio), model.dims.n_mels)
    with torch.no_grad():
        words = find_alignment(model, tokenizer, tokenizer.encode(text), mel, len(audio) // HOP_LENGTH)
    if "".join(word.word for word in words) != text:
        raise ValueError(f"Alignment does not match the script for {path.name}")
    energy = np.sqrt(np.maximum(0, np.convolve(audio.astype("float64") ** 2, np.ones(320) / 320, mode="same")))
    offsets = []
    pos = 0
    for i, word in enumerate(words):
        pos += len(word.word)
        if pos in boundaries:
            low = max(.04, word.start - .24, words[i - 1].start if i else 0)
            high = min(len(audio)/SAMPLE_RATE - .04, word.end + .22, words[i + 1].end)
            offsets.append(quiet_boundary(energy, low, high, (word.start + word.end) / 2))
    if len(offsets) != len(boundaries):
        raise ValueError(f"Missing sentence boundary in {path.name}")
    return offsets


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", required=True, type=Path)
    parser.add_argument("--staging", required=True, type=Path)
    args = parser.parse_args()
    bank = args.staging / "bank"
    source = contents(bank / "feynman/index.json")["clips"]["feynman"]
    lines = dict(flatten(contents(LINES)))
    path = LINES.with_name("sentence-pauses.json")
    timings = contents(path) if path.exists() else {}
    torch.set_num_threads(3)
    model = whisper.load_model(str(args.model), device="cpu")
    tokenizer = get_tokenizer(model.is_multilingual, language="en", task="transcribe")
    for text in lines.values():
        if not re.search(r"[.!?]\s+\S", text):
            continue
        original = bank / source[text]
        digest = hashlib.sha256(original.read_bytes()).hexdigest()
        if digest not in timings:
            timings[digest] = align(model, tokenizer, original, text)
            temporary = path.with_suffix(".tmp")
            temporary.write_text("{\n" + ",\n".join("  " + json.dumps(k) + ": " + json.dumps(v) for k, v in sorted(timings.items())) + "\n}\n")
            temporary.replace(path)
    install(bank, lines)
    package_tutor()


if __name__ == "__main__":
    main()
