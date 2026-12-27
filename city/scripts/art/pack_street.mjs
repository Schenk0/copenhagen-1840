import { MeshoptSimplifier } from 'meshoptimizer'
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

// Both equestrian monuments and the lions are over 650 m from the start.
// Aim for 8% of the triangles with a relative error limit of .009. Reuse
// the original transforms, bounds and retained vertex attributes.
export async function packStatue(bytes, original) {
  const { source, streams, pack } = await meshPack(bytes)
  await MeshoptSimplifier.ready
  const meshOrder = []
  function visit(index) {
    const node = source.nodes[index]
    if (node.mesh !== undefined) meshOrder.push(node.mesh)
    node.children?.forEach(visit)
  }
  source.scenes[source.scene ?? 0].nodes.forEach(visit)
  if (new Set(meshOrder).size !== source.meshes.length || meshOrder.length !== source.meshes.length)
    throw new Error('Expected one node per statue part')
  function view(id) {
    const attr = source.accessors[id]
    const stride = source.bufferViews[attr.bufferView].extensions.EXT_meshopt_compression.byteStride
    const raw = streams[attr.bufferView].subarray(attr.byteOffset, attr.byteOffset + attr.count * stride)
    return { attr, stride, raw }
  }
  for (const [part, id] of meshOrder.entries()) {
    const [prim, extra] = source.meshes[id].primitives
    const pos = view(prim.attributes.POSITION)
    const faces = view(prim.indices)
    if (extra || prim.targets || faces.stride !== 2 || ![8, 12].includes(pos.stride))
      throw new Error('Unexpected sculpture format')
    // Positions are uniform ushorts except the lions' exponential floats.
    const xyz = pos.stride === 8
      ? Float32Array.from(new Uint16Array(pos.raw.buffer, pos.raw.byteOffset, pos.raw.length / 2))
      : Float32Array.from(new Int32Array(pos.raw.buffer, pos.raw.byteOffset, pos.raw.length / 4),
        n => ((n << 8) >> 8) * 2 ** (n >> 24))
    const index = new Uint16Array(faces.raw.buffer, faces.raw.byteOffset, faces.attr.count)
    const [coarse] = MeshoptSimplifier.simplify(Uint32Array.from(index), xyz, xyz.length / pos.attr.count,
      Math.floor(index.length * .08 / 3) * 3, .009, ['Permissive'])
    const [remap, size] = MeshoptSimplifier.compactMesh(coarse)
    index.set(coarse)
    // TRIANGLES can rotate a face. Preserve the packer's byte-for-byte check.
    source.bufferViews[faces.attr.bufferView].extensions.EXT_meshopt_compression.mode = 'INDICES'
    faces.attr.count = coarse.length
    for (const key of Object.values(prim.attributes)) {
      const { attr, stride, raw } = view(key)
      const before = Buffer.from(raw)
      for (let i = 0; i < remap.length; i++) {
        if (remap[i] < size) raw.set(before.subarray(i * stride, (i + 1) * stride), remap[i] * stride)
      }
      attr.count = size
    }
    prim.extras = { ...prim.extras, fineStatue: original, part }
  }
  return pack(source.meshes.map((_, mesh) => ({ mesh })), { hierarchy: true })
}
