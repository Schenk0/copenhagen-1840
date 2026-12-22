import * as T from 'three'
import {type Batch, type Frame, type V} from './geometry'
import {rod} from './moulding'
import {texture} from './surfaces'
import {breezeShader,windTime} from './breeze'
import linen from '../assets/details/rough_linen.webp'
import linenN from '../assets/details/rough_linen-n.webp'
import foxing from '../assets/details/rough_plaster_brick_04-h.jpg'

const {PI,sin,cos}=Math
const flax=0xefe1bd
const chalk=0xf2e9d4
const madder=0xa35039
const indigo=0x485a6f
const ochre=0xc89961
const bottle=0x566958

// Flax diffuses direct sunlight through the back of a shade. The hems are
// two layers thick. The blue scan supplies the weave, not the dye.
function linenMaterial(){
  const m=new T.MeshStandardMaterial({
    vertexColors:true,side:T.DoubleSide,map:texture(linen,true),normalMap:texture(linenN),
    normalScale:new T.Vector2(.351,.351),roughness:.961,
  })
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    shader.uniforms.windTime=windTime
    shader.uniforms.stains={value:texture(foxing)}
    shader.vertexShader=breezeShader+`
      attribute vec3 seam;
      varying vec2 border;
    `+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      border=seam.yz;
      float gust=windAt(position);
      float wave=dot(position.xz,vec2(1.427,-2.773))+position.y*3.23;
      float lift=sin(4.278*windTime+wave)+.411*sin(7.43*windTime-wave*2.412);
      float toss=seam.x*gust*(.76+.346*lift);
      transformed+=vec3(.107*toss,seam.x*gust*(.029+.034*lift),-.032*toss);
    `)
    shader.fragmentShader=`
      uniform sampler2D stains;
      varying vec2 border;
    `+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec3 cloth=texture2D(map,vMapUv*1.17).rgb;
        float fibres=dot(cloth,vec3(.27,.58,.15));
        float marks=texture2D(stains,vMapUv*vec2(.419,.351)).r;
        vec2 st=abs(border);
        float stitch=1.-smoothstep(.003,.006,abs(st.x-.024));
        float overlap=1.-smoothstep(.017,.028,st.x);
        float layer=1.-smoothstep(.016,.03,st.y);
        float rim=max(layer,overlap);
        float dirt=smoothstep(.23,.66,marks-.073*rim);
        diffuseColor.rgb*=clamp(.34+1.236*fibres,.514,1.37)*mix(vec3(.718,.611,.467),vec3(1.06,1.04,1.01),dirt);
        diffuseColor.rgb*=1.-rim*.074-.12*stitch;
      `)
      .replace('#include <emissivemap_fragment>',`
        vec3 sunDirection=mat3(viewMatrix)*normalize(vec3(85.,81.,34.));
        float light=max(0.,-dot(normal,sunDirection));
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(.392,.295,.171)*light*(1.-rim*.493);
      `)
  }
  return m
}

type Point={p:V; grain:[number,number]; slack:number}
type Pattern={field:number; trim:number; braid:number}
type Awning=Pattern & {depth:number;drop:number;fall:number}
const covers:Record<number,Awning>={
  0: {field:flax,trim:madder,braid:2,depth:1.04,drop:.121,fall:.32},
  2: {field:ochre,trim:bottle,braid:0,depth:1.28,drop:.11,fall:.265},
  6: {field:chalk,trim:indigo,braid:1,depth:1.45,drop:.086,fall:.27},
  9: {field:flax,trim:madder,braid:0,depth:1.22,drop:.18,fall:.286},
  10:{field:ochre,trim:flax,braid:1,depth:.91,drop:.112,fall:.264},
  14:{field:chalk,trim:bottle,braid:2,depth:1.1,drop:.113,fall:.257},
  15:{field:flax,trim:ochre,braid:0,depth:1.38,drop:.091,fall:.174},
  18:{field:flax,trim:bottle,braid:1,depth:1.48,drop:.131,fall:.32},
  21:{field:ochre,trim:indigo,braid:2,depth:.719,drop:.176,fall:.23},
  23:{field:chalk,trim:indigo,braid:2,depth:1.46,drop:.122,fall:.26},
  24:{field:flax,trim:bottle,braid:0,depth:1.061,drop:.187,fall:.36},
  25:{field:flax,trim:madder,braid:2,depth:1.394,drop:.15,fall:.327},
  26:{field:flax,trim:indigo,braid:1,depth:1.29,drop:.063,fall:.251},
  126:{field:chalk,trim:madder,braid:1,depth:1.136,drop:.142,fall:.32},
}

const dye=new T.Color()

// A shared indexed fabric mesh. Each patch has a straight woven grain even
// around a fold. The border channel follows the actual cut edges of the sheet.
export class MarketCloth {
  private xyz:number[]=[]
  private uv:number[]=[]
  private rgb:number[]=[]
  private seam:number[]=[]
  private indices:number[]=[]

