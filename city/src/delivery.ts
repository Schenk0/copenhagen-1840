import type {WebGLRenderer} from 'three'

// The downloadable edition embeds every asset and needs no network.
export type Bytes = Uint8Array<ArrayBuffer>

export async function read(source: Bytes | string, priority: RequestPriority = 'auto'): Promise<Bytes> {
  if (typeof source !== 'string') return source
  const response = await fetch(source,{priority})
  if (!response.ok) throw new Error('Could not load ' + source)
  return new Uint8Array(await response.arrayBuffer())
}

let models = 0, ready = 0, building = false
function show(step: string, value: number) {
  const meter = document.getElementById('arrival-progress') as HTMLProgressElement
  if (meter.hidden) return
  meter.value = value
  document.getElementById('arrival-stage')!.textContent = step
}

export async function fetchModel(source: string) {
  models++
  const bytes = await read(source,'high')
  ready++
  if (!building) show('Loading models · ' + ready + ' of ' + models, 30 * ready / models)
  return bytes
}

// Give the browser a chance to paint the actual stage and finish pending
// decodes, even when the next part of the town takes a while to generate.
export function stage(label: string, value: number) {
  building = true
  show(label, value)
  if (document.hidden) return
  return new Promise<void>(resolve => setTimeout(resolve, 0))
}

// Stream close-up costumes and upload detailed surfaces once play starts.
let begin: (renderer:WebGLRenderer) => void
export const playing = new Promise<WebGLRenderer>(resolve => { begin = resolve })
export function continueDownloads(renderer:WebGLRenderer) {
  begin(renderer)
}
