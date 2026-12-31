# Reflections in rooms and passages

The same shoe or hoof takes on the character of the space around it. Each recording supplies reflections only. The game plays the original impact separately. These are modern acoustic stand-ins for the spaces in the walk. No Danish building has been acoustically surveyed for this project.

| Space | Recorded response | Decay at 500 Hz |
| --- | --- | --- |
| Shop | [Chamber by Nox_Sound](https://freesound.org/people/Nox_Sound/sounds/585740/), recorded in stereo with a Zoom H5 | 0.44 s |
| Arch | [Centre microphone](https://freesound.org/people/Sadiquecat/sounds/860761/) and [wall microphone](https://freesound.org/people/Sadiquecat/sounds/860764/) by Sadiquecat, recorded under a bridge in Albi, France | 1.38 s |
| Church | [Cathedral by Nox_Sound](https://freesound.org/people/Nox_Sound/sounds/648945/), recorded in stereo with a Sony PCM-D100 | 3.55 s |

All four recordings and the edited responses in this folder are available under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The [register](../../../scripts/art/acoustics.json) gives the source pages, high-quality preview URLs and SHA-256 hashes.

The two bridge takes exchange the positions of the balloon and microphone. They form a stereo pair with a little of each channel folded into the other for balance. All three responses retain the time between the impact and the first strong reflection. A short fade removes the initiating hit, a broad equaliser cut reduces its midrange colour, and a final fade keeps room noise out of the tail.

The decay figures estimate the time for the energy to fall by 60 dB from the slope between −5 and −25 dB in the edited 500 Hz octave band (T20). This extrapolation can exceed the length of the clip.

## Rebuild

From the city directory, run `python scripts/art/acoustics.py /path/to/cache` with FFmpeg, NumPy and SciPy installed. Use a cache outside the repository. The script writes [24 kHz stereo PCM](rooms.wav) and the [start and duration of each response](rooms.json) in seconds. Slice the decoded audio at its actual sample rate before assigning each response to a Web Audio convolver.
