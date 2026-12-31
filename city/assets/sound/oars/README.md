# Hired boat

The 34 cues in `oars.mp3` are edits of nine Freesound recordings. Each source page lists [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

| Recordist or contributor | Source | Use |
| --- | --- | --- |
| EpicWizard | Water Paddle, Okanagan, BC [005](https://freesound.org/people/EpicWizard/sounds/316588/), [007](https://freesound.org/people/EpicWizard/sounds/316594/), [010](https://freesound.org/people/EpicWizard/sounds/316593/), [011](https://freesound.org/people/EpicWizard/sounds/316592/), [012](https://freesound.org/people/EpicWizard/sounds/316591/) | Blade entry and recovery |
| fran_marenco | [Paddling 3](https://freesound.org/people/fran_marenco/sounds/796427/) | Blade entry and recovery |
| ilmari_freesound | [Rowing boat, Lake Saimaa](https://freesound.org/people/ilmari_freesound/sounds/585313/) | Drips, thole pins and hull |
| craigsmith | [G54-27-Oars Rowing](https://freesound.org/people/craigsmith/sounds/438846/) | Short oar knocks and creaks |
| Filipe Chagas | [Dock, Wood, Creak, Water, Laping](https://freesound.org/people/Filipe%20Chagas/sounds/91912/) | Timber creaks under load |

From `city`, run `python scripts/art/oars.py /path/to/recording-cache` with NumPy, SciPy and FFmpeg installed. The [manifest](../../../scripts/art/oars.json) records the source pages, high quality MP3 preview URLs and SHA-256 hashes. The script downloads missing files, checks each hash, then trims, filters, fades and levels the excerpts. It regenerates this mono MP3 and the cue times in `src/soundscape/oars.ts`. Each blade gets its own position in the stereo mix.
