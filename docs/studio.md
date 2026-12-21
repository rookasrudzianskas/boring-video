# Studio field guide

[Install boring-video](../README.md#install-studio) · [Examples](../README.md#try-a-brief) · [Study the launch film](../examples/launch)

Commands below assume you have cloned the repository. When working on a film, use the path to your copy of the Studio folder and keep the output in a separate project.

## What ships in the folder

| Work | Where to start |
| --- | --- |
| Turn a selection, contour or image into an active transition | [Eight effects](../skills/boring-video-studio/references/effects.md) |
| Find the slowest windows of a cut and compare two versions | [Pace review](../skills/boring-video-studio/references/effects.md#review-the-weak-seconds) |
| Give an original launch its visual idea and direct the most demanding transitions | [Launch direction](../skills/boring-video-studio/references/launch.md) |
| Anchor a group of words, let a phrase grow around a common baseline or change a value in place | [Kinetic lettering](../skills/boring-video-studio/scripts/kinetic.py) |
| Measure moving type, align vector contours and place a complete mark | [Motion](../skills/boring-video-studio/scripts/motion.py) |
| Inspect the source cadence, scale changes and last picture of a local movie | [Film study](../skills/boring-video-studio/scripts/study.py) |
| Choose a story and connect real capabilities in a product overview | [Directing](../skills/boring-video-studio/references/directing.md) |
| Carry a real selection, image boundary or measured transient into the next shot | [Type and effects](../skills/boring-video-studio/references/type-and-vfx.md) |
| Check actual fonts, fit one quiet line, shape native controls and stabilize changing values | [Lettering](../skills/boring-video-studio/scripts/lettering.py) |
| Audition a score, index recordings, find attacks, cut a phrase and keep credits | [Sound](../skills/boring-video-studio/scripts/sound.py) and [Rhythm](../skills/boring-video-studio/scripts/rhythm.py) |
| Make an audible frequency band drive a local gesture or a damped physical response | [Motion from a recording](../skills/boring-video-studio/references/type-and-vfx.md#let-a-sound-move-one-part) |
| Compare scores at matched loudness, check mono or switch to effects alone with the picture in place | [Listening room](../skills/boring-video-studio/references/tools.md#listen-against-one-picture) |
| Match a camera move, reveal part of a layer, compare music at equal loudness, resume and master | [Stage](../skills/boring-video-studio/scripts/stage.py) |
| Compare a planned edit with decoded pictures, loop a beat and inspect full-size details | [Review](../skills/boring-video-studio/scripts/review.py) |

Use a restrained sans throughout. Give words a physical role in the change. The font helper checks family clues, declared weight, width and visible outlines. Inspect the result at actual size.

## Run the effects toolbox

An open brief gets a duration shaped by its material. The [effects toolbox](../skills/boring-video-studio/references/effects.md) includes eight operations on original test plates. Use a selection to advance the new image, transfer ink between two shapes or let several examples pass behind one stable line. Play the tests locally with NumPy, OpenCV and FFmpeg installed. These commands create new outputs in the current directory.

```sh
python skills/boring-video-studio/scripts/fx_preview.py --sheet FX.png --movie FX.mp4
python skills/boring-video-studio/scripts/tempo.py rough.mp4 --out pace.json --tail 1.2
```

The second command takes your rough cut. It identifies windows of low visual activity and a contrasting stretch. Watch each passage before deciding whether to tighten the edit. The measurements describe movement and leave artistic judgment to the editor.

### More tools for launch films

- [Study a gesture at its source rate](../skills/boring-video-studio/references/tools.md#read-every-other-frame) with numbered contact sheets. Separate a four-up reel into independent shots. In the [side-by-side player](../skills/boring-video-studio/references/tools.md#compare-two-moments), draw a box over each line and press **D** to compare movement in the words and their surroundings.
- [Give the words a place to land](../skills/boring-video-studio/references/type-and-vfx.md#one-place-to-read). Compare three ways to add a thought without a large typographic jump. Start with one line, keep the baseline still and let the next detail form in the space it opens.
- [Check the change of background](../skills/boring-video-studio/references/type-and-vfx.md#keep-a-line-clear-at-a-change-of-ground) at phone size. Compare the same image with and without a word to catch a letter disappearing against a passing highlight.
- [Build a visual rule](../skills/boring-video-studio/references/launch.md#develop-one-visual-rule) from a property of the product. Work out how the rule can transfer between typography, a physical effect and a real product state.
- [Let a recording shape the picture](../skills/boring-video-studio/references/launch.md#let-a-recording-change-the-picture). Pick an expressive movement, a contrasting voice, a break and a resolved ending. The offline source list includes performances of Bach, Borodin, Mendelssohn, Mozart and Smetana, plus new film cues, field recordings and instrument samples.
- [Compare the complete mixes](../skills/boring-video-studio/references/tools.md#listen-against-one-picture) in a browser. Switch versions against one cut, replay the phrase with a lead-in, check the mono image and reveal the recording names when ready.

### Give type a leading role

- [Direct the launch](../skills/boring-video-studio/references/launch.md) from the visible words. Compare three routes to a specific promise, work out what moves inside each shot and decide where the viewer needs a moment to read.
- [Shape a phrase](../skills/boring-video-studio/references/type-and-vfx.md#active-typography) and choose which groups have to move. The `kinetic` module includes a split, a rolling exchange, selective focus, [ink moving between silhouettes](../skills/boring-video-studio/references/type-and-vfx.md#let-one-stroke-open-into-letters) and a local pixel pass.
- [Rehearse the copy](../skills/boring-video-studio/references/tools.md#read-the-script-on-its-own) before rendering with `review.py --plan edit.json --seconds 45 --fps 60`. Check exact phrases, reading intervals and gaps. Add `--html` to play a [timed rehearsal](../skills/boring-video-studio/references/tools.md#play-the-words-before-there-is-a-movie) against a local score, or compare the language across several plans. After export, open **Script** in the local review player. Try **Words only** at the pace of the real cut.

### Other tools in Studio

- `motion.row` centers measured text with live images. `motion.exchange` opens space before a cut. `motion.contour` matches selected points on two outlines. [`motion.imprint`](../skills/boring-video-studio/references/tools.md#let-the-tip-leave-the-mark) leaves a mark exactly where the moving tip meets the surface. A [worked example](../skills/boring-video-studio/references/tools.md#choreograph-a-line-and-a-change-of-shape) covers movement, masking and the final lockup.
- `study.py` points to frames worth reviewing, with optional optical tracking of broad scale changes. An estimate of visible bounds helps check the final composition on a uniform ground.
- `motion.Polyline` follows a drawn edge by distance. Use `motion.quad_gap` to find the frame where moving labels get too close.
- The [sound guide](../skills/boring-video-studio/references/tools.md) covers 70 music selections by 18 artists or ensembles and 57 sound sources. Rank tracks by timbre and skip links in earlier credit sheets.
- Run `review.py proof.mp4 --color-only` to check the first coded H.264 picture against the container before a long export. The result states which color fields were available.
- `review.py film.mp4 --edit edit.json --launch --html` checks timing, repeated camera moves, continuity and the closing mark. Loop an entire reading interval across a change of action. **Compare cut** switches between two local versions of the same length at the same time. The [example](../skills/boring-video-studio/references/tools.md#read-the-script-on-its-own) shows how to label the beats.

### Start small

The method works with an existing renderer. The bundled command-line tools use Python 3.10+ and FFmpeg with ffprobe. Use a project environment for optional packages. Add `numpy` for timing, exposure and mixing, `skia-python` and `uharfbuzz` for lettering, `scipy` for signed distance fields and `opencv-python-headless` for the compositor, the effects preview and optical tracking. On a minimal Ubuntu host, include `libgl1 libegl1 libfontconfig1` and a local sans font for Skia. The [examples](../skills/boring-video-studio/references/tools.md) show how to run each step.

```sh
python skills/boring-video-studio/scripts/sound.py suggest music --prefer "harp winds cinematic" --shortlist 4
python skills/boring-video-studio/scripts/listen.py --help
python skills/boring-video-studio/scripts/study.py --help
python skills/boring-video-studio/scripts/review.py --help
```

The folder contains source suggestions, never recordings or brand assets. Check licenses, confirm the product behavior, document any reconstructions and include the actual credits with the film.

## Let the ear choose

Try this in a private working directory with two original stereo mixes trimmed to the same cut. Use a constant-rate H.264 picture that starts at zero.

```sh
python skills/boring-video-studio/scripts/listen.py a.wav b.wav --picture cut.mp4 --compare --speaker --out work/mixes
```

Open `work/mixes/index.html` and use the brackets to switch takes at the same moment. Does the smaller sound still read when the music returns? The comparison applies a constant gain to each copy and checks the decoded levels. **Small speaker** is a bandwidth-limited mono test. Check a real device before delivery. The optional [cues](../skills/boring-video-studio/references/tools.md#listen-against-one-picture) turn the most important phrases into short loops.

## Study a launch without the brief

Start with the included [launch film](../media/boring-video-v3-launch.mp4). Try to identify the product from the first few frames, then compare your guess with the first title. Run this from the project root.

```sh
python skills/boring-video-studio/scripts/study.py media/boring-video-v3-launch.mp4 --first-look --out work/openings
```

## Try a timing comparison

The first logo forms from a wall of moving images. The last one forms from a chrome tunnel. Compare the two handoffs at frames 300 and 3400 using the [edit map](../examples/launch/edit.json).

```sh
python skills/boring-video-studio/scripts/study.py media/boring-video-v3-launch.mp4 media/boring-video-v3-launch.mp4 --pair 300 3400 --before .6 --after .95 --sound --out work/inside-the-mark
```

Open `work/inside-the-mark/index.html`. Press **0** for the selected moment, then use the arrows. Follow the negative space inside the B. Switch audio to hear how the musical accent lands on each appearance. Use a new output directory for each [timing comparison](../skills/boring-video-studio/references/tools.md#compare-two-moments).

## Using the Remotion kit

The [boring-video skill](../skills/boring-video) includes the [Remotion kit](../skills/boring-video/kit) for React projects and existing films. The [setup guide](setup.md) covers installation and rendering. Choose `boring-video-studio` for the portable skill.
