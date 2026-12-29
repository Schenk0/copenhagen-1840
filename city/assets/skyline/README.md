# København fra Rundetaarn

At **København fra Rundetaarn**, look across St. Nicolai towards the harbour. From left to right, the four high points are the [spiral stair](../../src/frelsers/REFERENCE.md), [fire watch](../../src/nikolaj/REFERENCE.md), Exchange dragons and [Frederiks tydske Kirke](../../src/christians/REFERENCE.md). St. Nicolai had lost its spire in 1795. Its flat top is intentional.

The buildings come from the same reconstruction as the street. Beyond each building’s usual draw distance a smaller opaque model takes over in elevated views and from the open quays. The kit includes 22 sections. Børsen keeps its separate dragon sculpture, and the ordinary roofs come from the cadastral lots as before. The distant models share the morning light and haze. The exact visibility, colours and contrast are an interpretation.

[Blender](../../scripts/art/skyline.py) snaps the geometry to a 40 cm grid. At 600 m each cell spans about one pixel on a 1920-pixel-wide view. Tests from the tops of the towers showed that sampling only a few rays across each wall left gaps in the Exchange roof and the tiers above Strandgade. The bake now tests the exposed faces individually and keeps joined tiers above the main roofline. Fine ironwork, glazing and small ornaments simplify at this range. The result uses 80,663 triangles from 670,494 source faces. The web edition requests it after play starts.

## Rebuild

Run from `city` with the usual offline build tools, Python and Playwright Chromium, Blender 5.2.5 and gltfpack 1.3. Capture reads the original exteriors from the offline build. Their names in `Work.finish` identify the parts even if their construction order changes.

```sh
out=$(mktemp -d)
node scripts/build.mjs --offline
python scripts/art/skyline.py dist/Copenhagen-1840.html "$out"
blender -b --factory-startup --threads 3 --python-exit-code 1 \
  -P scripts/art/skyline.py -- "$out" "$out/towers.glb"
gltfpack -i "$out/towers.glb" -o assets/skyline/towers.glb -kn -kv -vpf -vtf -vn 8 -vc 6 -vp 12 -cc
```

Rebuild the game to include the new kit. Compare the view above with **Over St. Nicolai** and **Store Mastekran**, including the reflected skyline.
