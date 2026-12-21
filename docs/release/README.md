# Build and verify a release

The Studio download contains one folder, `boring-video-studio/`. The [Jump example](../../examples/jump), [loop](../../examples/loop), plugin manifests and boring-video Remotion kit stay in the repository. The launch film, English captions, credits and animated preview live in `media/`. The MP4 uses Git LFS. The release workflow retrieves all four assets from the tagged commit. A normal installation only needs the Studio folder.

## Local check

From a clean checkout, use Python 3.10 or later. These commands create new output directories and leave any existing builds intact. All paths are relative to the repository root.

```sh
python evals/release.py --tag v3.0.0 --out dist/package --package-only
(cd dist/package/assets && sha256sum --check SHA256SUMS.txt)
```

The packer uses the Python standard library. The portable install checks also need FFmpeg, ffprobe and the [Studio dependencies](../../README.md#install-studio).

```sh
python evals/studio.py --pack dist/tested.zip
python -m unittest discover -s evals -p 'test_*.py'
cmp dist/tested.zip dist/package/assets/boring-video-studio.zip
cmp dist/tested.zip dist/package/assets/boring-video-studio.skill
```

Both downloads are identical ZIP archives. Their file list is explicit and each path starts with `boring-video-studio/`. To check a specific download, compare its SHA-256 with the corresponding entry in the release’s `SHA256SUMS.txt`. On macOS use `shasum -a 256 -c SHA256SUMS.txt`. On Windows use `Get-FileHash -Algorithm SHA256` on each file and compare the results with the list.

## Verify the film with the package

Install Git LFS and run `git lfs pull` to fetch the full film. The `media/` folder must contain the four files named in [the v3 media manifest](v3.0.0.sha256). Use the exact bytes, including LF line endings for captions and credits.

```sh
python evals/release.py --tag v3.0.0 --media media --out dist/complete
(cd dist/complete/assets && sha256sum --check SHA256SUMS.txt)
```

The command verifies every media file before it writes the finished directory. Read `dist/complete/RELEASE_NOTES.md`, test both downloads, play the MP4 through the end and check the captions with the sound off. Include the music and sound recording credits, license links and edit notes from the credits file wherever you post the video.

## What triggers publication

Local builds make no network requests and create no Git refs. The [release workflow](../../.github/workflows/release.yml) runs on a version tag push or a manual dispatch. For a stable launch release, commit the four verified assets in `media/` together with their checksums. Check that the release commit has passed CI, the versions in the [Codex](../../plugin.json) and [Claude Code](../../.claude-plugin/plugin.json) manifests match the proposed tag and the [changelog](../../CHANGELOG.md) contains one matching heading.

The workflow checks out the selected commit. It packages Studio, verifies the media against the manifest in that commit, appends the credits to the release notes and publishes the assets with their hashes. A prerelease gets the package only. A maintenance release without a film can omit its media manifest.

A manual run for an existing tag uses the tagged commit and replaces matching release assets. For a missing tag it can create one at the supplied commit or the workflow’s current SHA. To rebuild an older release, select the workflow from that tag so that it uses the appropriate packer.
