declare module '*.jpg' {
  const src: string
  export default src
}
declare module '*.png' {
  const src: string
  export default src
}
declare module '*.webp' {
  const src: string
  export default src
}
declare module '*.hdr' {
  const data: Uint8Array<ArrayBuffer>
  export default data
}
declare module '*.mp3' {
  const data: string | Uint8Array<ArrayBuffer>
  export default data
}
declare module '*.wav' {
  const data: string | Uint8Array<ArrayBuffer>
  export default data
}
declare module '*.glb' {
  const data: string | Uint8Array<ArrayBuffer>
  export default data
}
declare module '*reliefs.bin' {
  const data: Uint8Array<ArrayBuffer>
  export default data
}
declare module '*awnings.bin' {
  const data: Uint8Array<ArrayBuffer>
  export default data
}
declare module '*.bin' {
  const data: string | Uint8Array<ArrayBuffer>
  export default data
}
declare module '*.ttf' {
  const data: Uint8Array<ArrayBuffer>
  export default data
}
