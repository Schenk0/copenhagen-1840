# Timber bridges in June 1840

[timberBridges.ts](timberBridges.ts) lays out the deck, piles, railings and portals. [tommerbro.py](../scripts/art/tommerbro.py) builds eight original meshes and their distant versions. They use the workshop materials. No historical image or third-party model is embedded.

## Knippelsbro

Sterm’s 1841 plates show the crossing running past [Strand 70](https://digitalesamlinger.kb.dk/maps/kortsa/2012/jul/kortatlas/object70523/da/) to [Brogade between lots 1 and 20](https://digitalesamlinger.kb.dk/maps/kortsa/2012/jul/kortatlas/object88624/da/). The [1806](../../research/1806.geojson) and [1860](../../research/1860.geojson) parcel layers both carry a strip of public ground across the harbour here. [The shoreline reconstruction](../scripts/waters.py) treats this strip as the bridge. Its former solid approach left only 31.54 m of deck.

[L. Both, 1865, p. 76](https://www.ronlev.dk/bibliotek/0180.pdf#page=86) gives 150 [Danish alen](https://lex.dk/alen), about 94 m. [Villads Christensen](https://www.kb.dk/e-mat/dod/130018785952-bw.pdf#page=85) describes a 300-foot channel, a 24-foot fixed deck and 13½-foot lifting leaves. The model’s 94.15 m deck includes 3.5 m of overlap on each quay, leaving 87.15 m over water.

The precise abutments and the position of the lift are estimates. The projections on the parcel strip suggest a passage about 49.5 m from the Strand end. The [Børsgraven ferry steps](hyre/REFERENCE.md) stay on a short quay beside it. The [lost shoes walk](sophiegade/REFERENCE.md) follows the narrow leaves before turning into Brogade.

The 24-foot fixed deck had an 18-foot carriageway and two 3-foot walks. The lifting leaves narrowed to 13½ feet, about 4.24 m, with 32 feet of water between the stone cribs. Both walks join the road before the leaves. The rails guide the player through this pinch point. The game shows the bridge closed to shipping throughout.

[Chr. Axel Jensen, *Knippelsbro-Minder i Bymuseet*, PDF pp. 18–25](https://slaegtsbibliotek.dk/2023/937275.pdf#page=18) identifies Frederik Christian Willerup’s four winds carved in pine. The north and south winds stand towards Gammelholm, the east and west towards Langebro. The spear and pouring jug mark the Christianshavn end. The museum photographs show restored hands and attributes. The poses, faces, drapery and paint here are interpretations.

The [historical view reproduced by Kend København](https://www.hovedstadshistorie.dk/christianshavn/knippelsbro/) informed the arches, lanterns and side pedestals. Jensen dates the removal of the crowned Frederik VI ornaments only approximately, around 1850. Their appearance in 1830s views makes them plausible in 1840. The [lift gear, cribs and deck profile](bro75/REFERENCE.md) are visual reconstructions. The internal mechanism and lift counterweights are omitted.

## Other crossings

[Eckersberg’s 1836 *Langebro i måneskin med løbende figurer*](https://open.smk.dk/artwork/image/KMS7284) informed the timber rails and iron straps. The bridge predates the 1851 rebuilding described by Christensen. [Lorentzen’s earlier view, fig. 21](https://slaegtsbibliotek.dk/2025/940839.pdf#page=43) shows the timber Stormbroen and Prinsens Bro. [L. Both, PDF pp. 84–86](https://www.ronlev.dk/bibliotek/0180.pdf#page=84) records repairs and replacements, including the 1832–34 reconstruction of Holmens Bro. The exact railing profiles, masonry caps, pile spacing, paint and wheel wear are conjectural.

[Christensen, PDF p. 97](https://www.kb.dk/e-mat/dod/130018785952-bw.pdf#page=97) records rejected requests for drawbridges across the Christianshavn canals. These spans stay fixed. [R. W. Bauer’s later account of Gammelholm, PDF p. 24](https://slaegtsbibliotek.dk/924822.pdf#page=24) describes similar wooden crossings and earlier repairs. It informs the simpler timber spans in the yards.

## Rebuild

Run from `city` using Blender 5.2.5 LTS and gltfpack 1.3.

```sh
out=$(mktemp -d)
RAYS=16 nice -n 16 blender -b --factory-startup --threads 2 --python-exit-code 1 \
  -P scripts/art/tommerbro.py -- "$out/tommerbro.glb"
nice -n 16 gltfpack -i "$out/tommerbro.glb" -o assets/workshop/tommerbro.glb -kn -kv -vpf -vtf -vn 12 -cc
cp "$out/tommerbro.json" assets/workshop/tommerbro.json
```
