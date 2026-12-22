import { build } from 'esbuild'
import {writeFile} from 'node:fs/promises'

// The authoring pass uses precisely the meshes built for play, without
// a second interior model. Only opaque, fixed surfaces take part.
const contents=`
import {exchange} from './src/exchange'
import {nationalBank} from './src/bank'
import {roomCoords,exchangeAxis} from './src/boursePlan'
import {crownGlass,floorboards,whitewash} from './src/interiorMaterials'
import {timber,stone,redBrick} from './src/siding'
import {glazing} from './src/windows'
const triangles=[]
const {dx,dz,x,z}=exchangeAxis
for (const building of [exchange().group,nationalBank()]) {
  building.traverse(obj=>{
    if(!obj.isMesh||obj.material===crownGlass||obj.material===glazing)return
    const light=obj.name==='Auktionssalen skylight'
    if(!obj.castShadow&&!light)return
    const g=obj.geometry.attributes
    if(!g.color)return
    const profile=new Map([[floorboards,[.191,.163,.13]],[timber,[.81,.77,.751]],
      [stone,[.77,.793,.843]],[whitewash,[.843,.895,.91]],[redBrick,[.63,.65,.66]]])
    const gain=profile.get(obj.material)??[.79,.81,.82]
    const positions=g.position.array
    for(let i=0;i<positions.length;i+=9){
      const p=[]
      for(let j=i;j<i+9;j+=3){
        const q=positions[j]-x,r=positions[j+2]-z
        p.push(q*dx+r*dz,q*dz-r*dx,positions[j+1])
      }
      if(Math.min(p[2],p[5],p[8])>22)continue
      if(Math.max(p[2],p[5],p[8])<-.1)continue
      for(let c=0;c<3;c++)p.push(light?-1:g.color.array[i+c]*gain[c])
      triangles.push(...p)
    }
  })
}
const bytes=new Uint8Array(new Float32Array(triangles).buffer)
let output=''
for(let i=0;i<bytes.length;i+=24576)output+=btoa(String.fromCharCode(...bytes.subarray(i,i+24576)))
window.roomGeometry=output
`
const result=await build({stdin:{contents,loader:'js',resolveDir:process.cwd()},loader:{
  '.glb':'empty','.bin':'empty','.hdr':'empty','.png':'empty','.mp3':'empty','.wav':'empty','.jpg':'empty','.webp':'empty'},
  bundle:true,format:'iife',target:'es2022',write:false})
await writeFile(process.argv[2],'<script>'+result.outputFiles[0].text.replaceAll(/<\/script/gi,'<\\/script')+'</script>')
