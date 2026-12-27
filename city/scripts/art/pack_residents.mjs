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

  function pack(nodes, { aliases = [], predict = false, hierarchy = false } = {}) {
    const accessors = [], bufferViews = [], meshes = []
    const slices = new Map()
    function take(id, colour = false) {
      const attr = source.accessors[id]
      const key = attr.bufferView
      const length = attr.count * source.bufferViews[key].extensions[extension].byteStride
      if (!slices.has(key)) slices.set(key, { index: slices.size, parts: [], size: 0 })
      const slice = slices.get(key)
      accessors.push({ ...attr, bufferView: slice.index, byteOffset: slice.size })
      let data = streams[key].subarray(attr.byteOffset, attr.byteOffset + length)
      if (colour) {
        if (attr.componentType !== 5121 || attr.type !== 'VEC4' || length !== 4 * attr.count)
          throw new Error('Expected RGBA bytes')
        // The baked shading varies faster than the underlying fabric dye.
        // Predict red and blue from the previous vertex's colour ratios.
        // Work backwards so both reference channels are still intact.
        data = Buffer.from(data)
        for (let i = length - 4; i >= 4; i -= 4) {
          const g = data[i + 1], prev = data[i - 3]
          if (!prev) continue
          data[i] -= Math.round(g * data[i - 4] / prev)
          data[i + 2] -= Math.round(g * data[i - 2] / prev)
        }
      }
      slice.parts.push(data)
      slice.size += length
      return accessors.length - 1
    }

    for (const node of nodes) {
      const mesh = structuredClone(source.meshes[node.mesh])
      for (const prim of mesh.primitives) {
        for (const key of Object.keys(prim.attributes)) {
          const colour = predict && key === 'COLOR_0'
          prim.attributes[key] = take(prim.attributes[key], colour)
          if (colour) prim.extras = { ...prim.extras, predictColour:true }
        }
        for (const attrs of prim.targets ?? []) {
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
      nodes: hierarchy ? source.nodes : nodes.map((node, mesh) => ({ ...node, mesh })),
      scenes: hierarchy ? source.scenes : [{ nodes: nodes.map((_, id) => id) }],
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
  return { source, streams, pack }
}

// Keep every walking-distance body ready, even after a jump across town.
// At arm's length the player, hired rider, and opening market also need
// their individual hands and expressions before the first frame.
export async function packResidents(bytes) {
  const { source, pack } = await meshPack(bytes)
  const starter = [], street = [], specialists = new Map(), portraits = new Map()
  for (const node of source.nodes) {
    // The full player uses a mid-distance shadow and never the close tier.
    if (/^(?:person|expression)0_close$/.test(node.name)) continue
    const specialist = /^(?:person|expression)(12|13|15|17|2[1-4])_close$/.exec(node.name)
    const portrait = /^(?:person|expression)([1-9]\d*)$/.exec(node.name)
    const id = (specialist ?? portrait)?.[1]
    if (id) {
      // A face and its matching outfit become available together.
      const groups = specialist ? specialists : portraits
      if (!groups.has(id)) groups.set(id, [])
      groups.get(id).push(node)
    } else if (/^person[1-9]\d*_(?:mid|close)$/.test(node.name)) street.push(node)
    else starter.push(node)
  }
  return {
    starter: pack(starter, { predict:true }), street: pack(street, { predict:true }),
    full: [...specialists.values(), ...portraits.values()].map(nodes => pack(nodes))
  }
}
