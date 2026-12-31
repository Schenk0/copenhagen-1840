# Hearing Copenhagen

Press **F** to hear the city. Try **G** on the market walk, then **Shift** to run. At **Amagerport · Ridehest** press **E** and **G** to hear the hoofbeats change as you reach the wooden bridge. At **Frederiksholm · Færgebaad** take an oar with **E** and steer with **WASD**. Finish in **Vor Frue · Kirkeskibet**. Walk a few steps, then stop under the vault.

The recordings come from present-day field recordists and sound designers. Their locations, the speakers and the performances stand in for the city of 1840. Some sounds are Foley. For example, loose stones stand in for charcoal and leather boots for a taut stitch. The banks use recorded sound throughout. The game places the sources, synchronises them with movement and models the space between the source and listener.

| Source and recording credits | What to listen for |
| --- | --- |
| [Boots and clothing](shoes/README.md) | Walking and running on stone, boards, grass and beaten paths. The verge and road use the same local wear map as the ground underfoot. |
| [Horses and harness](tack/README.md) | Eight single footfalls, twelve diagonal trot pairs and eight gallop strides on each surface. Separate cues for leather, loose metal, breathing and settling. The mounted edits include Work With Sounds under CC BY 4.0. |
| [Oars and boats](oars/README.md) | Each blade catches, drags and clears the surface separately. The rowlocks, hull and drips respond to the strength of the stroke. |
| [Outdoor stereo recordings](air/README.md) | Danish voices, trees, wind and water. The quieter lake banks are sheltered from the sound of the harbour. |
| [Rooms and passages](rooms/README.md) | Measured echoes in comparable real spaces. Reflections also return from the nearest street walls at a delay based on distance. |
| [Market voices and trades](life/README.md) | Vendors and individual exchanges in the square, along the lane and on Gammel Strand. |

