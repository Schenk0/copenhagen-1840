#!/usr/bin/env bash
# Run from city. The first directory contains Poly Haven’s NAME/1k/
# folders with the glTF, textures and alpha or opacity map. The second
# is for the temporary images and unpacked model.
set -eu
src=$1
tmp=$2
dest=assets/nyhavn
mkdir -p "$tmp" "$dest"
blender -b -t 4 --python-exit-code 1 -P scripts/art/nyhavn/border.py -- "$src" "$tmp"
for name in fern_02 flower_ursinia flower_gazania periwinkle_plant; do
    path="$src/$name/1k"
    alpha="$path/${name}_alpha_1k.jpg"
    if [ ! -f "$alpha" ]; then alpha="$path/${name}_opacity_1k.jpg"; fi
    magick "$path/textures/${name}_diff_1k.jpg" "$alpha" \
      -alpha off -compose CopyOpacity -composite -resize 640x -strip -quality 91 "$dest/$name.webp"
done
for i in 0 1; do
    magick montage "$tmp/fern_02$i.png" "$tmp/flower_ursinia$i.png" \
      "$tmp/flower_gazania$i.png" "$tmp/periwinkle_plant$i.png" -geometry 384x384+0+0 -tile 2x2 \
      -background none -strip -quality 92 "$dest/border$i.webp"
done
# Row applies the node transform in metres. Keep floating point positions
# and the UVs for the four textures assigned after the export.
gltfpack -i "$tmp/botany.glb" -o "$dest/botany.glb" -kn -kv -vpf -vtf -cc
