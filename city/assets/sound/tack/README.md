# Horses and tack

The [48 cues](../../../src/soundscape/tack.ts) use 13 recordings released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The edited bank is also offered under CC0. The sounds are interpretations for Copenhagen in 1840. They combine historical film effects with present-day recordings.

| Cue | Source recordings on Freesound |
| --- | --- |
| Stone | craigsmith, [slow pace on stone](https://freesound.org/people/craigsmith/sounds/479701/) and [pavement](https://freesound.org/people/craigsmith/sounds/437103/) |
| Earth | craigsmith, [slow trot on grass](https://freesound.org/people/craigsmith/sounds/479739/) and [gravel](https://freesound.org/people/craigsmith/sounds/479693/) |
| Timber | craigsmith, [wooden floor](https://freesound.org/people/craigsmith/sounds/437102/) and [wooden bridge](https://freesound.org/people/craigsmith/sounds/479700/) |
| Harness and saddle | craigsmith, [bridle and leather](https://freesound.org/people/craigsmith/sounds/481830/), Joao_Janz, [belt stretching](https://freesound.org/people/Joao_Janz/sounds/493154/), and EricsSoundschmiede, [leather bending](https://freesound.org/people/EricsSoundschmiede/sounds/454624/) |
| Breath and snorts | Garuda1982, [close horse recording](https://freesound.org/people/Garuda1982/sounds/531429/), craigsmith, [horse breathing](https://freesound.org/people/craigsmith/sounds/479792/), and bruno.auzet, [snorting while walking](https://freesound.org/people/bruno.auzet/sounds/538697/) |
| Whinnies | simonlabelle, [delicate horse](https://freesound.org/people/simonlabelle/sounds/416873/) |

Each surface has eight separate impacts. In an impact, the two recordings meet on one landing. Play one cut on contact and let the animation determine pace. Varying pitch slightly preserves the difference between the hollow timber deck, a hard stone and the quieter crunch of a track.

The mono MP3 uses 32 kHz and 112 kb/s. In the decoded bank, all 24 hoof impacts reach a level 22 dB below their strongest millisecond within 12 ms of the cut. Harness and leather movements take about 10 to 60 ms to rise. The animal calls have natural lead-ins.

The groups average between −22.2 and −21.1 dBFS RMS. Suggested starting gains for a mounted rider are 0.4 for impacts, 0.04 for harness, 0.06 for saddle and 0.15 to 0.25 for breathing and calls.

To rebuild from `city`, run `python scripts/art/tack.py /path/to/cache` with NumPy, SciPy and FFmpeg. The [source register](../../../scripts/art/tack.json) identifies the high-quality previews by creator, URL and SHA-256. The [edit script](../../../scripts/art/tack.py) specifies offsets, band limits, mixes and fades. The game uses only the packaged MP3.
