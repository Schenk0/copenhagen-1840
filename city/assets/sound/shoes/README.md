# Walking in Copenhagen

The 58 cues in [shoes.mp3](shoes.mp3) use eight field and studio recordings released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The edited cues are also CC0. The shoes, paths and coat were recorded in modern times. The choice of materials and the sound of a shod foot rolling onto a cobble are interpretations of the 1840 streets.

| Cues | Recording |
| --- | --- |
| 12 steps on stone | [Nox_Sound walking on rock](https://freesound.org/people/Nox_Sound/sounds/558472/), paired with [shoes on a stone patio by kyles](https://freesound.org/people/kyles/sounds/637555/) or [dress shoes on a hard floor by jeroberts92](https://freesound.org/people/jeroberts92/sounds/560478/) |
| 10 running steps | [Nox_Sound running on rock](https://freesound.org/people/Nox_Sound/sounds/558471/) and faster takes of the dress shoes |
| 8 wooden floor and deck steps | [Nox_Sound walking on wood](https://freesound.org/people/Nox_Sound/sounds/543685/), using boots and town shoes |
| 8 steps on gritty paths | [Nox_Sound on gravel](https://freesound.org/people/Nox_Sound/sounds/530589/) |
| 12 steps on grass | [Nox_Sound on grass](https://freesound.org/people/Nox_Sound/sounds/556042/) |
| 8 coat movements | [Nox_Sound moving a jacket](https://freesound.org/people/Nox_Sound/sounds/555307/) |

The [source list](../../../scripts/art/shoes.json) identifies the high-quality Freesound previews and SHA-256 hashes. The [editing script](../../../scripts/art/shoes.py) trims the impact lead-ins, balances levels, filters the takes and leaves 96 ms between cues. The MP3 is mono at 32 kHz and 112 kb/s.

To rebuild the MP3 and [cue times](../../../src/soundscape/shoes.ts) from the city directory, run `python scripts/art/shoes.py /path/to/cache` with Python 3.10 or later, NumPy, SciPy and FFmpeg. Use an external cache for the source files.
