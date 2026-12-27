import sharp from 'sharp'
import { meshPack, readGLB } from './pack_residents.mjs'

// Keep both tiers of the moving rowboats. The moored ships and stone
// carvings are instanced and can pick up finer geometry between visits.
export async function packStreet(bytes, deferred) {
  const { source, pack } = await meshPack(bytes)
  const now = [], later = []
  for (const node of source.nodes) {
    if (Object.keys(node).length !== 2 || !node.name || source.meshes[node.mesh].primitives.length !== 1)
      throw new Error('Expected single meshes in world units')
    const fine = deferred ? deferred.includes(node.name) : !node.name.endsWith('_far') && node.name !== 'jolle'
    if (fine) later.push(node)
    else now.push(node)
  }
  // Limit each decode to a few hulls so it fits between rendered frames.
  const close = []
  for (let i = 0; i < later.length; i += 4) close.push(pack(later.slice(i, i + 4)))
  return { starter: pack(now, { aliases:later, predict:true }), close }
}

// The portable goods kit carries its own WebP scans. Keep the starter
// self-contained and use each preview's texture name to locate the original.
export async function packPortable(bytes, emit) {
  const { source, bin, write } = readGLB(bytes)
  const previews = new Map()
  await Promise.all(source.images.map(async image => {
    const view = source.bufferViews[image.bufferView]
    if (view.byteLength < 18000) return
    const data = bin.subarray(view.byteOffset, view.byteOffset + view.byteLength)
    // The ships, workshops and canal-side yards refine on approach.
    const remote = /^(dutch_ship_medium|spinning_wheel_01|brass_candleholders_01|wooden_bucket_02|ceramic_pot|street_rat|food_apple_01)_/.test(image.name)
    const size = remote ? 192 : 320
    const small = await sharp(data).resize(size, size, { fit:'inside', withoutEnlargement:true })
      .webp({quality:82, effort:3}).toBuffer()
    if (small.length >= data.length * .7) return
    image.name = emit(data, '.webp')
    previews.set(view, small)
  }))
  const chunks = []
  let size = 0
  for (const view of source.bufferViews) {
    const block = view.extensions?.EXT_meshopt_compression ?? view
    const data = previews.get(view) ?? bin.subarray(block.byteOffset, block.byteOffset + block.byteLength)
    const pad = -data.length & 3
    chunks.push(data, Buffer.alloc(pad))
    block.byteOffset = size
    block.byteLength = data.length
    size += data.length + pad
  }
  source.buffers[0].byteLength = size
  return write(source, chunks)
}
