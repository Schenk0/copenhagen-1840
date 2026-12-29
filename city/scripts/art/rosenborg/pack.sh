#!/usr/bin/env bash
# Run from city with Poly Haven's unpacked 1k folders. Each folder
# includes the additional alpha map alongside the glTF file.
set -eu
src=$1
tmp=$2
dest=assets/rosenborg
mkdir -p "$tmp" "$dest"
blender -b -t 7 --python-exit-code 1 -P scripts/art/rosenborg/plants.py -- "$src" "$tmp"
for name in dandelion_01 grass_medium_01 shrub_02; do
    path="$src/$name/1k"
    magick "$path/textures/${name}_diff_1k.jpg" "$path/${name}_alpha_1k.jpg" \
      -alpha off -compose CopyOpacity -composite -strip -quality 91 "$dest/$name.webp"
done
for name in grass_ground grass_path_2; do
    path="$src/$name/1k"
    magick "$path/${name}_diff_1k.jpg" -strip -quality 91 "$dest/$name.webp"
    magick "$path/${name}_nor_gl_1k.jpg" -strip -quality 91 "$dest/$name-n.webp"
done
for card in hedgerow0 hedgerow1; do
    magick "$tmp/$card.png" -strip -quality 93 "$dest/$card.webp"
done
# Game materials need UVs even where the source has no material slot.
# Keep positions in metres so applying the node transform preserves small leaves.
gltfpack -i "$tmp/plants.glb" -o "$dest/plants.glb" -kn -kv -vpf -vtf -si 0.41 -se 0.008 -cc
