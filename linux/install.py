"""Install At the Blackboard in the current user's Linux application menu."""
import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]


def exec_arg(value):
    # Desktop Entry Exec quoting is independent of shell quoting.
    value = str(value).replace("%", "%%")
    for char in ('\\', '"', '$', chr(96)):
        value = value.replace(char, '\\' + char)
    return '"' + value.replace('\\', '\\\\') + '"'


def install(ferox):
    data = Path(os.environ.get("XDG_DATA_HOME", Path.home() / ".local/share")).resolve()
    app = data / "at-the-blackboard"
    menus = data / "applications"
    menus.mkdir(parents=True, exist_ok=True)
    source = ROOT / "docs" if (ROOT / "docs/index.html").exists() else ROOT
    if not (source / "index.html").is_file():
        raise ValueError("The extracted tutor files must accompany this installer.")
    # Stage a complete replacement beside the existing version.
    with tempfile.TemporaryDirectory(dir=data) as temporary:
        stage = Path(temporary) / "new"
        stage.mkdir()
        docs = stage / "docs"
        docs.mkdir()
        for p in source.iterdir():
            if p.is_file() and p.suffix in {".html", ".js", ".css"}:
                shutil.copy2(p, docs / p.name)
        shutil.copytree(source / "assets", docs / "assets")
        for rel in ["linux/launch.py", "tools/voice/render.py", "tools/voice/pacing.py"]:
            path = stage / rel
            path.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(ROOT / rel, path)
        previous = Path(temporary) / "previous"
        if app.exists():
            if not (app / "linux/launch.py").is_file():
                raise ValueError(f"An unrelated directory already exists at {app}")
            app.rename(previous)
        try:
            stage.rename(app)
        except OSError:
            if previous.exists():
                previous.rename(app)
            raise
    args = [sys.executable, app / "linux/launch.py", "--open"]
    if ferox:
        args += ["--ferox", ferox.expanduser().resolve()]
    icon = str(app / "docs/assets/mark.svg").replace("\\","\\\\")
    entry = "\n".join(["[Desktop Entry]", "Version=1.0", "Type=Application", "Name=At the Blackboard",
                       "Comment=Study physics with Richard Feynman", "Exec=" + " ".join(map(exec_arg, args)),
                       "Icon=" + icon, "Terminal=false", "Categories=Education;Physics;",
                       "Keywords=Feynman;Physics;Electrodynamics;Tutor;", ""])
    target = menus / "at-the-blackboard.desktop"
    with tempfile.NamedTemporaryFile("w", dir=menus, delete=False) as file:
        file.write(entry)
    Path(file.name).chmod(0o644)
    Path(file.name).replace(target)
    if shutil.which("update-desktop-database"):
        subprocess.run(["update-desktop-database", str(menus)], check=False)
    print(f"Installed At the Blackboard in the application menu.\n{target}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ferox", type=Path, help="Feroxworks checkout containing the Golden Flux production cast")
    install(parser.parse_args().ferox)
