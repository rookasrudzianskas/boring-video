# Inside the boring-video launch film

[Watch with sound](../../media/boring-video-v3-launch.mp4) · [English captions](../../media/boring-video-v3-launch.en.vtt) · [Credits](../../media/boring-video-v3-launch.credits.md) · [Change the ink](../jump)

Follow the orange **B** through the film. At five seconds, a wall of moving images folds into the symbol. Later, the same B seals an invitation. On the final chord, a tunnel of chrome play buttons collapses into the mark and the name slides out beside it.

The [edit map](edit.json) records 68 changes in the picture, with 28 intervals for reading the visible text. The [contact list](contact.json) marks 64 moments to compare against the sound. Frame numbering starts at zero. Each reading interval ends just before its `read_until` frame.

## Rehearse the words

[Open the local rehearsal](rehearsal.html) in a browser to check the current script. Regenerate it after editing the timing map.

Run this command from the project root using Python 3.10 or later. [boring-video-studio](../../skills/boring-video-studio/SKILL.md) can play the text without the movie.

```sh
python3 skills/boring-video-studio/scripts/review.py --plan examples/launch/edit.json --name "boring-video" --fps 60 --seconds 60 --html --out out/timing
```

Open `out/timing/index.html`. Compare the first prompt with the ink splash. The viewer sees each word appear as it is typed, so the complete sentence only needs to hold briefly before the last word jumps.

## Inspect six decisions

| Time | Frame | What to watch |
| --- | ---: | --- |
| 00:05.00 | 300 | The tiles disappear into the orange B. Look for the arrow cut through its center. |
| 00:14.17 | 850 | The word lands and the ink starts to spread. Compare the next few frames with the [jump example](../jump). |
| 00:22.37 | 1342 | The envelope opens. Follow the invitation as it rises behind the lower fold. |
| 00:26.67 | 1600 | The last zero in **1,200** becomes the O in *Or an explainer*. The same circle then outlines the eclipse. |
| 00:39.17 | 2350 | A neon stroke splashes into a puddle. The letters reform as **RAMEN** before the sign shrinks to a clip above the waveform. |
| 00:45.83 | 2750 | The ink value has changed to `Coral`. Watch the new color spread while the word stays still. |

## Inspect the delivered frames

Keep the film at `media/boring-video-v3-launch.mp4` relative to the project root. With [the local tools installed](../../README.md#rendering-locally), run the command below and open `out/review/index.html`.

```sh
python3 skills/boring-video-studio/scripts/review.py media/boring-video-v3-launch.mp4 --fps 60 --seconds 60 --size 1920x1080 --web --strict-cadence --launch --edit examples/launch/edit.json --cues examples/launch/contact.json --frame 34 300 850 1342 1600 2350 2750 3400 --radius 4 --html --out out/review
```

Step through the frames on either side of the bounce at frame 34. Listen for the first contact with the court, then check when the ball starts to flatten. The loudest sound nearby may belong to another layer.

The [effects guide](../../skills/boring-video-studio/references/effects.md) explains how to build a new transition. The movie and its captions are separate from the standalone Studio package.
