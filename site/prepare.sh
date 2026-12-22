#!/usr/bin/env bash
# From the site directory, turn the full-resolution Git LFS films into web renditions.
set -eu
cd "$(dirname "$0")"
mkdir -p films
for name in orange blue; do
  for cut in '' -extended; do
    ffmpeg -loglevel error -nostdin -y -i "../media/boring-video-$name$cut.mp4" \
      -map 0:v:0 -map 0:a:0 -map_metadata -1 -vf 'scale=1280:720:flags=lanczos,setsar=1' \
      -c:v libx264 -pix_fmt yuv420p -crf 20 -threads 5 -preset medium -g 120 \
      -c:a aac -b:a 192k -ar 48000 -metadata artist="Rokas Rudzianskas" \
      -movflags +faststart "films/$name$cut.mp4"
  done
  ffmpeg -nostdin -loglevel error -y -i "../media/boring-video-$name-extended.mp4" \
    -map 0:a:0 -c:a copy -map_metadata -1 -movflags +faststart "films/$name.m4a"
done