  private patch(cols:number,rows:number,point:(u:number,v:number)=>Point,
    tint:(u:number,v:number)=>number){
    const first=this.xyz.length/3
    for(let i=0;i<=cols;i++){
      const u=i/cols
      for(let j=0;j<=rows;j++){
        const v=j/rows
        const {p,grain,slack}=point(u,v)
        this.xyz.push(...p)
        this.uv.push(...grain)
        dye.setHex(tint(u,v))
        this.rgb.push(dye.r,dye.g,dye.b)
        this.seam.push(slack,Math.min(u,1-u),Math.min(v,1-v))
        if(i===cols||j===rows)continue
        const a=first+i*(rows+1)+j, b=a+rows+1
        this.indices.push(a,a+1,b,b,a+1,b+1)
      }
    }
  }

  // A cloth stretched over two stays. The front is tied in the corners,
  // sagging between. Only the free edge and scalloped hem catch the gusts.
  awning(wood:Batch,iron:Batch,f:Frame,front:number,w:number,eaves:number,id:number){
    const spec=covers[id]
    if(!spec)return
    const {depth,fall,drop,field,trim,braid}=spec
    const width=w+.086
    const {pos}=f
    const h=eaves-.023
    const start=front+.098
    const mark=(u:number,v:number)=>{
      const edge=Math.min(u,1-u)
      const band=braid>0&&(edge<.028||(braid===2&&Math.abs(edge-.09)<.009))
      return band||v>1.174?trim:field
    }
    const edge=(u:number,v:number,hem=0):Point=>{
      const slack=sin(u*PI)
      const wide=sin(u*15.3+id)*.041+sin(7.4*u)*.022
      const billow=sin(v*PI)*(.074+.046*slack+wide)
      const ripples=sin(26.9*u+3.1*id)+.38*sin(77.1*u+4.8*id-v)+.23*cos(126.9*u-v*2.1)
      const ribs=ripples*.025*slack
      const x=(u-.5)*width+.018*v*sin(PI*u)*sin(id)
      const y=h-v*(Math.min(.48*fall,eaves-2.064)+.047*slack)+ribs*v-billow*slack-hem*(drop+.022*ripples)
      const n=start+v*(depth+.016*slack)-hem*(.017-ripples*.044)
      return {p:pos(x,y,n),grain:[u*width,v*depth+hem*drop],slack:slack*(v*.334+.112*sin(PI*v)+.439*hem)}
    }
    this.patch(64,9,edge,mark)
    this.patch(64,4,(u,t)=>edge(u,1,t),(u,t)=>mark(u,.33+t*.9))
    const pin=(u:number,v:number)=>{
      const [x,y,z]=edge(u,v).p
      return [x,y-.025,z] as V
    }
    rod(wood,0x77523c,pin(.012,0),pin(.988,0),.026)
    for(const a of [.019,.981]){
      const x=(a-.5)*width
      const to=pin(a,1)
      rod(wood,0x77523c,pos(x,eaves-.71,front+.011),to,.027)
      rod(wood,0x84633e,to,pin(a,0),.023)
      iron.box(0x584638,f,x,eaves-.67,front+.059,.071,.191,.054)
      rod(iron,0x342e23,pos(x,eaves-.663,front+.031),pos(x,eaves-.663,front+.119),.015)
    }
  }

  // A textile hanging over the lip of a stall. The folds spread and turn
  // as the cloth loses the support of the counter.
  throw(f:Frame,x:number,h:number,n:number,w:number,length:number,id:number){
    const palette=[madder,bottle,indigo,flax,ochre,0x944f3e]
    const colour=palette[id%palette.length]
    const trim=colour===flax?madder:chalk
    const stripe=(u:number,v:number)=>{
      const d=Math.min(u,1-u)
      if(v>=.931&&v<.976||Math.abs(d-.083)<.018||Math.abs(d-.15)<.007)return trim
      return colour
    }
    const fold=(u:number)=>sin(7.7*PI*u+id)+.32*sin(21*PI*u-1.6)+.19*cos(11.9*PI*u)
    this.patch(32,3,(u,v)=>({
      p:f.pos(x+(u-.5)*w,h+.004*(1.+fold(u)),n+v*.283),
      grain:[u*w,v*.283],slack:0
    }),(u)=>stripe(u,0))
    this.patch(32,13,(u,v)=>{
      const a=fold(u)
      const drop=length+.035*sin(PI*2*u)+.033*a
      const p=f.pos(x+(u-.5)*w+.024*sin(v*PI+u*5.2)*v,h-v*drop+.004*(1.+a),n+.283+.067*sin(PI*v)+v*(.049*a+.032))
      return {p,grain:[u*w,.283+v*length],slack:v*v*.53}
    },stripe)
  }

  mesh(parent:T.Group){
    const g=new T.BufferGeometry()
    const attr=(name:string,a:number[],size=3)=>g.setAttribute(name,new T.Float32BufferAttribute(a,size))
    attr('position',this.xyz)
    attr('color',this.rgb)
    attr('uv',this.uv,2)
    attr('seam',this.seam)
    g.setIndex(this.indices)
    g.computeVertexNormals()
    const m=new T.Mesh(g,linenMaterial())
    m.castShadow=m.receiveShadow=true
    parent.add(m)
  }
}
