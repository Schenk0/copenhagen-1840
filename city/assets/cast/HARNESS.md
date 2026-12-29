# The market horse

The cart uses a Danish [stavsele](https://lex.dk/stavsele). Two bent wooden staves bear on separate shoulder pads. The [Åsum local archive](https://aasumby.dk/lokalhistoriskarkiv/index.php/staupudevej) describes their projecting ends and the straps joining them at top and bottom. Lundbye’s [1842 horse study](https://museumordrupgaard.dk/samlingen/st%C3%A5ende-hest-studie) guided the bridle and the fall of the mane. His [1845 drawing at SMK](https://open.smk.dk/artwork/image/KKSgb69) informed the collar silhouette. The fittings and their arrangement on this particular cart are an interpretation. All geometry is original.

Run from `city` with the Python dependencies for [volume.py](../../scripts/art/volume.py), Blender 5.2.5 and gltfpack. The [riding saddles](README.md#riding-ground) use the same body. Reuse that `horse.npz` if available.

```sh
CACHE=$(mktemp -d)
python scripts/art/anatomy.py "$CACHE/horse" --step .0036 --count 62600
RAYS=24 blender -b --factory-startup --threads 5 --python-exit-code 1 \
  -P scripts/art/stable.py -- "$CACHE/horse.npz" "$CACHE/sculpt.glb"
gltfpack -i "$CACHE/sculpt.glb" -o "$CACHE/horses.glb" -kn -kv -vpf -vtf -cc
cp "$CACHE/horses.glb" assets/cast/horses.glb
```

Keep the floating-point metre coordinates and both UV sets. The second set identifies bones and surfaces. Vertex alpha on the coat stores contact shading for the working harness only. If you move either iron rein guide in [harness.py](../../scripts/art/harness.py), move the matching control point in [wain.ts](../../src/wain.ts).
