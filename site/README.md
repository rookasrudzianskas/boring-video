# boring-video website

The static site plays the Orange and Blue films, the original shorts and both extended scores. It uses no build framework. The 1080p masters live in the parent project's `media` folder under Git LFS.

To serve the site locally, run the following in the project root with Git LFS, FFmpeg and Python available.

```sh
git fetch origin plugin:refs/remotes/origin/plugin
git lfs pull
cd site
bash prepare.sh
python3 -m http.server 8080
```

Open [localhost on port 8080](http://localhost:8080). The script prepares 720p films and extracts the score tracks into `films/`. The waveform samples in `peaks.js` correspond to the 24-second scores.

The same script creates a plugin ZIP and the standalone Studio skill in `downloads/` from the plugin branch.

For Vercel, deploy from the prepared `site` directory. Only the public site and the playback copies belong in the deployment. The skill and full-resolution films stay in the public GitHub repository.

Created by Rokas Rudzianskas.
