# Copenhagen house surfaces

The maps below are [CC0 scans from Poly Haven](https://polyhaven.com/license). The project keeps 1K WebP copies of the original JPEG maps. The roof scan supplies fine surface grain for the new tile maps. The normal maps use the OpenGL convention.

| Source | Artists | Files |
| --- | --- | --- |
| [White Rough Plaster](https://polyhaven.com/a/white_rough_plaster) | Rob Tuytel | `plaster.webp` (diffuse), `renderNormal.webp` (normal) |
| [Roof 09](https://polyhaven.com/a/roof_09) | Rob Tuytel | `pantile.webp` (diffuse), `pantileNormal.webp` (normal), `pantileArm.webp` (ambient occlusion, roughness, metallic) |
| [Weathered Brown Planks](https://polyhaven.com/a/weathered_brown_planks) | Dimitrios Savva and Rico Cilliers | `boards.webp` (diffuse) |

These are modern material samples. The scene adjusts their scale, pigmentation and weathering to approximate limewashed walls, fired tiles and painted wood. They cannot establish the surfaces or colours of a particular house in 1840.

The opening square uses [Faber’s 1840 view](../../../research/views/1840-Faber.jpg) to guide the roofline and arrangement of windows. [Marie-Louise Berner’s study of the photograph](https://tidsskrift.dk/fundogforskning/en/article/view/40779) records the wording “Wahlske Boghandling” on the shop sign (p. 145). The projecting shop windows follow [Villads Christensen’s description of Copenhagen](https://www.kb.dk/e-mat/dod/130018785952-bw.pdf#page=37). The typeface, colours, occupied rooms, glass reflections and placement of individual projecting windows are illustrative reconstructions.

## Vingetegl

The [Danish conservation guide, pp. 1, 4–5](https://slks.dk/fileadmin/user_upload/SLKS/Omraader/Kulturarv/Bygningsfredning/Gode_raad_om_vedligeholdelse/4.2_Tegltage_med_vingetegl.pdf#page=4) illustrates the curve of the pan, the projecting wing and the cut corners where the tiles overlap. The profile, overlap and variation in the firing here are estimates.

The Blender study lays 16 tiles across ten courses in a repeating square 3.28 m on a side. Each tile has its own slight twist and colour. Cycles records the surface height and the identity of the topmost tile. The converter keeps only fine grain from Roof 09, so the two patterns of joints do not compete. The game uses three 1K images for the clay, the normals and a linear map packing occlusion, roughness and height into red, green and blue. The house supplies the overall colour. A larger pattern of soot runs across several courses.

Rebuild from `city` with Blender (tested with 5.2.5), Python, NumPy, SciPy and Pillow with WebP support.

```sh
out=$(mktemp -d)
blender --factory-startup -b -t 4 --python-exit-code 1 -P scripts/art/vingetegl.py -- "$out"
python scripts/art/tile_maps.py "$out"
cp "$out"/vingetegl*.webp assets/fronts/
```
