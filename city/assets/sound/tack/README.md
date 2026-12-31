# Horses and tack

## Riding at speed

The [60 mounted cues](../../../src/soundscape/riding.ts) in `riding.mp3` are released under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). They include [Clatter of horseshoes on the pavement](https://commons.wikimedia.org/wiki/File:WWS_Clatterofhorseshoesonthepavement.ogg) by Work With Sounds / Museum of Municipal Engineering (25 June 2015). We cut the recording into short groups, equalised it, mixed it with the following CC0 recordings and re-encoded the results as mono MP3 at 32 kHz and 128 kb/s.

* Craig Smith’s [gallop on stone](https://freesound.org/people/craigsmith/sounds/479699/) and [horse gallops](https://freesound.org/people/craigsmith/sounds/437098/) from the USC sound effects collection, plus his pavement, gravel, floor and bridge recordings listed below.
* Nicole Lacroix’s [horses on rue Christine](https://bigsoundbank.com/footsteps-of-horses-rue-christine-s0979.html) in Paris.
* Joseph Sardin’s recordings of Thorgal [galloping](https://bigsoundbank.com/horse-gallop-tall-grass-s1850.html) and [passing](https://bigsoundbank.com/horse-gallop-passage-tall-grass-s1851.html) in tall grass.

Each of the three surfaces has twelve diagonal pairs for the trot and eight four-beat groups for the gallop. At a trot, the hind leg triggers the pair. At a gallop the left hind starts a whole stride. Keeping the original timing within the recordings leaves the scrape after touchdown and the gap in the air. The [edit](../../../scripts/art/riding.py) places a different weight and resonance under the shoes on planks, earth and stone. The game shuffles each group independently, avoiding consecutive repeats.

## Walking, teams and tack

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

## Rebuild

From `city`, run `python scripts/art/tack.py /path/to/cache` with NumPy, SciPy and FFmpeg. The [source register](../../../scripts/art/tack.json) identifies each file by creator, URL and SHA-256. The [edit script](../../../scripts/art/tack.py) writes both MP3s and their cue sheets. The game uses the packaged files.
