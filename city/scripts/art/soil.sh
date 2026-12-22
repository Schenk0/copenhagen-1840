#!/bin/sh
# Store the dirt normal XY, diffuse green and height in a single RGBA data map.
set -eu
cd "$(dirname "$0")/../../assets/stone"
magick \( stony_dirt_path-n.webp -resize 1024x1024 -channel RG -separate +channel \) \
       \( stony_dirt_path.webp -resize 1024x1024 -channel G -separate +channel \) \
       stony_dirt_path-h.jpg -channel RGBA -combine -depth 8 -strip \
       -define webp:lossless=true -quality 76 soil.webp
