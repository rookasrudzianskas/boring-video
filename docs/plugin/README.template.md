# boring-video

Motion design for Codex and Claude Code, created by **Rokas Rudzianskas**.

Turn a short brief into an edited film with original motion, music and sound effects. Keep the source alongside the finished MP4. [Watch the films](https://boring-video.vercel.app/#films) or [download the plugin](https://boring-video.vercel.app/downloads/boring-video.zip).

## Install in Codex

Run both commands in a terminal with the Codex CLI installed.

```sh
codex plugin marketplace add rookasrudzianskas/boring-video --ref plugin
codex plugin add boring-video@boring-video
```

Open a new conversation and ask Codex to use `$boring-video-studio` for a new film.

## Install in Claude Code

Run both commands in a terminal with Claude Code installed.

```sh
claude plugin marketplace add rookasrudzianskas/boring-video#plugin
claude plugin install boring-video@boring-video
```

Open a new session and use `/boring-video:boring-video-studio` followed by your brief.

## Make your first film

> Create a 12-second launch film in 16:9. Make a thin orange thread loop into a play button. Let it burst into sparks on the final beat. Write a punchy score at 160 BPM and give me an MP4 and the editable source.

The plugin includes two skills.

- [boring-video-studio](skills/boring-video-studio/SKILL.md) handles direction, animation, original sound and render preparation. For local rendering, use Python 3.10 or later and FFmpeg with ffprobe. Individual effects can require additional Python packages.
- [boring-video](skills/boring-video/SKILL.md) includes a Remotion kit for React work. Use Node.js 22 or later, FFmpeg 6 or later and the Chromium headless shell supplied by Remotion.

The [main project](https://github.com/rookasrudzianskas/boring-video) includes the films and website. This distribution carries the skills, manifests, artwork and license files. No API key is bundled or required by the plugin itself.

[MIT license](LICENSE) and [notices](NOTICE)
