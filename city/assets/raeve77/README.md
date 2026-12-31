# Nyboder on 10 June 1840

## The naval hospital

[M. Winge, *Søetatens syge- og kvæsthuse*, pp. 64–65, figs. 30–31](https://www.marinehist.dk/MHS-udgivelser/MHS13.pdf#page=31) reproduces the elevation and floor plans of Boye Magens’s hospital, opened in 1806. The long two-storey block measured 98 by 20 Danish alen, with 13½ to the eaves. The model uses 0.6277 m per alen. The illustration guides the roof hips, six dormers, central pediment, three entries, flanking pavilions and high wall. Winge describes the relief as the transport of a sick person in an open boat. The carving in this reconstruction is an original interpretation of that subject.

[Sterm’s 1841 plate](https://digitalesamlinger.kb.dk/maps/kortsa/2012/jul/kortatlas/object70702/da/) supplies the site boundaries. [Berggreen’s plan 103](https://digitalesamlinger.kb.dk/maps/kortsa/2012/jul/kortatlas/object59747/da/) and the [National Museum’s tracing of the 1887 survey, fig. 66](https://nmdanmarkskirkerprod.blob.core.windows.net/files/KobenhavnBy6_069-082.pdf#page=12) place the long block against Balsamgade, with the yard towards the street later called Fredericiagade. [The hospital history](https://slaegtsbibliotek.dk/2024/940094.pdf#page=157) gives the entrance on Kokkegade. The 1841 street plate here labels that side Nellikegade. The later survey helps locate the pavilions but cannot establish every outbuilding present in 1840.

[Annette Vasström, *Holmens By*, pp. 76–77](https://www.marinehist.dk/orlogsbib/v/Vass-Hlmby.pdf#page=76) describes the porter checking visitors at the gate. [Lind, pp. 61–62](https://slaegtsbibliotek.dk/927540.pdf#page=68) describes patients cutting firewood before discharge. The scene imagines the encounter with visitors, a cart arriving on Adelgade and a working yard with a chopping block, fuel and kitchen beds. The visit ends at the steps to the wards. Colours, decoration, rear elevations and the proportions of the ancillary buildings are estimates.

## The school

[H. D. Lind, *Nyboder og dets Beboere*, pp. 72–73](https://slaegtsbibliotek.dk/927540.pdf#page=79) describes the school opened in Gaasegade in 1816 for 240 boys enrolled for naval service. [The history of Copenhagen’s schools, p. 96](https://user-9y8ca5x.cld.bz/KjobenhavnsOffentligeSkolevaesensHistorie-1881/96/) records teachers at the school in 1820. [A later account](https://dengang.dk/nyboder-dengang/) describes wool jackets, linen trousers, felt hats and three classes on each side of the street. The schoolmaster, pupils, lesson outdoors, their gestures, exact uniform colours and the details of the doorways are interpretations. The scene makes no claim about the timetable for this morning.

## Street life

[H. G. F. Holm’s watercolour near Elsdyrgade, c. 1840, reproduced on p. 6](https://nina-og-svends-aner.dk/wp-content/uploads/2016/04/Min-elskede-farmor-Emilie-bog.pdf#page=6) informed the long rooflines and the open middle of the street. [Lind, pp. 48–49](https://slaegtsbibliotek.dk/927540.pdf#page=55) records laundry drying in Nyboder’s streets, domestic fowl and children at play. [A Copenhagen complaint in *Politivennen*, 15 July 1820](https://nypolitivennen.blogspot.com/2015/09/uorden-i-dyrkib.html) mentions poles for hanging laundry at Dyrkøb. We use that practice by analogy. The line positions, garments, tub and washing motion are invented for the scene. The [earlier reconstruction notes](../../src/nyboder/REFERENCE.md) explain the street registration, limewash and cottage plans.

## Rebuilding the geometry

From the city directory, run the following command with Blender 5.2.5.

```sh
blender -b --factory-startup -t 2 --python-exit-code 1 -P scripts/art/raeve77.py
```

The script simulates the pinned linen and sculpts the relief. It exports both as millimetre geometry in this directory. The runtime fits the cloth to each line and animates the loose hems. No reference images are bundled.
