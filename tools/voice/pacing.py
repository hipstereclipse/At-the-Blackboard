"""Insert listening pauses at aligned sentence breaks without slowing the voice."""
from array import array
from pathlib import Path
import subprocess
import sys

RATE = 48000
PAUSE_MS = 320
DEFINITION_PAUSE_MS = 2200


def render_paced(source: Path, target: Path, offsets_ms, lecture_handoff, pause_ms=PAUSE_MS):
    raw = subprocess.check_output(["ffmpeg", "-nostdin", "-v", "error", "-i", str(source),
                                   "-f", "s16le", "-ac", "1", "-ar", str(RATE), "-"])
    speech = array("h", raw)
    if sys.byteorder != "little":
        speech.byteswap()
    result = array("h")
    silence = array("h", [0]) * (RATE * pause_ms // 1000)
    fade = RATE * 3 // 1000
    start = 0
    for ms in offsets_ms:
        cut = round(ms * RATE / 1000)
        if not start + fade < cut < len(speech) - fade:
            raise ValueError(f"Invalid sentence boundary {ms} ms in {source.name}")
        # Ease three milliseconds of the quiet valley on each side to zero.
        for j in range(fade):
            speech[cut - 1 - j] = round(speech[cut - 1 - j] * j / fade)
            speech[cut + j] = round(speech[cut + j] * j / fade)
        result.extend(speech[start:cut])
        result.extend(silence)
        start = cut
    result.extend(speech[start:])
    if lecture_handoff:
        result.extend(silence)
    if sys.byteorder != "little":
        result.byteswap()
    tmp = target.with_suffix(".part")
    try:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(RATE),
                        "-ac", "1", "-i", "-", "-c:a", "libopus", "-b:a", "48k", "-f", "ogg",
                        str(tmp)], input=result.tobytes(), check=True)
        tmp.replace(target)
    finally:
        tmp.unlink(missing_ok=True)
