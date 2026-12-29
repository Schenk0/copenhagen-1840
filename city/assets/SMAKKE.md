# Fishing boat at Gammel Strand

[smakke.py](../scripts/art/smakke.py) builds the open fishing boat in `workshop/smakke.glb`. Both meshes use original geometry and vertex colours, the boat kit’s fittings and the [harbour material](../src/vessel.ts). The model contains no imported images, textures or third-party meshes.

## Evidence and interpretation

[Vilhelm Petersen’s 1839 view towards Højbro](https://commons.wikimedia.org/wiki/File:Wilhelm_Petersen_-_H%C3%B8jbro,_1839.jpg) shows working boats alongside the fish sellers and pale slack canvas nearer the bridge. The game keeps that sail on a separate boat.

[Birte Hjorth’s account of fishing at Dragør](https://www.dragoerhistorie.dk/wp-content/uploads/2017/03/Fiskeri-1.pdf#page=4) records six *kragejoller* in an 1812 inventory. [Lex](https://lex.dk/kragejolle) describes the broad, double-ended clinker hull, its use under oars and sail, and the open form of smaller examples.

[Mette Brask and Kaj Madsen](https://sprydstagen.dk/wp-content/uploads/2014/02/FtSF-i-TS-blad-med-billedereksp-god.pdf#page=1) describe the four-sided sail or *smakke*, a loose sprit and a working space clear of fixed booms. Carl Baagøe’s 1887 painting in their article informed the sail colours. The [Flensburg museum’s description of the replica *Abbi*](https://museumshafen-flensburg.de/de/der-hafen/die-schiffe/28-abbi) explains how fishermen drew the sprit in to the mast to handle nets. Both references postdate the scene.

The berth, proportions, partly tied tan sail, worn paint, net and basket of herring are an interpretation. The sources identify no particular vessel here on 10 June 1840.

## Placement

The origin is on the waterline with the bow on +X and starboard facing the quay on +Z. [harbour.ts](../src/harbour.ts) scales the 6.38 m hull to 6.243 m. The dimensions in `workshop/smakke.json` include the projecting rudder, mast and fenders. The mooring lines start where the short ropes from the rings pass over the wooden fairleads. Keep their endpoints in sync with `deck` in the Blender script.

`smakke_far` shares the origin and rig profile of `smakke`. The distant hull doubles as the moving shadow mesh. The second UV set selects the construction material and controls how much the loose canvas moves.

## Rebuild

Run from `city` using Blender 5.2.5 LTS and gltfpack 1.3.

```sh
out=$(mktemp -d)
RAYS=16 nice -n 16 blender -b --factory-startup --threads 3 --python-exit-code 1 \
  -P scripts/art/smakke.py -- "$out/smakke.glb"
nice -n 16 gltfpack -i "$out/smakke.glb" -o assets/workshop/smakke.glb -kn -kv -vpf -vtf -vn 12 -cc
cp "$out/smakke.json" assets/workshop/smakke.json
```
