The four footfalls are from [Different steps on wood, stone, leaves, gravel and mud](https://opengameart.org/content/different-steps-on-wood-stone-leaves-gravel-and-mud), recorded by TinyWorlds and released under [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The original OGG samples have been converted to mono 32 kHz PCM for offline playback. Playback pitch, perspective and short early reflections are simulated.

## The city

[The field recording register](../../scripts/art/foley.json) lists the creators, original Freesound pages, download URLs and file hashes for the CC0 recordings in the mono bank. The new layers draw on blaukreuz’s market, bruno.auzet’s passing cart, craigsmith’s ship timbers, Johnmode’s hens, Raphael.Malfliet’s pigeons and Filipe Chagas’s dock. The voices are indistinct mixtures of modern field recordings. No intelligible historical dialogue is intended.

[foley.py](../../scripts/art/foley.py) cuts the loops and renders the individual clock toll, rammer, mallet, buckle and sail effects. Run `python scripts/art/foley.py /path/to/cache` from the city directory with NumPy, SciPy and FFmpeg. Use an external cache for the source recordings.

The ewes use zachrau’s sheep recordings. A shorter call from emilyws is pitched up for the lambs. Two different cattle calls come from JarredGibb. These play from the locations of individual animals while their heads are up.

The game places sounds at the listener’s height, screens them behind masonry, and varies the reflections with the street width and room shape. The gestures of the smith and paver, rowing strokes and mill rotations supply timing. Distant wagons, the bell, household work and yard activity suggest sounds from out of view. The placement and timing are artistic interpretations.

In the street performances, individual claps by parkersenk follow visible hand movements. Two gasps by jayfrosting, laughter by snakebarney and a second laugh from Freesound 324894 accompany the balancing act and puppets. The public domain source pages and exact files are in the register. The wooden board, ball catches, knife against the grindstone and the beats of the pigeons’ wings are synthesized for the scene.
