# Four outdoor soundscapes

[air.mp3](air.mp3) holds 144 seconds of stereo field recordings in four continuous loops. All seven sources were released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The edits are also offered under CC0 1.0.

These present-day recordings suggest a June morning in 1840. The voices come from an outdoor café in Copenhagen. Two overlapping excerpts soften individual conversations behind the stalls. Short Danish phrases and laughter are still audible. No conversation is intended as a historical quotation.

| Loop | Recordings | Treatment |
| --- | --- | --- |
| Market | [Copenhagen café by priesjensen](https://freesound.org/people/priesjensen/sounds/482990/) | Two points in time from a Zoom H6 stereo pair, with the farther group softer and darker. |
| Harbour | [Hudson River ripples by ceich93](https://freesound.org/people/ceich93/sounds/318064/) and [water under a dock by TRP](https://freesound.org/people/TRP/sounds/574869/) | Close splashes over the deeper sound of water moving beneath the planks. The cut skips a series of loud knocks. |
| Garden | [New Forest woodland by chris_dagorne](https://freesound.org/people/chris_dagorne/sounds/425315/) and [birds behind a church in Provence by Raphael.Malfliet](https://freesound.org/people/Raphael.Malfliet/sounds/690575/) | Songbirds among willows with a quieter layer of coos and calls on the other side of the garden. |
| Wind | [Spring oak canopy by willstepp](https://freesound.org/people/willstepp/sounds/188288/) and [gusts in Bordeaux by joseph.larralde](https://freesound.org/people/joseph.larralde/sounds/352721/) | Rustling leaves above the low frequencies of moving air. |

## Rebuild

Run `python scripts/art/air.py /path/to/cache` from the city directory with NumPy, SciPy and FFmpeg with libmp3lame. Keep the source files in the cache outside the repository. The script checks the hashes of all four [new recordings](../../../scripts/art/air.json) and three [shared recordings](../../../scripts/art/foley.json), then writes the MP3 and its [playback times](../../../src/soundscape/air.ts) together.

Each loop has an equal-power crossfade inside the recording. The end continues into the start with 180 ms of matching material on each side to protect the join from codec padding. At 32 kHz and 112 kb/s the stereo bank takes about 2 MB. Decoded at 48 kHz, the four loops measure between −23.5 and −23.1 LUFS before the game adjusts their levels and position.
