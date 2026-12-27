#!/usr/bin/env bash
# The four main pages are followed by both sides of the supplement.
# Run in city/ with the six scans listed in assets/papers/README.md.
set -eu
source_dir=${1:-../research/facsimiles}
sheet(){
  local path="$source_dir/adresseavisen1759-1840-06-10-01-$1-presentation.jp2"
  magick "$path" -crop "$2" +repage -resize 2250x -quality 75 "assets/papers/$3.webp"
}
sheet 0355B 3036x4350+64+209 page1
sheet 0356A 3038x4360+301+179 page2
sheet 0356B 3046x4344+47+178 page3
sheet 0357A 3046x4342+259+171 page4
sheet 0357B 3046x4306+74+99 page5
sheet 0358A 3046x4338+265+127 page6
magick "$source_dir/adresseavisen1759-1840-06-10-01-0355B-presentation.jp2" \
  -crop 3036x4350+64+209 +repage -resize 1024x -quality 76 assets/papers/front.webp
