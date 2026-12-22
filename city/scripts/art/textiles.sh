#!/usr/bin/env bash
# Inputs from humans.py and the Poly Haven texture manifest.
set -eu
dest=assets/cast
mkdir -p "$dest"
skin="$1/skins"
magick montage "$skin"/{young_caucasian_male,middleage_caucasian_male,old_caucasian_male,young_african_male,young_caucasian_female,middleage_caucasian_female,old_caucasian_female,young_caucasian_female2}/*.png \
  -crop 768x1408+1280+352 +repage -tile 4x2 -geometry 480x880!+0+0 -strip -quality 90 "$dest/faces.webp"
magick montage "$1"/eyes/materials/{blue,brown}_eye.png -alpha off -tile 2x1 -geometry 384x384!+0+0 -quality 89 -strip "$dest/iris.webp"
for name in poly_wool_herringbone rough_linen brown_leather;do
  src="$2/$name/1k"
  magick "$src"/*nor_gl*jpg -channel RG -separate +channel \( "$(find "$src" -maxdepth 1 -name "*diff*jpg" -o -name "*albedo*jpg" | head -1)" -colorspace Gray \) -combine -resize '768x768!' -strip -quality 94 "$dest/$name.webp"
done
