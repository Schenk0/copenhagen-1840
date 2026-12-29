# A merchant brig off Brogade

[H. G. F. Holm’s view from Gammelholm, about 1840](https://slaegtsbibliotek.dk/2025/946938.pdf#page=108) shows a dark two-masted ship with a pale stripe and patches of loose canvas just left of Brogade 1. Its bow points towards [Knippelsbro](../src/knippelsbro.md). The house, the bridge and the two church spires help locate the scene. The berth, dimensions and condition of the rig are estimates from that view.

The model interprets the ship as a [brig](https://lex.dk/brig), carrying square sails on both masts. [Jacob Petersen’s 1844 portrait of *Colibri*](https://commons.wikimedia.org/wiki/File:Jacob_Petersen_-_Briggen_Colibri_af_Apenrade,_f%C3%B6rt_af_Capitn._N._C._Gr%C3%B6nneb%C3%A6k_-_1844.png) informed the sheer, contrasting paint, ship’s boat, gaff and long jib boom. That vessel postdates the scene. The ship in the game is unnamed. Its colours, furled courses, Danish flag and arrangement of running rigging are interpretations.

## Placement

[brig.py](../scripts/art/brig.py) builds two original meshes, `merchant` and `merchant_far`. Both use metres and share a waterline origin, with the bow on +X and the quay on the port side, −Z. The 28 m hull is about 38 m overall with the projecting spars. The two eyes in [harbour.ts](../src/harbour.ts) meet the spliced lines over the port rail. The hired boat keeps clear of a 30 m by 9 m rectangle around the low hull, cutwater and anchor gear.

The second UV set selects the [boat material](../src/vessel.ts) and controls wind movement. Each loose sail is one continuous surface, with seams and weathering in the vertex colours and UVs. No external images or meshes are embedded.

## Rebuild

Run from `city` using Blender 5.2.5 LTS and gltfpack 1.3.

```sh
out=$(mktemp -d)
RAYS=16 nice -n 16 blender -b --factory-startup --threads 2 --python-exit-code 1 \
  -P scripts/art/brig.py -- "$out/brig.glb"
nice -n 16 gltfpack -i "$out/brig.glb" -o assets/workshop/brig.glb -kn -kv -vpf -vtf -vn 12 -cc
cp "$out/brig.json" assets/workshop/brig.json
```
