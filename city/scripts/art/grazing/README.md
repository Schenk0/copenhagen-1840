# Grazing stock

All the models and coat data in this directory are original. No animal photos, scans or commercial models are embedded. The animals are interpretations for a June morning. The locations, numbers and exact coat patterns are staging choices.

I used the [Danish livestock authority’s account of landrace sheep](https://www.lfst.dk/landbrug-og-planter/husdyrgenetiske-ressourcer/oprindelige-danske-husdyrracer/faar-og-geder) for the exposed, darker legs and grey or brown heads. [NordGen](https://www.nordgen.org/our-work/farm-animals/nordic-native-breeds/danish-sheep-breeds/) describes the history of crossbreeding and shorter tails. The horned cattle draw on the [Danish cattle histories](https://www.lfst.dk/landbrug-og-planter/husdyrgenetiske-ressourcer/oprindelige-danske-husdyrracer/kvaeg) and the colours and scale of animals in [Lundbye’s Zealand landscapes](https://nivaagaard.dk/en/the-collection/lundbye-j-th-3/). No particular modern pedigree is assumed.

## Rebuild

Run from the city directory with Python, NumPy, SciPy, scikit-image, fast-simplification, Pillow, Blender 5 and gltfpack. The first two commands use volume.py and sewing.py one directory above. Keep the rig’s rest points aligned when editing the shoulders, hooves or jaw.

```sh
dir="$(mktemp -d)"
python3 scripts/art/grazing/sculpt.py "$dir"
blender -b --factory-startup --threads 2 --python-exit-code 1 -P scripts/art/grazing/finish.py -- "$dir"
gltfpack -i "$dir/flock.glb" -o assets/grazing/flock.glb -kv -kn -vpf -vtf -vn 12 -cc
python3 scripts/art/grazing/fibre.py assets/grazing
```

The three mesh levels share rest coordinates. The second UV set stores part and surface identifiers. The colour attribute includes short-range occlusion. At a distance the runtime freezes a low-detail pose for each species. The individual skeletons, ear motion and hoof placement are reserved for the nearest flock.
