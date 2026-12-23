# Rosenborg and Kongens Have

## Garden

These [Poly Haven](https://polyhaven.com/license) sources are CC0. The game carries local, packed copies.

- [Grass Ground](https://polyhaven.com/a/grass_ground) by Charlotte Baglioni. Diffuse and OpenGL normal maps.
- [Grass Path 2](https://polyhaven.com/a/grass_path_2) by Rob Tuytel. Diffuse and OpenGL normal maps.
- [Shrub 02](https://polyhaven.com/a/shrub_02) by Rico Cilliers. Four individual shrubs and two views of a clump, rendered against a transparent background in Blender Cycles.
- [Grass Medium 01](https://polyhaven.com/a/grass_medium_01) and [Dandelion 01](https://polyhaven.com/a/dandelion_01). Photographs by Rob Tuytel, models by Rico Cilliers. The packer selects six grass plants, a single bloom and a rosette.

For each model, put the 1k glTF and its dependencies in `downloads/asset_name/1k/` and include the separate `asset_name_alpha_1k.jpg` there. Retain the glTF’s textures folder. For each ground material put the diffuse and OpenGL normal JPGs together at the same level. From `city`, run `bash scripts/art/rosenborg/pack.sh downloads /tmp/plant-work` with Blender, ImageMagick and gltfpack on the path. The path layout, blades of short grass, colour variation and wind run in the game.

## Two copper lions

These are new meshes, sculpted for the walk from the references in [the castle notes](../../src/rosenborg/REFERENCE.md). No museum image or photograph forms part of the models. The left animal has a closed mouth. The right animal lifts its chin and shows its teeth. Both look towards the garden.

Run `bash scripts/art/rosenborg/statues.sh /tmp/lion-work` from `city`. The shape stage uses the Python tools in [volume.py](../../scripts/art/volume.py), including NumPy, SciPy, scikit-image and fast-simplification. Blender adds the detail and casts the short shadow rays before gltfpack compresses the pair.
