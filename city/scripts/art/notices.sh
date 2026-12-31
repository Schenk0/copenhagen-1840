#!/usr/bin/env bash
# Extract the original columns at the library's scan resolution.
# Run in city/ with ImageMagick and the four files in assets/papers/README.md.
set -eu
source_dir=${1:-../research/facsimiles}
cutting(){
  magick "$source_dir/adresseavisen1759-1840-06-$1-01-$2-presentation.jp2" \
    -crop "$3" +repage -quality 91 "assets/papers/$4.webp"
}
cutting 05 0347B 948x1120+2098+913 auction
cutting 09 0354A 944x685+2340+3720 brewery
cutting 10 0356A 951x140+1345+3158 parasol
cutting 10 0356A 951x175+1345+3297 sypose
cutting 10 0356A 950x207+1359+4057 shoes
cutting 10 0356A 938x111+2289+277 sadel
cutting 10 0356A 951x147+2289+381 briller
cutting 10 0358A 945x105+346+1598 vogn
cutting 10 0358A 945x70+346+1703 hoppe
cutting 10 0358A 945x104+346+1773 svane
magick "$source_dir/adresseavisen1759-1840-06-10-01-0358A-presentation.jp2" \
  -crop 3046x4338+265+127 +repage -resize 512x -quality 75 assets/papers/supplement.webp
