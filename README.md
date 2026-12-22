# boring-video

Created by **Rokas Rudzianskas**

[Visit boring-video](https://boring-video.vercel.app) · [Website source and local setup](site/README.md)

![boring-video, motion design for coding agents](docs/brand/x-header.png)

Make a launch film, a product update or a visual explainer from a short brief. **boring-video-studio** covers scripting, motion design, music, sound effects and review. **boring-video** also includes a Remotion kit for React projects.

[Watch the 60-second film](./media/boring-video-v3-launch.mp4) · [English captions](./media/boring-video-v3-launch.en.vtt) · [Animated preview](./media/boring-video-v3-launch.gif) · [Film credits](./media/boring-video-v3-launch.credits.md)

| Film | 24-second cut | Original short |
| --- | --- | --- |
| Orange | [Watch Orange](media/boring-video-orange-extended.mp4) | [Orange short](media/boring-video-orange.mp4) |
| Blue | [Watch Blue](media/boring-video-blue-extended.mp4) | [Blue short](media/boring-video-blue.mp4) |

## Install Studio

The local plugin and marketplace both use the identifier `boring-video`. The plugin includes two skills.

| Skill | Choose it for |
| --- | --- |
| [`boring-video-studio`](skills/boring-video-studio/SKILL.md) | New films, effects, sound and review |
| [`boring-video`](skills/boring-video/SKILL.md) | Remotion projects and reusable motion components |

**Local plugin.** Open your coding agent in the extracted project folder. Use the local marketplace at `./` and select **boring-video**. In Claude Code, run `/plugin marketplace add ./`, followed by `/plugin install boring-video@boring-video`. Codex can discover both skills from the [local marketplace](.agents/plugins/marketplace.json).

**Standalone Studio.** In an agent that accepts skill archives, import `boring-video-studio.skill`. For a directory-based install, copy the complete [boring-video-studio folder](skills/boring-video-studio) into the agent’s skills directory. The Studio package works independently of the film and Remotion kit.

To list the skills before installing either one, run this from the project root with Node.js available.

```sh
npx skills add . --list
```

## Try a brief

> Use boring-video-studio to make the word “jump” spring off the page and land in a splash of ink. Time the impact to the music.

[Change the ink](examples/jump/README.md), [animate a record sleeve](examples/loop/README.md) or [study the launch](examples/launch/README.md). The launch example pairs each visible phrase with its reading interval and each sound with a frame.

## Rendering locally

Studio uses Python 3.10 or later, FFmpeg and ffprobe. The example below runs from the project root. Install optional media packages in a project environment.

```sh
python3 -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless
python3 skills/boring-video-studio/scripts/review.py --plan examples/launch/edit.json --name "boring-video" --fps 60 --seconds 60 --html --out out/timing
```

Open `out/timing/index.html` to rehearse the on-screen text. For an existing React project, use the [Remotion setup guide](docs/setup.md). For direction, audio, typography and review, see the [Studio guide](docs/studio.md).

## Contributing

Run the following checks from the project root with the Studio dependencies installed. The [release guide](docs/release/README.md) describes the standalone archive and media checks. The films in `media/` use Git LFS. If your checkout contains a pointer file, install Git LFS and run `git lfs pull` from the project root.

```sh
python3 -m unittest discover -s evals
python3 evals/studio.py
```

[Brand artwork](docs/brand/README.md) · [Change log](CHANGELOG.md) · [Historical evaluations](docs/evaluation.md)

See the [MIT license](LICENSE) for the original code attribution and the [film credits](media/boring-video-v3-launch.credits.md) for source footage and artwork.
