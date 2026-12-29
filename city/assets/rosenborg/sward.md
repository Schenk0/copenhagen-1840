# Grass in the gardens and commons

The [garden references](../../src/rosenborg/REFERENCE.md) guide the contrast between the open lawns, the old lime walks and the planted beds. The taller grass on the commons and the species in each patch are an interpretation of early summer. [A June 1843 study near Vejby](https://slaegtsbibliotek.dk/2025/949477.pdf#page=31) gives a nearby comparison for the longer grass.

The new meshes follow the branching flower heads of [cock’s-foot](https://www.naturbasen.dk/art/4215/almindelig-hundegraes) and the three leaflets and rounded heads of [white clover](https://www.naturbasen.dk/art?id=2881). Both were built in Blender for this walk. Four side views of the same stems and leaves carry the grass into the distance. The artist references contribute no pixels to the game.

## Rebuild

Run from `city` with Blender, gltfpack and ImageMagick on the path.

```sh
out=$(mktemp -d)
blender -b --factory-startup --threads 2 --python-exit-code 1 -P scripts/art/sward.py -- "$out"
gltfpack -i "$out/sward.glb" -o assets/rosenborg/sward.glb -kn -kv -vpf -vn 12 -cc
magick "$out/sward.png" -strip -quality 83 assets/rosenborg/sward.webp
```

The [Poly Haven plants](README.md#garden) stay in `plants.glb`. Keep the texture coordinates when packing the meshes because the game attaches materials after loading them. Floating-point positions preserve the height of even the shortest leaves when applying the model transforms.
