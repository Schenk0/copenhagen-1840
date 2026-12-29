# Yderreden, 10 June 1840

The [quarantine pier and six closer vessels](../../src/langelinie/REFERENCE.md) belong to the Langelinie scene. The new ships lie farther out, beyond the player’s rowing grounds. From the upper platform of the Nyholm masting crane look northeast past the anchorage.

Adolph Friedrich Vollmer’s [*Sejlende og krydsende skibe, Øresund*, 1832](https://open.smk.dk/artwork/image/KMS213) informed the contrast of rust-coloured cloth, pale square sails and distant traffic. C. W. Eckersberg’s [1828 study of ships lying off Helsingør](https://open.smk.dk/artwork/image/KMS608) shows the spread of the yards, shrouds, stays and bare masts at anchor. His [view of Thorvaldsen’s arrival at Copenhagen in 1838](https://kataloget.thorvaldsensmuseum.dk/B217) depicts a ceremonial gathering. The model omits that flotilla.

The [rigging diagrams in Lex](https://lex.dk/rigning) distinguish the square-rigged [brig](https://lex.dk/brig), the [skonnertbrig](https://lex.dk/skonnertbrig) with a fore-and-aft main, the [three-masted full-rigger](https://lex.dk/fuldrigger) and the smaller single-masted coaster. These five original meshes use one waterline origin per hull, with the bow on +X and Y upwards. No images from the paintings are embedded.

The ship types, counts, paint, estimated dimensions, anchorages and course are illustrative. No individual ship or departure on this date is identified. [The scene](../../src/reden/index.ts) instances 17 anchored vessels and eight under way. The moving ships follow one offshore curve in the same direction. Both ends are beyond the maximum view distance. They share the harbour’s cloth and paint shader with additional backlighting on the canvas.

## Trekroner

The [battery](../../src/reden/trekroner.ts) lies about 1.5 km northeast of the quarantine pier. [Købke’s view from Kastellet, 1831–34](https://open.smk.dk/artwork/image/KMS3481) shows its low profile. Two brick barracks were [built in 1838–39](https://fortidsmindeguide.dk/images/PDF/I_krigens_fodspor_KUAS_web.pdf#page=28), one on each side of the harbour entrance.

The model follows Tom Wismann’s [plan and dimensions, pp. 16–17](https://marinehist.dk/orlogsbib/w/Wismann.pdf#page=18), a truncated bastion about 280 by 170 metres with a sheltered basin. His [chronology, pp. 54–59](https://marinehist.dk/orlogsbib/w/Wismann.pdf#page=56) places the granite facing and landward wall before 1840 and the central casemate and light in the 1860s. [GeoNames](https://www.geonames.org/2611269/trekroner.html) and the [present island location](https://mapcarta.com/W305473012) (© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)) informed the alignment. Heights, colours and the position of the roofs are approximate. Only the distant silhouette is modelled.

## Looking back into the harbour

The [smaller silhouettes](../../scripts/art/offing.py) belong to the same moored boats you pass on foot. Each hull uses its workshop offsets, with a continuous plank face, deck, sheer and stripe. The spars, furled sails and long stays follow the positions of the original rig, including the shortened bowsprits of moored vessels.

An 11.3 metre coaster spans under two degrees at 340 metres. Beyond that angle the rig switches to these outlines. The distance scales with the length of the vessel and the magnification of the lens. Close ships, moving shadows and unsupported types keep the existing models. The new file loads after the walk starts. If the file cannot be fetched, the older models stay in view.

## Rebuild

From `city`, with Blender 5.2.5 and gltfpack 1.3 installed, run

```sh
out=$(mktemp -d)
RAYS=8 OMP_NUM_THREADS=2 OPENBLAS_NUM_THREADS=1 nice -n 16 blender -b --factory-startup --threads 2 --python-exit-code 1 \
  -P scripts/art/reden/roadstead.py -- "$out/roadstead.glb"
nice -n 16 gltfpack -i "$out/roadstead.glb" -o assets/reden/roadstead.glb -kn -kv -vpf -vtf -vn 12 -cc
blender -b --factory-startup --threads 4 --python-exit-code 1 -P scripts/art/offing.py -- "$out/offing.glb"
gltfpack -i "$out/offing.glb" -o assets/reden/offing.glb -kn -kv -vpf -vtf -vn 12 -cc
```
