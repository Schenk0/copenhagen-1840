#!/usr/bin/env bash
# Pack the aged leather on the satchel and tack in one texture. CC0
# Fabric Leather 02, Rob Tuytel, https://polyhaven.com/a/fabric_leather_02
set -eu
name=fabric_leather_02
cache=${1:-"${XDG_CACHE_HOME:-$HOME/.cache}/polyhaven"}/$name/1k
mkdir -p "$cache" assets/cast
for part in diff rough nor_gl; do
  file=${name}_${part}_1k.jpg
  if [[ ! -s $cache/$file ]]; then
    curl -fsSL "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/$name/$file" -o "$cache/$file"
  fi
done
# Red and green hold tangent-space normal components. Blue holds dye
# density and alpha the roughness. The tack is always fully opaque.
magick "$cache"/${name}_nor_gl_1k.jpg -channel RG -separate +channel \
  \( "$cache"/${name}_diff_1k.jpg -colorspace Gray \) "$cache"/${name}_rough_1k.jpg \
  -channel RGBA -combine +channel -resize '640x640!' -strip -quality 94 assets/cast/$name.webp
