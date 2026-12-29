# The green market wagon

The wagon entering Ulfeldts Plads is carrying greens from Amager. Look for the initials sewn into the cloth hanging over the left side. Walk behind to see how the rails rise to meet the removable tailboard.

[M. Therkildsen and Anne Majken Rud, “Amagerbruget” (1985), p. 51, ill. 17](https://havehistoriskselskab.dk/wp-content/uploads/2014/12/1985_15_kompakt.pdf#page=53) describe willow baskets covered with white linen embroidered with their owners' initials. Heavier produce travelled low in the wagon, with room for a second row of baskets above. The authors date the arrival of wooden packing cases to around 1920–30. Their photograph of a loaded wagon at Strandlyst, Store Magleby, dates from about 1906. The caption describes dark green paint with optional black and white lining.

This is later evidence for a tradition. The particular wagon, its proportions, one-horse team, carved outline, lining pattern, initials and delivery to the square are an interpretation for the walk. The same body appears on the other vegetable wagons. The timber, grain and cask wagons keep their own plainer boards.

## Building the wagon

[torvevogn.py](../scripts/art/torvevogn.py) makes the coachwork, driver's seat, covered hampers and lashings in Blender. Both meshes share the wheel centres of [wheels.py](../scripts/art/wheels.py). The pivot stays in the axle frame, so keep the offset when exporting. [wain.ts](../src/wain.ts) mounts the [upper tier of vegetables](GROENT.md), turns the running gear and connects the [horse harness](cast/HARNESS.md) to the driver's hands.

Run from `city` with Blender 5.2.5 and gltfpack 1.3.

```sh
out=$(mktemp -d)
RAYS=24 blender -b --factory-startup --threads 3 --python-exit-code 1 \
  -P scripts/art/torvevogn.py -- "$out/torvevogn.glb"
gltfpack -i "$out/torvevogn.glb" -o assets/workshop/torvevogn.glb -kn -kv -vpf -vtf -cc
cp "$out/torvevogn.json" assets/workshop/torvevogn.json
```