Each source list includes the original recording, author, licence information or a link to it, and the file used to rebuild the sound. The four older TinyWorlds WAVs are kept for comparisons against earlier builds. They come from [Different steps on wood, stone, leaves, gravel and mud](https://opengameart.org/content/different-steps-on-wood-stone-leaves-gravel-and-mud), recorded by TinyWorlds and released under [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The current game does not load them.

## The city

[The field recording register](../../scripts/art/foley.json) lists the creators, original Freesound pages, download URLs and file hashes for the CC0 recordings in the mono bank. The layers draw on blaukreuz’s market, bruno.auzet’s passing cart, craigsmith’s ship timbers, Johnmode’s hens, Raphael.Malfliet’s pigeons and Filipe Chagas’s dock.

The man who greets the player on Ulfeldts Plads says “Goddag”, from [Danish words and phrases.wav](https://freesound.org/people/itinerantmonk108/sounds/553900/) by itinerantmonk108. The [stalls and shops](life/README.md) mix other short exchanges with sounds of trade. The voices are modern. The encounters are imagined.

[foley.py](../../scripts/art/foley.py) cuts and blends the field recordings, including the clock, rammer, mallet, buckle and sail. Run `python scripts/art/foley.py /path/to/cache` from the city directory with NumPy, SciPy and FFmpeg. Use an external cache for the source recordings.

The ewes use zachrau’s sheep recordings. A shorter call from emilyws is pitched up for the lambs. Two different cattle calls come from JarredGibb. These play from the locations of individual animals while their heads are up.

The game places sounds at the listener’s height, screens them behind masonry, and varies the reflections with the street width and room shape. The gestures of the smith and paver, rowing strokes and mill rotations supply timing. Distant wagons, the bell, household work and yard activity suggest sounds from out of view. The placement and timing are artistic interpretations.

In the street performances, individual claps by parkersenk follow visible hand movements. Two gasps by jayfrosting, laughter by snakebarney and a second laugh from Freesound 324894 accompany the balancing act and puppets. The public domain source pages and exact files are in the register. The board and catches use separate wood and leather impacts. A recorded blade supplies the grindstone. A slower pigeon downstroke follows the wings of the larger birds.

At [**Travaille-Challoupen**](../../src/dokplads/REFERENCE.md), the caulker drives the seams in a short sequence with a pause to move the iron. The mallet contacts trigger two cuts from [Hammering Wood by CapsLok](https://freesound.org/people/CapsLok/sounds/204946/) (CC0). On the passage from **Ved Trangraven** to **Fra Christiansholm**, the crew uses the [rowing recordings](oars/README.md). The blade entries and releases follow the men’s stroke. The wash is quieter aboard so you can follow the oars.

At **I Smedjen**, the hammer takes its timing from the smith’s hand. Each strike combines [Blacksmith by LarsErikErtzgaardRingen](https://freesound.org/people/LarsErikErtzgaardRingen/sounds/609757/), [Hammering on Anvil by SamsterBirdies](https://freesound.org/people/SamsterBirdies/sounds/363169/) and the lower part of [a strike on 3 mm steel by ldezem](https://freesound.org/people/ldezem/sounds/386113/). Listen to the air and fire between blows. At **Hjulbeslaget**, the sound of steam starts as the red-hot iron enters the water.

When pigeons rise together, the sound follows the flock. It alternates between [Pigeons flying](https://freesound.org/people/mcmikai/sounds/532180/) by mcmikai and [pigeons flying wings noise.wav](https://freesound.org/people/5ro4/sounds/701283/) by 5ro4.

The road horses use two breaths from [Four Horse Snorts](https://freesound.org/people/craigsmith/sounds/437111/) by craigsmith. Each plays at the muzzle when the horse dips its head.

The bakehouse uses [Dying Fire](https://freesound.org/people/AugustSandberg/sounds/508845/) by AugustSandberg and four strokes from [Punching Dough](https://freesound.org/people/qubodup/sounds/172489/) by qubodup. The clerks handle paper from [Turning a page in a book](https://freesound.org/people/pierreluclandry/sounds/840192/) by pierreluclandry and [Book, open, close, flipping pages](https://freesound.org/people/Vrymaa/sounds/734547/) by Vrymaa. All four sources are CC0.

At the writing desks, eight marks from [Ink Quill Writing on Parchment](https://freesound.org/people/brktkrgll/sounds/856167/) by brktkrgll follow the nib. The binding press combines [Wood under stress 2](https://freesound.org/people/Sadiquecat/sounds/724072/) by Sadiquecat and [floor boards creaking slowly](https://freesound.org/people/Funky_Audio/sounds/698824/) by Funky_Audio. The woman on Løvstræde brushes the stones with six different pulls from [Broom Sweeping](https://freesound.org/people/Sheyvan/sounds/831439/) by Sheyvan. All four recordings are CC0.

When the guest at P. R. Koch’s puts down his tankard, the knock alternates between three takes from [Mug On Table](https://freesound.org/people/haus.the.child/sounds/839346/) by haus.the.child (CC0).

On Gammel Strand and at the butcher’s stall on Nytorv, the scale weight and its settling chain combine [WilliamJMeyer’s ring](https://freesound.org/people/WilliamJMeyer/sounds/432428/) and [\_Stregone\_’s necklace](https://freesound.org/people/_Stregone_/sounds/431156/). The dip nets use [pond splashes by kylecutsfilms](https://freesound.org/people/kylecutsfilms/sounds/443380/) and [droplets by jmdh](https://freesound.org/people/jmdh/sounds/388317/). The same droplets sound as the wet linen leaves the water in Nyboder. The moored boats use [Mooring Rope by Rmutt](https://freesound.org/people/Rmutt/sounds/145721/) and [Boat Creaking by DataJuggler](https://freesound.org/people/DataJuggler/sounds/750124/). All six recordings are CC0.

The shoemaker taps the folded edge of the leather over the last. Each blow combines [wood strikes by CapsLok](https://freesound.org/people/CapsLok/sounds/204946/) with the higher ring of [a nail struck by GH0STY_XD](https://freesound.org/people/GH0STY_XD/sounds/594347/). The leather flexing in his hands comes from [boots recorded by EricsSoundschmiede](https://freesound.org/people/EricsSoundschmiede/sounds/454624/). All three recordings are CC0.

The picture dealer sets the lower rail down on a plank. The three knocks are cut from [wooden puzzle pieces by cmorris035](https://freesound.org/people/cmorris035/sounds/254343/) (CC0).

In the soap cellar the scoop combines [AlaskaRobotics’ oobleck](https://freesound.org/people/AlaskaRobotics/sounds/221089/) and [septalium1’s squelches](https://freesound.org/people/septalium1/sounds/583831/). The rim tap mixes [chonkdonk’s wooden spoon on a muted pot](https://freesound.org/people/chonkdonk/sounds/618292/) with [OwlStorm’s ceramic tink](https://freesound.org/people/OwlStorm/sounds/209014/). All four are CC0. The lift, deposit and tap each draw from three short cuts in time with the seller’s hand.
