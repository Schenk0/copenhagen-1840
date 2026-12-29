#!/bin/sh
# Restore the source grain for stone_maps.py from Poly Haven large_pebbles (2K).
set -eu
source_dir=$(realpath "$1")
cd "$(dirname "$0")/../../assets/stone"
magick "$source_dir"/*diff_2k.jpg -strip -quality 91 rounded.webp
magick "$source_dir"/*nor_gl_2k.jpg -strip -quality 93 rounded-n.webp
