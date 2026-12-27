import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer'

const extension = 'EXT_meshopt_compression'

// These gltfpack files have a JSON chunk and a four-byte-aligned BIN chunk.
export function readGLB(bytes) {
  const end = 20 + bytes.readUInt32LE(12)
  const source = JSON.parse(bytes.toString('utf8', 20, end))
  const bin = bytes.subarray(end + 8)
  function write(doc, chunks) {
    const packed = doc.buffers[0].byteLength
    const text = Buffer.from(JSON.stringify(doc))
    const pad = -text.length & 3
    const head = Buffer.from(bytes.subarray(0, 20))
    head.writeUInt32LE(28 + text.length + pad + packed, 8)
    head.writeUInt32LE(text.length + pad, 12)
    const chunk = Buffer.from(bytes.subarray(end, end + 8))
    chunk.writeUInt32LE(packed)
    return Buffer.concat([head, text, Buffer.alloc(pad, 32), chunk, ...chunks])
  }
  return { source, bin, write }
}

export async function meshPack(bytes) {
  await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready])
  const { source, bin, write } = readGLB(bytes)

  // The kits are flat lists of indexed meshes, including expression targets.
  // Work on encoded values before applying the octahedral and exponential
  // filters. A second quantization would move vertices and change normals.
  const streams = source.bufferViews.map(view => {
    const { count, byteStride, byteOffset, byteLength, mode } = view.extensions[extension]
    const raw = Buffer.alloc(view.byteLength)
    MeshoptDecoder.decodeGltfBuffer(raw, count, byteStride, bin.subarray(byteOffset, byteOffset + byteLength), mode)
    return raw
  })

  function pack(nodes, aliases = []) {
    const accessors = [], bufferViews = [], meshes = []
    const slices = new Map()
    function take(id) {
      const attr = source.accessors[id]
      const key = attr.bufferView
      const length = attr.count * source.bufferViews[key].extensions[extension].byteStride
      if (!slices.has(key)) slices.set(key, { index: slices.size, parts: [], size: 0 })
      const slice = slices.get(key)
      accessors.push({ ...attr, bufferView: slice.index, byteOffset: slice.size })
      slice.parts.push(streams[key].subarray(attr.byteOffset, attr.byteOffset + length))
      slice.size += length
      return accessors.length - 1
    }

    for (const node of nodes) {
      const mesh = structuredClone(source.meshes[node.mesh])
      for (const prim of mesh.primitives) {
        for (const attrs of [prim.attributes, ...(prim.targets ?? [])]) {
          for (const key of Object.keys(attrs)) attrs[key] = take(attrs[key])
        }
        prim.indices = take(prim.indices)
      }
      meshes.push(mesh)
    }

    let plain = 0, packed = 0
    const chunks = []
    for (const [key, { parts, size }] of slices) {
      const view = source.bufferViews[key]
      const spec = view.extensions[extension]
      const count = size / spec.byteStride
      const raw = Buffer.concat(parts)
      const compressed = MeshoptEncoder.encodeGltfBuffer(raw, count, spec.byteStride, spec.mode)
      const check = Buffer.alloc(size)
      MeshoptDecoder.decodeGltfBuffer(check, count, spec.byteStride, compressed, spec.mode)
      if (!raw.equals(check)) throw new Error('Mesh changed during packing')

      const pad = -compressed.length & 3
      chunks.push(compressed, Buffer.alloc(pad))
      const transform = { ...spec, count, byteOffset: packed, byteLength: compressed.length }
      bufferViews.push({ ...view, byteOffset: plain, byteLength: size, extensions: { [extension]: transform } })
      plain += size
      packed += compressed.length + pad
    }

    const doc = {
      ...source, accessors, meshes, bufferViews,
      nodes: nodes.map((node, mesh) => ({ ...node, mesh })),
      scenes: [{ nodes: nodes.map((_, id) => id) }],
      buffers: [{ byteLength: packed }, { ...source.buffers[1], byteLength: plain }],
    }
    // The starter has both node names, backed by the same distant mesh.
    for (const { name } of aliases) {
      const mesh = nodes.findIndex(node => node.name === name + '_far')
      if (mesh < 0) throw new Error('Missing street mesh for ' + name)
      doc.scenes[0].nodes.push(doc.nodes.length)
      doc.nodes.push({ name, mesh })
    }
    return write(doc, chunks)
  }
  return { source, pack }
}

// Construction needs the player, resident silhouettes and expression
// targets to bind each skeleton. Fetch the walking-distance bodies while
// the city is built. Keep the final high-detail pairs separate for the
// incremental portrait decoder after the first frame.
export async function packResidents(bytes) {
  const { source, pack } = await meshPack(bytes)
  const starter = [], street = [], specialists = [], portraits = new Map()
  for (const node of source.nodes) {
    const id = /^(?:expression|person)([1-9]\d*)$/.exec(node.name)?.[1]
    if (!id) {
      // The player's body is always the full mesh, with a mid-distance
      // shadow. It never uses the intermediate close-up.
      if (/^(?:person|expression)0_close$/.test(node.name)) continue
      // Keep every mid tier, the whole market and the hired rider in
      // the opening kit. These close uniforms belong to other districts.
      if (/^person(?:12|13|2[1-4])_close$/.test(node.name)) specialists.push(pack([node]))
      else if (/^person[1-9]\d*_(?:mid|close)$/.test(node.name)) street.push(node)
      else starter.push(node)
      continue
    }
    if (!portraits.has(id)) portraits.set(id, [])
    portraits.get(id).push(node)
  }
  return {
    starter: pack(starter), street: pack(street),
    full: [...specialists, ...Array.from(portraits.values(), nodes => pack(nodes))]
  }
}
