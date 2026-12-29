// node scripts/art/sky.mjs kloofendal_48d_partly_cloudy_puresky_4k.hdr
// The top half of the dome is all that can be seen above the skyline.
// Pack 12 stops of exposure into log RGB. Keep the sun in the scene light.
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {DataUtils} from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'

const bytes=new Uint8Array(readFileSync(process.argv[2]))
const {width,height,data}=new HDRLoader().parse(bytes.buffer)
const encoded=new Uint8Array(width*height*3/2)
const base=Math.log1p(12*24)
for(let i=0;i<width*height/2;i++){
  for(let k=0;k<3;k++){
    const value=DataUtils.fromHalfFloat(data[i*4+k])
    encoded[i*3+k]=Math.round(255*Math.min(1,Math.log1p(12*value)/base))
  }
}
execFileSync('magick',['-size',width+'x'+(height/2),'-depth','8','rgb:-','-strip','-quality','97','assets/sky/june.webp'],{input:encoded})
