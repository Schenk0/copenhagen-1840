# From Frederiksholms Kanal to Christiansborg

Choose **Marmorbroen** on the map. The two marble walks turn towards covered passages, leaving the raised centre of the bridge open for carriages. Inside a pavilion, turn the camera upwards. Then cross into the riding ground and look back at the gates.

## Bridge, pavilions and low galleries

The marble bridge follows the bank crossings on the 1860 survey. The bridge in the game is 33 m long between the approaches and 15.1 m wide before the parapets fan out. The profile of the road, clearances under the arches, paving and baluster dimensions are estimates. The gates and flanking wings follow the outline of Strand 89 on the 1806 plot survey, checked against [the 1841 district sheet](../../../research/sterm/1841-Strand.jpg).

- [Marmorbroen, Lex](https://lex.dk/Marmorbroen) describes the three arches, brick core, sandstone facing and four medallions. [Hovedstadshistorie](https://www.hovedstadshistorie.dk/slotsholmen/marmorbroen/) identifies the Norwegian marble on the footways, the monarchs on the roofs and the two men and two women over the water. The gilded crowns and monograms belong to Christian VI and Sophie Magdalene, the builders of the first Christiansborg.
- [Henschel’s 1857 view](https://commons.wikimedia.org/wiki/File:Christiansborg_Palace_seen_from_the_Marble_Bridge_1857_by_Carl_Anton_Frantz_Joseph_Henschel.jpg) shows the line from bridge to colonnade before the 1884 fire. The iron gate between the pavilions had been removed by 1840. The year of removal varies between accounts. See also [Trap Danmark, Christiansborg](https://trap5.lex.dk/kapitel/slotte-og-palaeer-iii-statsforvaltning-arkitektur-og-historie/).
- [The canal facade](https://commons.wikimedia.org/wiki/File:W_marmorbroen_indgang_ridebanen.jpg), [the bridge from below](https://commons.wikimedia.org/wiki/File:Marmorbroen-03-2007.jpg), [the roof carvings](https://commons.wikimedia.org/wiki/File:20190621_Christiansborg_6802_(48445492036).jpg) and [the riding ground from above](https://commons.wikimedia.org/wiki/File:Christiansborg_Ridebane_fra_T%C3%A5rnet.jpg) show surviving proportions. The model uses eight tall window bays towards the canal and five arches facing the arena on either side. Colours, sash divisions, doors, roof seams and the depth of the arcade are interpretations.
- The [Blender models](../../scripts/art/petzold.py) interpret the decoration by Le Clerc, Petzold and Fortling. The heads, allegories, monograms and other details are newly drawn. They do not reproduce the original sculptures exactly. The dome interiors, stonework and coffering are estimates. Their daylight is calculated from the game geometry with `python scripts/art/irradiance.py --room pavilions --samples 3552`.

## Ridebane and Buegangene

From **Christiansborg Ridebane**, face the colonnade. The high building on your left is the riding school. Across the sand, the court theatre sits above the stables. You can follow the covered arcades on either side from the low wings at the palace end, beneath the tall ranges and around the two bends at the bridge.

The map opens on the centre line of the ring. Compare the view through the two wings with [this engraving of the second Christiansborg, dated 1830–42](https://commons.wikimedia.org/wiki/File:Christiansborg_by_C._F._Hansen.png). The camera stands closer to the bridge so the court and the church dome fit at walking height.

- [Indenforvoldene](https://www.indenforvoldene.dk/christiansborg-ridebane) documents the sequence of buildings and the 1766–67 theatre. [The Royal Danish Collection](https://denkongeligesamling.dk/christiansborg-slot/sale-rum/de-kongelige-stalde/) describes the riding display at the 1740 opening. [The Royal Mews anniversary publication](https://www.kongehuset.dk/media/wchj3c2y/den_kongelige_stald_etat_.pdf) gives the history of the horses and their care.
- The [court theatre’s account](https://hofteatret.dk/sites/default/files/2025-06/Det%20skjulte%20Slotsholmen-Ridebanen.pdf#page=7) recalls how people walked under these arches to cross the island. The game places pairs of walkers in the covered passages and three riders on the sand. The exercise, clothing, horses and their tracks are imagined. The statue of Christian IX, gas lamps and modern event enclosures are absent.
- The [elevations and aerial photograph](https://www.indenforvoldene.dk/christiansborg-ridebane) show the thirteen tall bays with six dormers. The arcade piers, window wall and street wall follow separate curves at the canal end. The vault profiles, the inside transitions between ranges, slate and copper colours, the sand boundary and local surfaces are estimates. The road and footways run on either side of the exercise ground.

The [hoofprint script](../../scripts/art/hoofmarks.mjs) generates a height and wear map. The sand blends this with two scans. Run the lighting calculation from the city directory with `python scripts/art/irradiance.py --room stables --samples 1496` to trace the light along the passage.

## The riding hall and the marble stables

Walk through the middle gate of each of the tall wings. You can cross the riding hall, stand beneath the projecting royal box and see the length of the stable aisle. The upper gallery, theatre and outer horse rooms remain closed.

- [Lauritz de Thurah, Den Danske Vitruvius, volume 1, plates X–XI](https://upload.wikimedia.org/wikipedia/commons/3/35/Den_danske_Vitruvius%2C_indeholder_grundtegninger%2C_opstalter%2C_og_giennemsnitter_af_de_merkv%C3%A6rdigste_bygninger_i_kongeriget_Dannemark%2C_samt_de_kongelige_tydske_provintzer_%28IA_gri_33125011256555%29.pdf#page=137) shows the lower plan and sections in 1746. The model follows the long central passage and pairs of stalls between supports. The partitions, adjoining rooms, ironwork and number of occupied stalls are estimates.
- [The Royal Mews](https://www.kongehuset.dk/media/wchj3c2y/den_kongelige_stald_etat_.pdf#page=6) records a 20 by 60 metre unobstructed riding floor. The suspended roof leaves room for horses below. The [surviving hall](https://commons.wikimedia.org/wiki/File:ChrBrg-Ridehuset-20090104.jpg) and a [1909 view](https://www.indenforvoldene.dk/christiansborg-ridebane) inform the gallery, exercise posts, wall panels and viewing box. The two posts are training equipment. The floor dressing and painted colours are interpretive.
- [The Royal Danish Collection](https://denkongeligesamling.dk/christiansborg-slot/sale-rum/de-kongelige-stalde/) describes the marble mangers. [The vaults and aisle](https://commons.wikimedia.org/wiki/File:De_Kongelige_Stalde_p%C3%A5_Christiansborg.jpg) and [the dividers](https://commons.wikimedia.org/wiki/File:Stalls_in_the_royal_stables.jpg) inform the forms of the polished columns, feed racks and small urns. The game places the horses in earlier open stalls. Modern lighting and services are omitted.

The open gates, attendants, horse lessons and visitor access are staging choices for the walk. There is no evidence for these individual encounters on 10 June. The outside riders have separate tracks. Inside, a fourth rider passes the gallery on long straights and links them with two half circles while a groom works with a horse between the exercise posts.

### On the way to Hofteatret

Look for the cabriolet with its shafts resting on a trestle. The [Carriage Foundation's example from about 1830](https://www.thecarriagefoundation.org.uk/item/cabriolet) informed the raised leather hood, C springs, body above a single axle and little platform for a servant. [Lex](https://lex.dk/vogn) describes the spread of covered passenger carriages in Denmark. Its presence here, the paint colours and the position of each unlit oil lantern in the arcade are interpretations. Copenhagen's [first gas street lamp](https://www.indenforvoldene.dk/velkommen/tidstavle) came in 1857.

Run `blender -b --factory-startup -t 4 --python-exit-code 1 -P scripts/art/stald79.py` from `city` to recreate the [hood and horse rug](../../scripts/art/stald79.py). Blender settles the leather between the bows and the heavy rug over the saddle stand. The game reads the two cloth shapes in millimetres and adds piping, edge wear and a small movement at the hem.

## Sand under the horses

The [Blender study](../../scripts/art/schooling.py) presses 184 shoes of different depths into a 4.8 metre square of sand. The edges rise where the hoof displaces loose earth. Cycles projects the height and pressure of 1,638,400 subdivided faces onto a single tile. Its red and green channels hold the surface slope. Blue carries local shade. Each riding surface mixes that relief with its own pattern of wear, so the prints keep the same scale in the ring, the covered school and the veterinary yard. The marks suggest recent activity and stay in place as the horses move.

To reproduce the tile with Blender, Cycles and ImageMagick, run these commands from `city`.

```sh
bake=$(mktemp -d)
blender --background --factory-startup --threads 4 --python-exit-code 1 --python scripts/art/schooling.py -- "$bake"
cp "$bake/hovspor.webp" assets/details/hovspor.webp
```
