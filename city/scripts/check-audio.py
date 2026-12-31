"""Record the Market morning guided walk as a stereo PCM WAV with Playwright.
Pass a built HTML file or a localhost/HTTPS URL. Add --sprint for the motion route.
"""
import argparse
import base64
import json
import math
from pathlib import Path
import wave

from playwright.sync_api import sync_playwright


# The game's last node is the compressor. Keep the speaker connection intact
# and tap the same output, including room reflections and dynamics processing.
probe = """
heels => {
    const walk = window.walkAudio = {soles: new WeakMap(), steps: {}}
    const next = new WeakMap()
    const connect = AudioNode.prototype.connect
    AudioNode.prototype.connect = function(target, ...args) {
        const result = connect.call(this, target, ...args)
        if (target === this.context.destination) walk.mix = this
        if (this instanceof AudioBufferSourceNode || target instanceof StereoPannerNode)
            next.set(this, target)
        return result
    }
    // The mix routes each voice through gain and then a stereo panner.
    // The listener's steps use fixed left/right positions, unlike passers-by.
    walk.isPlayer = src => {
        const pan = next.get(next.get(src))?.pan?.value
        return [.108, .120].some(p => Math.abs(Math.abs(pan) - p) < 1e-6)
    }

    // Follow trimmed heel recordings from the city bank into the actual
    // buffers made in cobbles(), without relying on trim lengths or order.
    const buffers = new WeakMap()
    const get = AudioBuffer.prototype.getChannelData
    AudioBuffer.prototype.getChannelData = function(channel) {
        const data = get.call(this, channel)
        buffers.set(data, this)
        return data
    }
    const copy = AudioBuffer.prototype.copyFromChannel
    AudioBuffer.prototype.copyFromChannel = function(data, channel, frame = 0) {
        copy.call(this, data, channel, frame)
        const position = frame / this.sampleRate
        const heel = heels.find(([_, start, length]) => position >= start && position < start + length)
        if (heel && buffers.has(data)) walk.soles.set(buffers.get(data), heel[0])
    }
}
"""

# Capture on the audio thread so a slow render frame cannot drop PCM blocks.
arm = """
async ({seconds, stones, heels, shoeCuts = {}}) => {
    const walk = window.walkAudio
    const ctx = walk.mix.context
    const code = `
        registerProcessor('walk', class extends AudioWorkletProcessor {
            constructor() {
                super()
                this.pcm = new Float32Array(2 * Math.round(sampleRate * ${seconds}))
                this.port.onmessage = () => { this.index = 0 }
            }
            process([input]) {
                if (this.index === undefined) return true
                for (let i = 0; i < input[0].length; i++) {
                    this.pcm[this.index++] = input[0][i]
                    this.pcm[this.index++] = input[1][i]
                    if (this.index === this.pcm.length) {
                        this.port.postMessage(this.pcm, [this.pcm.buffer])
                        return false
                    }
                }
                return true
            }
        })
    `
    await ctx.audioWorklet.addModule('data:text/javascript,' + encodeURIComponent(code))
    const tap = new AudioWorkletNode(ctx, 'walk', {
        channelCount: 2, channelCountMode: 'explicit', numberOfOutputs: 0
    })
    walk.mix.connect(tap)
    tap.port.onmessage = e => { walk.recording = e.data }

    // Both time and length identify a cut. Other banks can share an offset.
    // Exclude coat movements that share the shoe bank.
    const shoes = new Map()
    for (const [surface, cuts] of Object.entries(shoeCuts)) {
        if (surface === 'cloth') continue
        for (const [at, duration] of cuts) shoes.set(at, {surface, duration})
    }

    // Keep counting the older stone WAVs and trimmed heels for comparisons.
    const start = AudioBufferSourceNode.prototype.start
    addEventListener('keydown', function begin(e) {
        if (e.code !== 'KeyG') return
        removeEventListener('keydown', begin)
        const end = ctx.currentTime + seconds
        tap.port.postMessage('start')
        AudioBufferSourceNode.prototype.start = function(when = 0, offset = 0, ...args) {
            start.call(this, when, offset, ...args)
            if (this.loop || !this.buffer || Math.max(when, ctx.currentTime) >= end) return
            const cut = shoes.get(offset)
            const shoe = cut && cut.duration === args[0] ? cut.surface : undefined
            const stone = stones.find(([_, duration]) =>
                Math.abs(duration - this.buffer.duration) <= 1 / ctx.sampleRate)
            const heel = heels.find(([_, position, duration]) =>
                position === offset && duration === args[0])
            const sole = walk.soles.get(this.buffer)
            if (!shoe && !sole && !stone && !heel) return
            const layer = (walk.isPlayer(this) ? 'player ' : 'other ') +
                (shoe ?? (sole ? 'cobble' : stone ? 'stone WAV' : 'heel'))
            const hits = walk.steps[layer] ??= []
            hits.push([Math.max(when, ctx.currentTime), shoe ?? sole ?? stone?.[0] ?? heel[0],
                       offset, this.playbackRate.value])
        }
    }, true)
}
"""

