"""Short recorded diagonal pairs at a trot and complete strides at a gallop."""
import numpy as np


def rides(cut, sound, rms, rate):
    # Times in seconds at the strongest part of each landing. Keep the two
    # shoes in the Museum recording together, including the scrape at lift.
    shoes = [2.542, 2.833, 3.106, 3.370, 3.673, 3.961,
             11.777, 12.374, 21.200, 21.500, 21.773, 22.346]
    iron = [36.937, 37.270, 37.825, 39.277, 40.180, 41.347, 41.929]
    plank = [12.598, 12.838, 13.150, 13.408, 13.744, 13.993,
             14.608, 14.977, 15.202, 15.523, 15.790, 16.108]
    deck = [3.066, 3.309, 3.474, 3.618, 3.888, 4.041,
            4.254, 4.470, 6.591, 6.813, 7.020, 7.254]
    gravel = [6.953, 7.540, 8.317, 8.990, 11.003, 13.027, 18.483, 19.813]
    # The low body is Thorgal on grass, recorded moving past and at pace.
    weight = [('1851', t) for t in (5.139, 5.268, 5.757, 5.907, 6.363, 6.501)]
    weight += [('1850', t) for t in (8.134, 9.484, 10.123, 10.753, 11.917, 12.076,
                                     13.396, 14.071, 14.704)]

    def layer(take, peak, width, lo, hi, pad=.018):
        x = cut(take, peak-pad, width, lo, hi)
        return 6*np.tanh(x/(6*rms(x)))

    # Glassy pavement transients sit over the resonance of a timber deck
    # or the muted weight of a horse in turf. Keep the iron attack on all.
    grass = [7.378, 8.074, 8.734, 9.352, 9.583, 10.018,
             10.264, 10.753, 11.341, 11.962, 12.604, 13.273]
    bank = [11.314, 11.737, 12.088, 12.613, 12.922, 13.3, 13.747, 14.131, 14.527, 14.944]
    grit = [17.097, 15.860, 19.017, 17.417, 20.227, 19.927, 16.783, 21.163]
    for i, t in enumerate(shoes):
        # The paired shoe scuffs the stone just behind the main attack.
        pair = layer('wws', t, .227, 415, 10200, .017)
        scuff = layer(437103, grit[i % len(grit)], .227, 955, 7510, .039 + .005*(i % 3))
        ring = layer('0979', iron[i % len(iron)], .227, 520, 8000, .025)
        oak = layer(437102, plank[i], .227, 93, 3100, .021)
        ground = layer(479693, gravel[i % len(gravel)], .227, 272, 5700, .024)
        body = layer(*weight[i], .227, 53, 296, .029)
        sound('trotStone', (.65+.13*(i % 4))*pair + .44*ring + .62*scuff + .91*body, .003, .079)
        bass = layer(479700, deck[i], .227, 74, 595, .026)
        turf = layer('1850', grass[i], .227, 119, 2650, .018)
        sound('trotBridge', .71*pair + .37*scuff + .44*oak + .57*bass + .52*body, .003, .077)
        sound('trotEarth', .36*pair + .42*ground + .58*turf + .97*body, .004, .083)

    # Real four-beat groups from a single horse on stone.
    # Each edit starts with the first hind hoof. Keep the inner beats.
    runs = [1.151, 1.562, 1.991, 2.432, 2.915, 3.383, 3.821, 4.277]
    for i, t in enumerate(runs):
        group = layer(479699, t, .395, 106, 8500, .014)
        body = np.zeros_like(group)
        wood = np.zeros_like(group)
        dirt = np.zeros_like(group)
        shoe = np.zeros_like(group)
        for j, (time, gain) in enumerate([(0, .83), (.078, .38), (.15, .55), (.23, 1)]):
            a = round(time*rate)
            n = round(.158*rate)
            frame = slice(a, a+n)
            mark = i+j*3
            # The different surfaces change the resonance below the shoe.
            fade = np.ones(n)
            fade[:round(.011*rate)] = np.linspace(0, 1, round(.011*rate))
            fade[-round(.077*rate):] = np.linspace(1, 0, round(.077*rate))
            fade *= gain
            body[frame] += fade*layer(*weight[mark % len(weight)], .158, 49, 251, .028)
            body[frame] += .55*fade*layer(437098, bank[mark % len(bank)], .158, 92, 566, .021)
            shoe[frame] += fade*layer('wws', shoes[mark % len(shoes)], .158, 558, 9700, .017)
            wood[frame] += fade*layer(479700, deck[mark % len(deck)], .158, 74, 1080, .023)
            dirt[frame] += fade*layer('1850', grass[mark % len(grass)], .158, 145, 3900, .017)
        glint = np.zeros_like(group)
        glint[round(.200*rate):] = layer(437103, grit[i], .195, 1000, 7960, .035)
        # Let the last forefoot ring out into suspension.
        sound('runStone', .83*group + body + .68*shoe + .38*glint, .003, .093, .101)
        sound('runBridge', .57*group + .76*body + .81*wood + .65*shoe + .26*glint, .003, .091, .105)
        sound('runEarth', .49*group + .92*body + .78*dirt + .26*shoe, .004, .095, .097)
