# Poplars at Rosendal

The [1836 Østerbro painting by Christen Købke](https://open.smk.dk/artwork/image/KMS844) shows tall, narrow crowns beside the carriage gate and a smaller spire farther up the road. The reconstruction interprets that upright growth as poplars. The exact species, planting distances, sizes and appearance in 1840 are uncertain. See the [road notes](../../src/strandvej/REFERENCE.md).

[poplars.py](../../scripts/art/poplars.py) grows a bent central stem, upward side branches and short lower shoots. The poplars share [the lime trees’ bark, leaf textures and four folded shoots](../trees/README.md). Blender estimates how much sky reaches each shoot. Its distant image carries the same colour, position and wind motion as its close leaves.

At the fence, the lowest shoots split into individual leaves and twigs. Above 6.4 metres in the unscaled model even the smallest tree holds the branches over five metres above eye level. Keeping the sprays at that height avoids drawing individual leaves across all four overlapping crowns.

## Rebuild

Run from `city/` with Blender 5.2.5 and gltfpack 1.3. Keep 16 bits for the positions to preserve the fine twigs across the height of the tree.

```sh
out=$(mktemp -d)
blender -b --factory-startup --threads 2 --python-exit-code 1 \
  -P scripts/art/poplars.py -- "$out/poplars.glb"
gltfpack -i "$out/poplars.glb" -o assets/poplars/poplars.glb -kn -kv -vp 16 -vpf -vtf -cc
cp "$out/poplars.json" assets/poplars/
```
