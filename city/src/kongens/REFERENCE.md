# Kongens Nytorv, 10 June 1840

## Hesten

Sterm places the statue on the sightline from Charlottenborg’s balcony. Compare his [1840 Øster plan](https://digitalesamlinger.kb.dk/maps/kortsa/2012/jul/kortatlas/object70678/da/) with the [1841 Kjøbmager plan](https://digitalesamlinger.kb.dk/maps/kortsa/2012/jul/kortatlas/object70347/da/). The latter shows approximately forty dots around a circle with a radius near 32 metres. The equestrian group faces towards the old theatre side of the square. Its bearing, the gate openings and the extent of the paving work on this day are estimates.

The [two elevations of the monument](https://samlinger.natmus.dk/dmr/asset/174164) in Nationalmuseet give the proportions of the pedestal and its projecting seats, the line of ironwork and the two levels of stone kerbs. The museum dates the sheet only to 1688–1900. It is a design reference and may include proposals. [Local copy, Nationalmuseet DMR 174164](../../assets/kongens/174164.jpg), marked [Public Domain](https://creativecommons.org/share-your-work/public-domain/) by the museum. See also [Frederik Riise’s photograph](https://commons.wikimedia.org/wiki/File:Christian_V_by_Frederik_Riise.jpg) for the pose of the rider and [the lead horse from the side](https://commons.wikimedia.org/wiki/File:Christian_V_statue_(original).JPG). These later photographs served only as visual references.

[The Lapidarium](https://pure.kb.dk/ws/portalfiles/portal/9665557/C4s_Bryghus_Lapidarium_DK.pdf#page=17) describes the gilded lead, the loss of the gold and the gradual collapse of the group before it was recast in bronze in the twentieth century. The rendering estimates a weathered grey metal with a little warmth left on the surface. The crossed legs and stance take their cue from the lead group. How far the lead had sagged by 1840 is uncertain.

[The four figures](https://www.hovedstadshistorie.dk/kongens-nytorv/kongens-nytorv/) include Minerva with a spear and Hercules with a club facing the Academy, and a queen with an urn and Alexander with the Gordian knot facing the opposite side. The reconstruction adapts costume and drapery, particularly on the fallen figure of Envy beneath the horse. Faces are studies of forms in shadow. They use the [same CC0 base](../../assets/cast/README.md) as the Børsen figures.

The [mounted group](../../assets/kongens/hesten.glb) was modelled for the walk. Its [Blender script](../../scripts/art/kongens/hesten.py) bends the working horse from [anatomy.py](../../scripts/art/anatomy.py) into a collected trot in diagonal support, then adds a rider, Envy and the four seated [figures](../../scripts/art/kongens/sculpture.py). To rebuild from `city`, prepare the same MakeHuman cache as for the walking figures. With Blender and gltfpack on PATH run

```sh
python scripts/art/anatomy.py /tmp/horse.npz
PORTRAITS=/tmp/mh blender -b --python-exit-code 1 -P scripts/art/kongens/hesten.py -- /tmp/horse.npz /tmp/kongens.glb
```

## Crossing the square

In [*København i Kristian den Ottendes og Frederik den Syvendes Tid*, pp. 172–73](https://www.kb.dk/e-mat/dod/130018785952-bw.pdf#page=183), Villads Christensen describes two stone walks towards Bredgade through the enclosure. The paths disappeared when trees were planted in 1855–56. The exact width and alignment are conjectural. N. Koch’s [winter view of 1845](https://www.hcandersen-homepage.dk/wp-content/uploads/2012/04/hca_vingaardstraede.pdf#page=14) shows the lower rail surrounding the grille. [An 1853 print at SMK](https://open.smk.dk/artwork/image/KKSgb5624) gives an impression of the scale of that expanse, the scattered groups of people and the routes taken by carts and horses. Routes in the simulation are staged.

The square had a long reputation for muddy cobbles and unfinished repairs. Christensen records the nickname **Schæfferhøj** for the piles of paving stones. The joke was at the expense of the mayor responsible for the work. [Steffen Linvald, *By og Trafik gennem 700 Aar*, p. 63](https://slaegtsbibliotek.dk/2024/932553.pdf#page=64) also dates completion of the paving to 1840–41. The paver’s wooden rammer follows the description in [H. C. Andersen, *To Jomfruer*, 1853](https://tekstnet.dk/books/andersen-hc_to-jomfruer/singlepage/). The workers, their timetable and the locations and size of the piles are imagined.

## The old Royal Theatre

In 1840 the company played in the [earlier house on the site of Holmens Kanal](https://www.kglteater.dk/om-det-kongelige-teater/teatrets-historie/). The date matters here. Harsdorff had rebuilt the part facing the square in 1773–74. The imposing theatre standing here today opened in 1874.

* A. Rosenberg’s elevation, about 1830, reproduced in [*København som kulturby 1796*, p. 67](https://slaegtsbibliotek.dk/2025/944578.pdf#page=65), sets the proportions of the four Ionic columns, the three sizes of lights, the raking cornice and the carriage pavilions of 1792. C. F. Christensen’s [coloured view](https://www.hcandersen-homepage.dk/wp-content/uploads/2012/04/hca_vingaardstraede.pdf#page=3) gives the ochre wash, the side elevation and the chain posts.
* [Øster 267 in the parcel survey](https://static.kbharkiv.dk/matrikelkort/) gives the long axis and the unusual rotated squares at the entrance. [Sterm](https://digitalesamlinger.kb.dk/maps/kortsa/2012/jul/kortatlas/object70678/da/) supplies the broader side galleries missing from the cadastral outline. The earlier central block measured 57 by 28 Danish ells according to [*Folkekalender for Danmark* for 1858, pp. 119–122](https://da.wikisource.org/wiki/Folkekalender_for_Danmark_1858#119). The alterations this account describes for 1855 and 1857 were still in the future.
* The stepped roof and ochre side walls follow the print. Precise heights, colours, the alley and canal elevations, and how the different roof pitches meet are estimates. The dedication adapts the legible portions of the tablet in Rosenberg’s drawing. The relief of two figures, masks and a lyre is an interpretation of its outlines. The faces were modelled with the same CC0 base as the figures at Hesten.
* The cast and running order on [Wednesday 10 June, season 92](https://www.danskforfatterleksikon.dk/1850t/t1850kgl92.htm#dato_10-06-1840) come from Niels Jensen’s repertoire, citing A. Aumont and E. Collin. It was a summer performance. [*Elverhøi*](https://www.danskforfatterleksikon.dk/1850t/tnr581.htm#dato_10-06-1840) was followed by [*Emilies Hjertebanken*](https://www.danskforfatterleksikon.dk/1850t/tnr591.htm#dato_10-06-1840). Both role histories indicate Johanne Luise Heiberg, first as Agnete and then alone on stage as Emilie. The [bill](../../assets/kongens/juni.webp) is an original setting of the titles and selected roles. The decoration and type are conjectural. No performance is staged on the morning walk.
* The folding hood, wheel sizes, springs and outline of the waiting carriage draw on a Danish coachmakers’ plate of 1843, reproduced in [Ole Jespersen, *Vognhistorie år 1800–1860*](https://karetmager.dk/vognhistorie-aar-1800-1860/). The dimensions were fitted to one harnessed horse and the existing rig. Its colour, the cabman and the people coming to read the bill are imagined.

The printed notice uses [Unifraktur Cook Bold](https://github.com/google/fonts/tree/main/ofl/unifrakturcook) and [Unifraktur Maguntia Book](https://github.com/google/fonts/tree/main/ofl/unifrakturmaguntia), both SIL Open Font License. Only rasterised lettering ships with the walk. To rebuild with the two TTF files in a directory and the same MakeHuman cache as above, run from `city`

```sh
python scripts/art/kongens/notice.py /tmp/fonts
PORTRAITS=/tmp/mh blender -b --python-exit-code 1 -P scripts/art/kongens/tympanum.py -- /tmp/relief.glb
```
