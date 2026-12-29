# Copenhagen limes

The lime avenues at Kongens Have, Damegangen and Kavalergangen, date to around 1700 according to [Trap Danmark](https://trap.lex.dk/Kongens_Have). The [Copenhagen Museum’s early photograph of Børsen](https://cphmuseum.kk.dk/nyheder/christian-4s-boers) also shows an avenue growing on the approach to the upper entrance. Locations, species there, dimensions and pruning are estimates.

The [view of Regensen](https://commons.wikimedia.org/wiki/File:Regensen.jpg) suggests a broad, dense crown above a clear trunk. Its exact date is uncertain. [Henrich Christian From’s 1838 view of Rosenborg](https://open.smk.dk/artwork/image/KMS335) guided the breaks in the skyline and the shafts of light on the branches. The game uses two original tree forms across the city. Their individual growth, bark scars and leaf colours are interpretations.

[grove.py](../../scripts/art/grove.py) builds the flared roots, trunk and six main limbs in Blender. It casts rays through the crown to estimate how much sky reaches each shoot. At close range each tree carries 184 shoots assembled from four patterns of 125 folded leaves. Farther away, the game substitutes transparent Cycles renders of the same shoots, keeping their positions, shade and movement.

Each blade follows a six-point outline around the scan to reduce the transparent area drawn. The more distant trees use the bounds of each shoot within a four-part sheet. The apple tree, courtyard plants and garden shrubs use the full quarters of this same sheet. Keep `spray.webp` unflipped with the stem at the bottom of each quarter. The texture cache shares its orientation across all these plants.

## Rebuild the trees

Run from `city/` with Blender 5.2.5, gltfpack 1.3 and ImageMagick 7. The three generated files go in `assets/trees/`.

```sh
out=$(mktemp -d)
BAKE=1 blender -b --factory-startup --threads 3 --python-exit-code 1 \
  -P scripts/art/grove.py -- "$out/grove.glb"
gltfpack -i "$out/grove.glb" -o assets/trees/grove.glb -kn -kv -vpf -vtf -cc
cp "$out/grove.json" assets/trees/
magick "$out/grove.png" -strip -quality 91 -define webp:alpha-quality=94 assets/trees/spray.webp
```

## Texture credits

* [Tree Bark 03](https://polyhaven.com/a/tree_bark_03) by Rob Tuytel, [Poly Haven CC0](https://polyhaven.com/license), provides the trunk and branch colour and normal maps.
* [Leaf Set 009](https://ambientcg.com/view?id=LeafSet009) by ambientCG, [CC0](https://docs.ambientcg.com/license/), provides scanned leaves. The colour and mask were packed into the leaf texture and baked into the distant sprays.
* [Leafy Grass](https://polyhaven.com/a/leafy_grass) by Charlotte Baglioni, Poly Haven CC0, supplies the trampled grass on the banks and in the gardens.
