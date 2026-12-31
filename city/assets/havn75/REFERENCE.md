# Between Nyhavn and Frederiksholm, 10 June 1840

Look east from the [Nyhavn steps](../../src/hyre/REFERENCE.md). A coaster with a loose jib lies left of the old masting crane. Farther across, the [workshop brig](../BRIG.md) appears in profile. From Frederiksholm, face west for the morning light on a partly gathered mainsail. The two skiffs rise and fall alongside their larger boats.

## The evidence

Sterm’s [1839 plan of Copenhagen](https://digitalesamlinger.kb.dk/maps/kortsa/2012/jul/kortatlas/object79102/da/) and [1841 plate of Ny Holm](https://digitalesamlinger.kb.dk/maps/kortsa/2012/jul/kortatlas/object70200/da/) show a line between Christiansholm and the customs entrance. The later plate labels the water on the naval side *Flaadens Leie*. The player can still row across that line.

[Holm’s harbour view and Petersen’s ship portrait](../BRIG.md) informed the dark hull and the patches of loose cloth on the merchant brig. Its appearance here reuses that model for a second, unnamed vessel. The [paintings used for the outer roadstead](../reden/REFERENCE.md) informed the contrast of pale and weathered sailcloth against the spars.

The plans establish the division of the harbour. The [six moorings and two skiffs](../../src/havn75/berths.ts), the state of the sails and the positions of individual craft are conjectural. No vessel in this group is identified with a named ship in port on 10 June.

## Models

The [Blender script](../../scripts/art/havn75.py) fits two rigs to the [existing 11.3 m coaster hull](../../scripts/art/cargo.py). The bow is on +X and the waterline at Y = 0. The setting at Nyhavn has a lowered gaff and a high triangular jib. At Frederiksholm the gaff is raised and two brails pull folds into the trailing edge of the mainsail. Secondary UVs carry the material and the motion weights. The [ship shader](../../src/vessel.ts) moves the free cloth between the pinned edges.

Each rig has a close mesh and a simpler mesh with the same outline. The [harbour](../../src/harbour.ts) starts with furled canvas and loads these meshes at low priority after the walk opens. The furled rigs remain if the transfer fails. All eight hulls use the hired boat collision chart.

## Rebuild

From `city`, with Blender 5.2.5 and gltfpack 1.3, run

```sh
out=$(mktemp -d)
RAYS=16 nice -n 16 blender -b --factory-startup --threads 2 --python-exit-code 1 \
  -P scripts/art/havn75.py -- "$out/sejl.glb"
nice -n 16 gltfpack -i "$out/sejl.glb" -o assets/havn75/sejl.glb -kn -kv -vpf -vtf -vn 12 -cc
cp "$out/sejl.json" assets/havn75/sejl.json
```
