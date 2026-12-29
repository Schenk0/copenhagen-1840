# Distant avenues

[treeline.py](../../scripts/art/treeline.py) renders the current [lime](../trees/README.md) and [willow](../pil/README.md) models and their existing leaf sprays in Blender. The rows follow the three crown IDs in [trees.ts](../../src/trees.ts). Each 11.6 m cell shows a view 45 degrees around the trunk from the previous one. Mirroring the four views supplies the opposite silhouettes. The game keeps each tree’s position, lean, scale and tint.

The three moving models cover the first 643 m. Beyond that point, open views use a single batch of static silhouettes out to the 2,193 m horizon. The batch is hidden when the street view has no extra reach.

## Rebuild

Run from `city/` with Blender 5.2, gltfpack 1.3 and ImageMagick 7. Rebuild the source trees first if their geometry or sprays change.

```sh
out=$(mktemp -d)
blender -b --factory-startup --threads 3 --python-exit-code 1 \
  -P scripts/art/treeline.py -- "$out/crowns.png"
magick "$out/crowns.png" -resize 512x384 -strip -quality 87 \
  -define webp:alpha-quality=94 assets/treeline/crowns.webp
```
