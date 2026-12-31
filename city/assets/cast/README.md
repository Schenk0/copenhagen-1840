# People, clothing and harness

The [vegetable wagon](../TORVEVOGN.md) has a working driver in a short waistcoat, linen shirtsleeves, loose trousers and boots. [*Dagligliv i Danmark 1790–1870*](https://slaegtsbibliotek.dk/923267.pdf#page=32) and [the National Museum’s rural costume collection](https://natmus.dk/historisk-viden/temaer/landbohistorie/bondedragter-paa-frilandsmuseet/) informed the outfit. The cap, combinations of garments and colours are imagined. See also the [working horse and harness](HARNESS.md).

The artist scripts fit faces and hands from the [CC0 MakeHuman core](https://www.makehumancommunity.org/content/license.html). [humans.py](../../scripts/art/humans.py) obtains the mesh, morphs, eye and skin sources. [cast.py](../../scripts/art/cast.py) builds the dressed characters in Blender. The figures, patterns and colours interpret a crowd in 1840. They are fictional people.

[Poly Haven, CC0](https://polyhaven.com/license) provides the surface scans. The runtime samples packed OpenGL normal components, fibre or hide density and, for the satchel, roughness.

* [Poly Wool Herringbone](https://polyhaven.com/a/poly_wool_herringbone) and [Rough Linen](https://polyhaven.com/a/rough_linen) by colormass and Rico Cilliers
* [Brown Leather](https://polyhaven.com/a/brown_leather) and [Fabric Leather 02](https://polyhaven.com/a/fabric_leather_02) by Rob Tuytel

Repack those materials with [textiles.sh](../../scripts/art/textiles.sh) and [leather.sh](../../scripts/art/leather.sh). The first script also packs the separate face and hand regions of the MakeHuman skins into matching texture atlases. The coat and satchel are generated from the patterns in the art scripts. The horse and harness are separate models.

## Costume references

The checked cloth and sleeves in [dress.py](../../scripts/art/dress.py) draw on a Danish [hvergarn dress from about 1840](https://samlinger.natmus.dk/dnt/asset/539416). The long mantle, headscarves and market postures draw on Wilhelm Marstrand’s two Copenhagen street scenes from 1831, [figures 6 and 7 in Perspective](https://www.perspectivejournal.dk/en/wilhelm-marstrand-a-cosmopolitan-artist-caught-in-a-vortex-of-images/).

The Met’s [silk bonnet](https://www.metmuseum.org/art/collection/search/104217), [gathered cotton dress](https://www.metmuseum.org/art/collection/search/108095) and [American frock coat](https://www.metmuseum.org/art/collection/search/84364), all dated to about 1840, helped with the construction of the clothes. These are visual references. The game uses original geometry and textile patterns.

[wardrobe.ts](../../src/wardrobe.ts) fits the clothes to individual residents. Some women go without a bonnet or kerchief, exposing their pinned hair or the bodice underneath. Others wear the short cape on its own. The coloured caps, pairs of narrow stripes and small checks on the folded scarves are interpretations.

The hatless church visitors in [barber.py](../../scripts/art/barber.py) wear styles suggested by two Danish portraits at SMK. C.A. Jensen’s [C.W. Eckersberg (1832)](https://open.smk.dk/artwork/image/KMS1762) informed the elder’s swept silver hair and high collar. Christen Købke’s [Wilhelm Marstrand (1836)](https://open.smk.dk/artwork/image/KMS1348) informed the student’s dark forelock and neckcloth.

The young walker’s stance and short wrapped neckcloth also draw on the Købke portrait and Constantin Hansen’s [Et selskab af danske kunstnere i Rom (1837)](https://open.smk.dk/artwork/image/KMS3236). The Met’s [fur and silk hat from about 1835](https://www.metmuseum.org/art/collection/search/168293) informed the crown and bound brim. The satchel and its handling, including how he catches the shoulder strap, are interpretations.

His gathered sleeves, dark cuff braid and two pairs of covered buttons on the back pleats draw on [a British frock coat from about 1840 at National Museums Scotland](https://www.nms.ac.uk/collections/search/object?entry=31732). The National Museum of Denmark describes [dark coats, patterned trousers and lighter summer fabrics](https://natmus.dk/historisk-viden/temaer/modens-historie/1840-1890/bukser-og-frakke/). Its surviving checked trousers with four buttons at each ankle date to the 1850s. The linen check and the use of those fastenings in June 1840 are interpretations.

## Riding ground

The lesson is an imagined scene. Wilhelm Marstrand’s [Ryttere (1831)](https://open.smk.dk/artwork/image/KKSgb5870) informed the coats, hats and riding posture. The long green habit spilling down one side of the horse and the pale mane draw on Johan Thomas Lundbye’s [Erindring fra Ridehuset (22 March 1844)](https://open.smk.dk/artwork/image/KKS1986-7%20verso). Christian David Gebauer’s [Hesten Springer (1822)](https://open.smk.dk/artwork/image/KKSgb12672) guided the grey coat. The horses, clothes and saddles are original models. No rider represents a named person.

[habit.py](../../scripts/art/habit.py) cuts the mounted clothes for figures 20–22. [saddle.py](../../scripts/art/saddle.py) fits both saddles and the bridles to the same horse as the carriages. The game solves a four-beat walk and a two-beat trot from distance travelled, with approximate stride lengths and timing.

To rebuild the tack, use the same horse volume as [stable.py](../../scripts/art/stable.py). Set `CACHE` to a working directory outside the project. Run these commands from `city` with Blender, gltfpack and the Python dependencies for [volume.py](../../scripts/art/volume.py) installed.

```sh
python scripts/art/anatomy.py "$CACHE/horse" --step .0036 --count 62600
RAYS=22 blender -b --factory-startup --python-exit-code 1 -P scripts/art/saddle.py -- "$CACHE/horse.npz" "$CACHE/saddle.glb"
gltfpack -i "$CACHE/saddle.glb" -o assets/cast/saddle.glb -kn -kv -vpf -vtf -cc
```

## Expressions

[expression.py](../../scripts/art/expression.py) fits four poses from the same [CC0 MakeHuman data](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/targets/expression/units). The two closest detail levels keep the face on a separate mesh so clothing colours share the facial geometry. The game animates blinking, smiles, speech, brows and gaze. Mouth movements follow the two beats of a passer-by’s greeting. Elsewhere they accompany gestures.

At the two closest levels a joint chain for each bare finger follows the wearer’s grip. Hands respond to the reins, market baskets, conversation and the weight of the bag. The mounted figures use pre-shaped riding grips. Nearby walkers sometimes glance or nod to one another.

## Walking and running

The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.

The walk profiles use CMU takes 07_05, 08_01, 16_16, 35_29 and 39_09. The run uses 09_01, 09_04, 16_35, 16_55 and 35_19. [gaits.py](../../scripts/art/gaits.py) reads joint tracks from a [pinned GLB conversion](https://huggingface.co/datasets/codepawl/cmu-mocap-glb/tree/acfbd6e18d3f928a83767fa677de1b390f52291d/skeleton) under [CMU's terms](https://mocap.cs.cmu.edu/faqs.php). It aligns footsteps, averages complete cycles and fits periodic curves to the proportions of the dressed figures. The game ships those curves in `gaits.json`. It solves foot placement, turns and the motion of the clothes locally.

Run `python scripts/art/gaits.py CACHE` from `city` with NumPy and SciPy installed. Set `CACHE` to a directory outside the project for the source clips.
