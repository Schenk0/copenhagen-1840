# Nyholm building ways

The three vessels show stages of construction. Their identities, sequence, dimensions, fittings and colours are interpretations for the existing [yard plan](../../src/orlog/REFERENCE.md).

[C. L. Petersen's drawing of *Thetis*](https://samlinger.natmus.dk/thm/asset/3179) shows the projecting roof, shores below the pale gunport band, ladder and stern openings. [Eckersberg's 1826 harbour view](https://commons.wikimedia.org/wiki/File:Christoffer_Wilhelm_Eckersberg_-_View_of_the_wharf_at_Nyholm_with_the_crane_and_some_warships_-_Google_Art_Project.jpg) shows the warm roof slopes above the hulls behind the moored ships. The model leaves space aft for the working sheers.

The original Blender geometry follows the game's corvette offsets, with longitudinal ribbands on the open frames and fitted planks on the roofed vessel. The timber grain comes from the existing harbour material. No reference images are included in the mesh.

## Rebuild

Run from `city` with Blender 5.2.5 and gltfpack 1.3.

```sh
blender -b --factory-startup --threads 2 --python-exit-code 1 -P scripts/art/vaerft67.py -- /tmp/nyholm.glb
gltfpack -i /tmp/nyholm.glb -o assets/vaerft67/vaerft.glb -kn -kv -vpf -vtf -vn 12 -cc
```
