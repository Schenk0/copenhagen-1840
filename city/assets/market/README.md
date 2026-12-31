# Market references

The weathered_planks files are the 1K JPEG diffuse and OpenGL normal maps for [Weathered Planks](https://polyhaven.com/a/weathered_planks), photographed by Dimitrios Savva and processed by Dario Barresi. Poly Haven releases the maps under [CC0](https://polyhaven.com/license). They show wood grain and wear. They are contemporary material samples.

Marie-Louise Berner, [*Ulfeldts Plads juni 1840*, pp. 151–157](https://tidsskrift.dk/fundogforskning/article/download/40779/46158#page=9), discusses the viewpoint, the relative position of the monument, the chalk figure, and the dealer’s sign. Her reproduction of H. C. Stilling’s March 1842 sketch shows a mixture of pitched and rounded stalls. The 1842 inventory records thirteen butchers and sixteen sellers of secondhand goods and vegetables. We use that later total to estimate how much of the square was occupied. Each footprint, its trade and the decision to open it on this Wednesday morning are conjectural. The summer daguerreotype shows shutters closed and cannot date the vendors to this day.

[Klæstrup’s view of the trading booths](https://slaegtsbibliotek.dk/914020.pdf#page=104) shows clothes hanging from an open front, baskets at a short end and different directions of boarding across the roofs. We have interpreted the rounded roofs as overlapping planks held by bent straps. The carpentry, timber washes, fabric shades and dyes are reconstructions.

[awnings.py](../../scripts/art/awnings.py) settles two sizes of linen in Blender, laced to a frame above the counter with the hem hanging loose. [marketShade.ts](../../src/marketShade.ts) fits the folds to twelve frames. Gusts lift the free cloth between the ties. To rebuild the embedded folds from the `city` directory, run `blender -b -t 1 --factory-startup --python-exit-code 1 -P scripts/art/awnings.py`.

See the [Copenhagen City Libraries description of the memorial](https://bibliotek.kk.dk/din/bag-om-kobenhavn/mindetavler/indre-l) for the wording on Ulfeldt’s monument. The plinth and proportions are estimated from historical views.
