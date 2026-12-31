# The lake margins in June

At Sortedams Sø, Peblinge Sø and Sankt Jørgens Sø, look for stands of young reed growing out into the shallows, with smaller groups of reedmace and yellow flags near the water’s edge. Folded butterbur leaves shade the sedges higher up the bank. The open ground by the Dossering jetty and the break at the skiff keep views across the water.

[Wroblewski recalled reeds and leaning willows](../../src/peblinge/REFERENCE.md) on his childhood walks. [An 1823 account of the clearing of Sankt Jørgens Sø](../../src/lakebank/REFERENCE.md) describes the difficulty of keeping the reeds down. The open water in [Købke’s view from the Dossering, 1838](https://open.smk.dk/artwork/image/KMS359?modal=true) informed the spacing. The plant species, extent of each stand and state of growth on 10 June 1840 are interpretations.

The [common reed](https://www.naturhistoriskmuseum.dk/viden-forskning/naturlex/planter/tagr%C3%B8r) has alternating grey-green leaves. Its new heads come later in the summer, so only old broken stalks interrupt the green here. [Reedmace](https://naturporten.dk/leksikon/danmarks-planter/graesser-og-siv/bredbladet-dunhammer) has a narrower upper spike over a thicker lower one. [Yellow flag](https://naturporten.dk/leksikon/danmarks-planter/urter/gul-iris) begins to flower in June. Its [three broad falls and amber markings](https://arter.dk/taxa/73809) sit above a fan of leaves.

[Butterbur](https://mst.dk/media/3anhtsxq/roed-hestehov.pdf) forms broad, heart-shaped leaves on the wet bank. Its flowers are already over by June. [Museum Skanderborg](https://www.museumskanderborg.dk/planteliste?itemId=Plante%3A55) describes its likely introduction to Denmark as a medicinal plant in the Middle Ages.

## Rebuild

All four models are original geometry. Blender bakes the leaf colours and the shadow between neighbouring blades into the vertices. The same wind moves the reeds and the existing sedges along the water.

Run from `city` with Blender and gltfpack on the path.

```sh
out=$(mktemp -d)
blender -b --factory-startup --threads 2 --python-exit-code 1 -P scripts/art/bred75.py -- "$out"
gltfpack -i "$out/marsh.glb" -o assets/bred75/marsh.glb -kn -kv -vpf -vn 12 -cc
```
