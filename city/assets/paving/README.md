# Street paving

The four 1024 × 1024 JPEGs are Charlotte Baglioni’s [Large Pebbles](https://polyhaven.com/a/large_pebbles) material from Poly Haven, released under [CC0](https://polyhaven.com/license). The original [colour](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/large_pebbles/large_pebbles_diff_1k.jpg), [OpenGL normal](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/large_pebbles/large_pebbles_nor_gl_1k.jpg), [ambient occlusion and roughness](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/large_pebbles/large_pebbles_arm_1k.jpg), and [height](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/large_pebbles/large_pebbles_disp_1k.jpg) files match the checksums in the [asset manifest](https://api.polyhaven.com/files/large_pebbles).

Steffen Linvald describes irregular paving and open gutters in Copenhagen, with a change towards more uniform cut stones laid diagonally under a new paving inspector in 1847. See [By og trafik gennem 700 år, pp. 63–64](https://slaegtsbibliotek.dk/2024/932553.pdf#page=64). The 1966 book [Borger i det gamle København, p. 57](https://user-9y8ca5x.cld.bz/BorgerIDetGamleKobenhavn-1966/57/) describes rounded stones in sand.

The [Museum of Copenhagen excavation at Smedestræde in Valby, p. 19, fig. 17](https://cphmuseum.kk.dk/sites/default/files/2022-06/KBM4991_%20Smedestr%C3%A6de%202-2C_Beretning.pdf#page=19) found a nineteenth-century yard paved with irregular stones set flat face up. The [Øster Voldgade excavation, pp. 20–21](https://cphmuseum.kk.dk/sites/default/files/2021-10/KBM4163%20Dronningens%20Tv%C3%A6rgade%2C%20m.fl_.pdf#page=20) records a course of larger stones at the edge of a finer pavement. These are comparisons. Neither excavation gives the layout of Ulfeldts Plads.

The street uses a Blender study of 356 stones bedded in short, staggered courses. Each has a separate footprint, tilt and worn shoulder. A single overhead render records the surface height and the identity of the stone underneath each pixel. This lets the game preserve the worn faces under moving light without loading the sculpted mesh. The warmer and darker bands of granite, their sizes and their distribution are artistic choices.

The 2K [Large Pebbles](https://polyhaven.com/a/large_pebbles) scan supplies fine texture on the new shapes. [PavingStones141](https://ambientcg.com/view?id=PavingStones141) by ambientCG, also [CC0](https://docs.ambientcg.com/license/), supplies grain and a second patch of rougher paving. [Stony Dirt Path](https://polyhaven.com/a/stony_dirt_path) from Poly Haven supplies sand and grit. The 1K JPEGs above are retained as source references.

[Villads Christensen’s account of the paving, scan p. 184](https://www.kb.dk/e-mat/dod/130018785952-bw.pdf#page=184) describes stones shifting in loose sand. The texture blends vary with traffic and drainage. Raised stones are displaced in the mesh close to the camera. The walkable collision surface stays level. The exact stone sizes, amount of sand and state of each street on 10 June 1840 remain uncertain. Patches of standing water are a lighting and surface study, with no weather record implied.

Two steps towards the morning sun give the exposed edges small shadows. Cart tracks reduce relief, smooth the tops and push the sand up the shoulders. These are artistic estimates. No surveyed cross sections survive in the project data.

## Rebuild

Run from `city` with Blender 5.2.5, Python with NumPy, Pillow and SciPy, and ImageMagick. The input scans are already in [assets/stone](../stone). To recreate the original scan inputs from source, [street.sh](../../scripts/art/street.sh) takes the directory containing Poly Haven's 2K JPEG set. [soil.sh](../../scripts/art/soil.sh) packs the soil fields separately.

```sh
out=$(mktemp -d)
blender --factory-startup -b -t 4 --python-exit-code 1 -P scripts/art/piksten.py -- "$out"
python scripts/art/stone_maps.py "$out"
cp "$out/beds.webp" "$out/piksten.webp" "$out/piksten-n.webp" assets/stone/
```

In `beds.webp`, red and blue hold the height and ambient occlusion of the rough patch. Green carries the height of the Blender tile. This keeps the material within WebGL 2's fragment texture budget, including the sky and shadow maps.
