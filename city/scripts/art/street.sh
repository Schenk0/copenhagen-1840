#!/bin/sh
# Poly Haven large_pebbles (2K) with height and occlusion from PavingStones141.
set -eu
source_dir=$(realpath "$1")
cd "$(dirname "$0")/../../assets/stone"
magick "$source_dir"/*diff_2k.jpg -strip -quality 91 rounded.webp
magick "$source_dir"/*nor_gl_2k.jpg -strip -quality 93 rounded-n.webp
magick setts-h.jpg \( "$source_dir"/*disp_2k.jpg -resize 1024x1024 \) \
    \( setts-ao.jpg -resize 1024x1024 \) -set colorspace sRGB -combine \
    -strip -depth 8 -define webp:lossless=true -quality 78 beds.webp
