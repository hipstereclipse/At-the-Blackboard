# At the Blackboard with Richard Feynman

[Play the physics tutor](https://hipstereclipse.github.io/At-the-Blackboard/).

Study electric fields in matter and magnetostatics through 22 narrated blackboard lessons. Choose **Play lecture** to hear why the problem matters, what to watch for on the board, the underlying concept, the variables in the picture, and a worked example. Drag the bottom slider to any passage and use **Speed** to set the narration rate. The board follows each recorded sentence. Select a colored term in the text, a variable in the color key, or a labeled quantity on the board to hear its explanation. The lecture holds your place and resumes when the explanation ends. A paused lecture stays paused. During the variable introduction and pre-problem review, each definition gets a reading pause beside its equation and a coordinate diagram. Variable names in the lecture text and practice prompts use the same color key. The worked example adds one line of math at a time beside the diagram. Earlier calculation lines stay visible, and the sentence arrows below the board let you step through silently. **Reduce motion** in Settings shows the same construction as still frames.

Before practice, the tutor introduces the quantities in the four-page PHY 524 review. The board shows the current row’s meaning, SI units and alternative forms, then draws chalk circles around the forms used in this problem. Select a quantity to pause and inspect its row. The first question follows the review automatically. You can pause, jump to the pre-problem review, or use the practice map to choose another problem. Progress is saved in your browser.

The illustrated lecturer is a historical portrayal. The original teaching dialogue is performed with a synthetic voice. All 261 course voice recordings, diagrams, fonts and classroom artwork ship with the tutor.

Open **Study music** below the blackboard for ten offline tracks, including the original Golden Flux recordings, Joplin rags and muted-trumpet jazz. **Shuffle** plays each track once per round. **Previous** retraces your listening order. You can seek, repeat a track or the playlist, and adjust music volume independently of narration. [Music credits](docs/assets/music/credits.html).

## Ask at the blackboard

Open **Chat settings**, enter your OpenAI API key, and choose a voice or **Text replies**. The key lives in the tab’s memory and is cleared on reload. Questions use your own OpenAI API project. The tutor sends the active lecture, diagram, practice question, field entries and relevant earlier exchanges with your question.

Type below the board or select **Start voice conversation**. In a live conversation you can interrupt, ask a follow-up, or end the call. Replies can write typeset equations and draw a labeled graph on the blackboard. **Return to lesson board** brings back the original diagram.

After each explanation a bundled Feroxworks recording asks “Are you satisfied?” Choose **Yes** to return to the lecture at the point where you asked. Choose **Ask a further question** to extend the same discussion.

**Previous questions** is a searchable bank of saved topics. Each thread keeps its follow-ups, board work and recordings together. Relevant saved topics also appear beside the passage you are studying. Choose a topic to reopen its explanation and board work and replay the original generated audio. Text and board work use browser storage. Recordings use IndexedDB. Reviewing works offline in the same browser and app address. Clearing that browser’s site data removes its bank. GitHub Pages and the Linux launcher each have their own bank.

## Linux application menu

Extract the [offline release](https://github.com/hipstereclipse/At-the-Blackboard/releases/latest) or clone this repository. From the extracted folder run:

```sh
python3 linux/install.py
```

Open **At the Blackboard** from your application menu. The launcher starts a loopback server on this computer and opens the tutor in your default browser. The installation is per-user. Running the installer again updates it and retains browser progress.

For **Local Feroxworks voice**, install with the path to your existing Golden Flux production checkout:

```sh
python3 linux/install.py --ferox "/path/to/Feroxworks"
```

This option uses the original Qwen casting binary, model and Feynman profile under `tmp/golden-flux-voice-production`, the production generator, Python with NumPy, ffmpeg and Linux user namespaces. It renders spoken replies locally and caches finished takes. In local voice mode, **Record a question** and **Send voice question** capture one turn at a time. OpenAI transcribes the question and writes the explanation. The prerecorded course and saved question bank work offline.

## Offline use

[Download the repository ZIP](https://github.com/hipstereclipse/At-the-Blackboard/archive/refs/heads/main.zip), extract it, and open `docs/index.html`. The tutor runs directly from the files.

## Project layout

- `docs/` contains the complete static site published by GitHub Pages.
- `docs/assets/voice/` contains the paced Opus recordings and MP3 alternatives.
- `tools/voice/` contains the narration scripts and the build tool for the Feroxworks production environment. The site plays the bundled recordings directly.


To reproduce the spoken chat check-in with the same Feroxworks cast, use the renderer’s `--check-in-only` option.

The checked-in sentence timings add 320 ms at aligned sentence breaks. To rebuild the course bank in a Feroxworks production environment, run `tools/voice/render.py` with `--ferox` and `--staging`. For newly recorded scripts, add `--stage-only`, then run `tools/voice/align_pauses.py` in the local Whisper environment with the same staging path and `--model /path/to/small.pt`.

The chat uses the [Responses API](https://developers.openai.com/api/docs/guides/structured-outputs) and [Realtime WebRTC API](https://developers.openai.com/api/docs/guides/realtime-webrtc). Native MathML is generated with the bundled [KaTeX](https://katex.org/) renderer. Its license is included under `docs/assets/katex/`.
