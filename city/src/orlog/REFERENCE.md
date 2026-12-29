# Naval islands, 10 June 1840

## Layout

- [S. Sterm’s 1841 plate, *Kaart over Ny Holm*](https://digitalesamlinger.kb.dk/maps/kortsa/2012/jul/kortatlas/object70200/da/) shows the five islands, the bridge chain, both masting cranes, paired rigging stores, gunboat sheds, timber ranges, building slips and workshops. The [local plate](../../../research/sterm/1841-Ny-Holm.jpg) supplies the main axes and approximate dimensions. The reconstructed frontages meet the game’s existing shorelines and bridges. The plan was printed a year after the walk.
- [By & Havn on Arsenaløen](https://byoghavn.dk/udstilling/historiske_steder/arsenaloeen/) and [Indenforvoldene on the Arsenal](https://www.indenforvoldene.dk/danneskiold-samsoees-alle-1) document the gateway and the two wings of nineteen bays. The dormers had recently been taken down.
- [By & Havn on Frederiksholm](https://byoghavn.dk/udstilling/historiske_steder/frederiksholm/), [Takkelloftvej](https://www.hovedstadshistorie.dk/holmen/takkelloftvej/), [Kanonbådsskur 3](https://realdania.dk/projekter/kanonbaadskur) and [Holck on the dockyard](https://www.marinehist.dk/orlogsbib/HolckRids.pdf#page=7) inform the sheds and older rigging lofts. The new dry dock, later infill and later storeys are absent. The mast stores have dry walkways in place of some of the channels on the plate.

## Crane and ship

- The [Danish Defence description](https://www.forsvaret.dk/da/service/nyholm/mastekranen/) and [heritage survey, pp. 2–5](https://www.kulturarv.dk/fbb/downloaddokument.htm?dokument=124581382#page=2) give the 36 m silhouette, decreasing window heights, masonry shell, timber support, copper roof, roof deck and rope lashings. The survey’s photographs show later repairs. The stair, simplified framing and deck height are fitted to this model. The smaller tower on Christiansholm is an interpretation informed by [the city museum](https://cphmuseum.kk.dk/om-museet/historier-fra-koebenhavn/bygninger-forsvinder/det-boer-bevares-paa-papiroeen) and Holck.
- [Christian VIII](https://navalhistory.dk/Danish/Skibene/C/ChristianVIII%281841%29.htm) had been launched at Nyholm on 22 May 1840. [Marinehistorisk Tidsskrift](https://www.marinehist.dk/MHT/1983-2-MHT.pdf#page=14) gives a length of 56.9 m and beam of 14.7 m. The hull lines, paint, gangway, guns, incomplete rig and berth are illustrative. No evidence places her specifically under the crane on this morning.
- [Eckersberg’s view of the wharf](https://artsandculture.google.com/asset/view-of-the-wharf-at-nyholm-with-the-crane-and-some-warships-0095/JQGpC0rDIZxL1A) and [a view of the frigate Thetis on the stocks](https://samlinger.natmus.dk/thm/asset/3179) provide visual context for the working harbour.

Access across the military grounds, on the ship and on the crane is a concession to exploration. The three hulls on the ways illustrate different stages of building. Anchored vessels, workers, traffic, open bays, field planting, cargo and the placement of guns and stores are staged.

## Aboard Christian VIII

[Eckersberg’s drawing of this ship](https://commons.wikimedia.org/wiki/File:Christoffer_Wilhelm_Eckersberg_-_Linieskibet_Christian_VIII.jpg) shows a curved gallery of stern lights, the name *Christian den Ottende*, two lower ports, pale closed lids along the lower battery and the channels carrying the shrouds. [Eckardt’s view of her last departure](https://commons.wikimedia.org/wiki/File:Christian_Eckardt_-_Linieskibet_Christian_VIIIs_sidste_Afgang_fra_Kj%C3%B8benhavns_Red.png) also shows the colour bands. Both depict the ship later in service. The carved [figurehead](https://samlinger.natmus.dk/thm/asset/33587) survives. Its [catalogue entry at Gottorf](https://www.museen-sh.de/museen/DE-MUS-121117/lido/dc00006870?ceid=9&tx_joportal_listeneinstieg%5Bbrowse%5D=1&tx_joportal_listeneinstieg%5BjoDel%5D=1&tx_joportal_listeneinstieg%5Bjopaginatepage%5D=1) dates it to 1841. The model leaves its seat open as the installation date is uncertain.

The wheel, capstan, binnacle, fittings, ornaments and partial upper battery are conjectural. Contemporary British models of [an 1810 brig](https://www.rmg.co.uk/collections/objects/rmgc-object-66309) and [Actaeon](https://www.rmg.co.uk/collections/objects/rmgc-object-66696) provide comparisons for deck equipment. The covered openings and level deck retain the walking layout. The plank ends, temporary brow, open ports and incomplete lower rig depict an imagined day of fitting out.

The four original Blender models share the existing workshop material. To reproduce them from `city` with Blender 5.2.5 and gltfpack 1.3, run

```sh
blender -b --factory-startup --threads 2 --python-exit-code 1 -P scripts/art/christian68.py -- /tmp/udrustning.glb
gltfpack -i /tmp/udrustning.glb -o assets/christian68/udrustning.glb -kn -kv -vpf -vtf -vn 12 -cc
```

## Flaadens Leie

Eckersberg’s [1826 view of Nyholm](https://commons.wikimedia.org/wiki/File:Christoffer_Wilhelm_Eckersberg_-_View_of_the_wharf_at_Nyholm_with_the_crane_and_some_warships_-_Google_Art_Project.jpg) shows ships with bare lower masts. His [1834 portrait of *Dronning Marie*](https://commons.wikimedia.org/wiki/File:CW_Eckersberg,_Et_dansk_orlogsskib_Dronning_Marie_p%C3%A5_84_kanoner_under_sejl_i_Sundet,_1834,_KMS255,_Statens_Museum_for_Kunst.jpg) informs the two bands of gunports on the larger vessels. [Danish frigates fitting out in spring 1849, painted in 1850](https://commons.wikimedia.org/wiki/File:Christoffer_Wilhelm_Eckersberg_-_Danske_Fregatter_under_Equipering_i_Foraaret_1849_-_1850.png) shows a single pale battery stripe, light lower masts, dark shrouds, anchors carried at the bow and forked ensigns. The stern glazing and furled canvas also draw on [his 1828 study of the Russian *Assow* at Helsingør](https://commons.wikimedia.org/wiki/File:Det_russiske_linieskib_%22Assow%22_og_en_fregat_til_ankers_p%C3%A5_Helsing%C3%B8r_red.jpg).

The five vessels share a scaled version of the game's *Christian VIII* hull form. Their identities, fittings, carved ornaments, moorings and stages of readiness are interpretations. The paintings informed the models without supplying any game textures.