# Measure floating-point samples before limiting them to the WAV range.
finish = """
() => {
    const {mix, recording, steps} = window.walkAudio
    const rate = mix.context.sampleRate
    const pcm = new Int16Array(recording.length)
    let energy = 0, peak = 0, clips = 0, quiet = 0, block = 0
    const size = 2 * Math.round(rate / 10)
    for (let i = 0; i < recording.length; i++) {
        const x = recording[i]
        if (!Number.isFinite(x)) throw Error('Non-finite audio sample')
        peak = Math.max(peak, Math.abs(x))
        if (Math.abs(x) >= 1) clips++
        energy += x * x
        block += x * x
        if ((i + 1) % size === 0) {
            if (block / size < 1e-6) quiet++
            block = 0
        }
        pcm[i] = Math.max(-32768, Math.min(32767, Math.round(x * 32768)))
    }
    const data = new Uint8Array(pcm.buffer).toBase64()
    return {rate, data, rms: Math.sqrt(energy / recording.length), peak, clips, quiet, steps}
}
"""


def record(page, seconds, sprint):
    city = Path(__file__).resolve().parents[1]
    assets = city / 'assets/sound'
    stones = []
    for path in assets.glob('stone*.wav'):
        with wave.open(str(path)) as audio:
            stones.append((path.stem, audio.getnframes() / audio.getframerate()))
    clips = json.loads((assets / 'clips.json').read_text())
    heels = [(name, *clip) for name, clip in clips.items() if name.startswith('heel')]
    # Read the generated cue literal directly, including its trailing commas.
    source = city / 'src/soundscape/shoes.ts'
    shoes = {}
    if source.is_file():
        literal = source.read_text().split('export const shoeCuts=', 1)[1].split(' as const', 1)[0]
        shoes = page.evaluate(f'() => ({literal})')

    page.evaluate(probe, heels)
    page.keyboard.press('f')
    page.wait_for_function("window.walkAudio.mix?.context.state === 'running'", timeout=60000)
    page.evaluate(arm, dict(seconds=seconds, stones=stones, heels=heels, shoeCuts=shoes))
    page.keyboard.press('r')
    if sprint:
        page.keyboard.down('Shift')
    page.keyboard.press('g')
    page.locator('#walk[data-label="Leave walk"]').wait_for(state='attached', timeout=5000)
    page.wait_for_function('!!window.walkAudio.recording', timeout=seconds * 1000 + 15000)
    return page.evaluate(finish)


def db(value):
    return f'{20 * math.log10(value):.1f}' if value else '-inf'


def save(result, path):
    with wave.open(str(path), 'wb') as audio:
        audio.setparams((2, 2, result['rate'], 0, 'NONE', 'not compressed'))
        audio.writeframes(base64.b64decode(result['data']))
        print(f"{path}  {audio.getnframes() / result['rate']:.2f} s stereo, {result['rate']} Hz")
    print(f"RMS {db(result['rms'])} dBFS, peak {db(result['peak'])} dBFS, "
          f"{result['clips']} clipped or full-scale samples, "
          f"{result['quiet'] / 10:.1f} s silence (100 ms RMS below -60 dBFS)")
    if not result['steps']:
        print('No recognized footstep starts.')
    for layer, hits in sorted(result['steps'].items()):
        hits.sort(key=lambda hit: hit[0])
        variants = [(name, offset) for _, name, offset, _ in hits]
        repeats = sum(a == b for a, b in zip(variants, variants[1:]))
        rates = [hit[-1] for hit in hits]
        print(f"{layer}  {len(hits)} starts, {len(set(variants))} distinct, "
              f"{repeats} consecutive repeats ignoring pitch, rate {min(rates):.3f}–{max(rates):.3f}")
    if not result['peak']:
        raise SystemExit('The entire recording was silent.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('build', nargs='?', default=str(Path(__file__).resolve().parents[1] / 'dist/Copenhagen-1840.html'))
    parser.add_argument('-o', '--out', '--output', type=Path, default=Path('walk.wav'), help='WAV path (default walk.wav)')
    parser.add_argument('--seconds', type=float, default=65, help='Recording duration (default 65 seconds)')
    parser.add_argument('--sprint', action='store_true', help='Hold Shift while following the route')
    args = parser.parse_args()
    if not math.isfinite(args.seconds) or args.seconds < .1:
        parser.error('--seconds must cover at least one 100 ms analysis window')
    url = args.build if '://' in args.build else Path(args.build).resolve().as_uri()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=[
            '--enable-gpu', '--ignore-gpu-blocklist', '--use-gl=angle',
            '--use-angle=gl-egl', '--ozone-platform=headless',
        ])
        page = browser.new_page(viewport={'width': 960, 'height': 540}, offline=url.startswith('file:'))
        page.goto(url if '#' in url else url+'#walk=market-morning', timeout=120000)
        page.locator('#load').wait_for(state='hidden', timeout=90000)
        result = record(page, args.seconds, args.sprint)
        browser.close()
    save(result, args.out)
