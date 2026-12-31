import * as T from 'three'
import {type Batch, type Frame, type V} from './geometry'
import {rod} from './moulding'
import {shade} from './marketShade'
import {texture} from './surfaces'
import {breezeShader,windTime} from './breeze'
import linen from '../assets/details/rough_linen.webp'
import linenN from '../assets/details/rough_linen-n.webp'
import foxing from '../assets/details/rough_plaster_brick_04-h.jpg'

const {PI,sin,cos}=Math
const flax=0xefe1bd
const chalk=0xf2e9d4
const madder=0x7d3931
const indigo=0x394f6b
const ochre=0xc89961
const bottle=0x486454

function flutter(shader:T.WebGLProgramParametersWithUniforms){
  shader.uniforms.windTime=windTime
  shader.vertexShader=breezeShader+`
    attribute vec3 seam;
    attribute vec4 binding;
    varying vec2 border;
    varying vec4 trim;
  `+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    border=seam.yz;
    trim=binding;
    float gust=windAt(position);
    float wave=dot(position.xz,vec2(1.427,-2.773))+position.y*3.23;
    float lift=sin(4.278*windTime+wave)+.411*sin(7.43*windTime-wave*2.412);
    float toss=seam.x*gust*(.76+.346*lift);
    transformed+=vec3(.107*toss,seam.x*gust*(.029+.034*lift),-.032*toss);
  `)
}

// Flax diffuses direct sunlight through the back of a shade. The hems are
// two layers thick. The blue scan supplies the weave, not the dye.
function linenMaterial(){
  const m=new T.MeshStandardMaterial({
    vertexColors:true,side:T.DoubleSide,map:texture(linen,true),normalMap:texture(linenN),
    normalScale:new T.Vector2(.351,.351),roughness:.961,
  })
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    flutter(shader)
    shader.uniforms.stains={value:texture(foxing)}
    shader.fragmentShader=`
      uniform sampler2D stains;
      varying vec2 border;
      varying vec4 trim;
      float thread(float x,float width) {
        float aa=fwidth(x)*.61+.0004;
        return clamp(.5+(width-abs(x))/(2.*aa),0.,1.);
      }
    `+shader.fragmentShader
      .replace('#include <color_fragment>','')
      .replace('#include <map_fragment>',`
        vec3 cloth=texture2D(map,vMapUv*1.17).rgb;
        float fibres=dot(cloth,vec3(.27,.58,.15));
        float marks=texture2D(stains,vMapUv*vec2(.521,.391)).r;
        float streaks=texture2D(stains,vMapUv*vec2(1.841,.419)).r;
        vec2 st=abs(border)+.003*(streaks-.4);
        float hem=min(st.x,st.y);
        float stitch=thread(hem-.024,.001);
        float rim=thread(hem,.027);
        float edge=thread(st.y-.036,.009);
        float bound=thread(st.x-.064,.024);
        float braid=thread(st.x-.142,.012);
        float dye=max(edge,bound);
        if(trim.a>.5)dye=max(dye,braid);
        if(trim.a>1.5&&trim.a<2.5) {
          float roll=abs(fract(vMapUv.x/.413)-.5)*.413;
          float stripe=max(thread(roll,.046),thread(roll-.074,.009));
          dye=max(dye,stripe*.724*(1.-smoothstep(.597,.776,st.x)));
        }
        if(trim.a>2.5) {
          dye=max(dye,max(thread(st.y-.077,.008),thread(st.y-.096,.002)));
        }
        // The stall shades have a doubled woven border or a run of ticking.
        if(trim.a>4.5) {
          float band=max(thread(st.y-.068,.034),thread(st.y-.123,.006));
          if(trim.a>5.5) {
            float stripe=abs(fract((vMapUv.x+.003*streaks)/.524)-.5)*.524;
            if(trim.a>6.5)band=max(band,max(thread(stripe,.014),thread(stripe-.042,.005))*.78);
            else band=max(thread(stripe,.092),thread(stripe-.129,.011));
          }
          dye=max(band,thread(st.x-.092,.041));
        }
        float wear=smoothstep(.156,.63,marks+.21*(streaks-.5)-.103*rim-.048*dye);
        float uptake=trim.a>4.5?.904+.083*wear:.748+.206*wear;
        diffuseColor.rgb*=mix(vColor.rgb,trim.rgb,dye*uptake);
        diffuseColor.rgb*=clamp(.24+1.317*fibres,.514,1.31)*mix(vec3(.682,.567,.449),vec3(1.04,1.03,1.),wear);
        diffuseColor.rgb*=1.-rim*.074-.12*stitch;
      `)
      .replace('#include <emissivemap_fragment>',`
        #if NUM_DIR_LIGHTS > 0
          float light=max(0.,-dot(normal,directionalLights[0].direction));
          if(trim.a<3.5||trim.a>4.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.482,.345,.216)*light*(1.-rim*.493);
        #endif
      `)
  }
  return m
}

export type ClothPoint={p:V; grain:[number,number]; slack:number; hem:number}
type Pattern={field:number; trim:number; braid:number}
type Awning=Pattern & {depth:number;drop:number;fall:number;tilt:number}
export type MarketAwning=Awning & {sag:number;side?:-1|1}
// Standard shades on the shopfronts outside the market.
const covers:Partial<Record<number,Awning>>={
  0: {field:flax,trim:madder,braid:1,depth:1.04,drop:.121,fall:.058,tilt:.117},
  10:{field:ochre,trim:flax,braid:0,depth:.911,drop:.112,fall:.142,tilt:-.113},
  14:{field:chalk,trim:bottle,braid:1,depth:1.102,drop:.113,fall:.054,tilt:.107},
  18:{field:flax,trim:bottle,braid:1,depth:1.288,drop:.131,fall:.126,tilt:-.066},
  21:{field:ochre,trim:indigo,braid:2,depth:.719,drop:.119,fall:-.017,tilt:.115},
  24:{field:flax,trim:bottle,braid:3,depth:.951,drop:.137,fall:.028,tilt:.08},
  25:{field:flax,trim:madder,braid:2,depth:1.119,drop:.182,fall:.053,tilt:.197},
  26:{field:chalk,trim:indigo,braid:1,depth:1.05,drop:.092,fall:.181,tilt:.126},
}

// Distinct lengths cut from ticking, sailcloth and dyed linen. The short
// returns face the approach to the square, with 100 added to their stall ID.
export const marketCovers:Partial<Record<number,MarketAwning>>={
  0: {field:0xbb8954,trim:0x603329,braid:5,depth:1.04,drop:.142,fall:.026,tilt:.097,sag:.087,side:-1},
  9: {field:0xd9c899,trim:bottle,braid:5,depth:.994,drop:.168,fall:.055,tilt:-.14,sag:.078},
  10:{field:ochre,trim:flax,braid:1,depth:.911,drop:.112,fall:.104,tilt:-.113,sag:.082},
  14:{field:chalk,trim:bottle,braid:1,depth:1.102,drop:.113,fall:.038,tilt:.107,sag:.063},
  18:{field:flax,trim:bottle,braid:1,depth:1.288,drop:.131,fall:.076,tilt:-.066,sag:.079},
  21:{field:0xb67743,trim:flax,braid:5,depth:.801,drop:.163,fall:-.038,tilt:.187,sag:.094},
  23:{field:0x41667a,trim:flax,braid:5,depth:1.226,drop:.187,fall:.046,tilt:-.129,sag:.088,side:-1},
  123:{field:0xe9d9b3,trim:0x485d3d,braid:7,depth:1.334,drop:.173,fall:.127,tilt:.09,sag:.078},
  24:{field:0xb8a47a,trim:0x5c4932,braid:1,depth:.951,drop:.131,fall:.018,tilt:.08,sag:.059},
  25:{field:0xead8b4,trim:0x87372c,braid:6,depth:1.184,drop:.229,fall:.011,tilt:.155,sag:.124,side:1},
  26:{field:0xe3d5ad,trim:0x244864,braid:7,depth:1.129,drop:.181,fall:.074,tilt:.106,sag:.096},
  126:{field:0x345670,trim:0xf0dfbb,braid:5,depth:1.228,drop:.221,fall:.101,tilt:-.125,sag:.112,side:1},
}

// A shared indexed fabric mesh. Grain coordinates follow each piece through
// all its folds, border coordinates measure distance to the cut edges.
export class MarketCloth {
  constructor(private readonly awnings:typeof covers|typeof marketCovers=covers){}

  private xyz:number[]=[]
  private uv:number[]=[]
  private rgb:number[]=[]
  private binding:number[]=[]
  private seam:number[]=[]
  private indices:number[]=[]

  patch(cols:number,rows:number,w:number,spec:Pattern,point:(u:number,v:number)=>ClothPoint){
    const first=this.xyz.length/3
    const dye=new T.Color(spec.field),trim=new T.Color(spec.trim)
    for(let i=0;i<=cols;i++){
      const u=i/cols
      for(let j=0;j<=rows;j++){
        const {p,grain,slack,hem}=point(u,j/rows)
        this.xyz.push(...p)
        this.uv.push(...grain)
        this.rgb.push(dye.r,dye.g,dye.b)
        this.binding.push(trim.r,trim.g,trim.b,spec.braid)
        this.seam.push(slack,Math.min(u,1-u)*w,hem)
        if(i===cols||j===rows)continue
        const a=first+i*(rows+1)+j, b=a+rows+1
        this.indices.push(a,a+1,b,b,a+1,b+1)
      }
    }
  }

  // A cloth stretched over two stays. The front is tied in the corners,
  // sagging between. Only the free edge and scalloped hem catch the gusts.
  awning(wood:Batch,iron:Batch,f:Frame,front:number,w:number,eaves:number,id:number){
    const spec=this.awnings[id]
    if(!spec)return
    if('sag' in spec)return shade(this,wood,iron,f,front,w,eaves,id,spec)
    const {depth,fall,drop,tilt}=spec
    const width=w+.086
    const {pos}=f
    const h=eaves-.041
    const start=front+.104
    const edge=(u:number,v:number,hem=0):ClothPoint=>{
      const slack=sin(u*PI)
      const wide=sin(u*15.3+id)*.041+sin(7.4*u)*.022
      const billow=sin(v*PI)*(.064+.056*slack+wide)
      const ripples=sin(26.9*u+3.1*id)+.38*sin(77.1*u+4.8*id-v)+.23*cos(126.9*u-v*2.1)
      const ribs=ripples*.029*slack
      const x=(u-.5)*width+.018*v*slack*sin(id)
      // Tension runs diagonally from the stays. Near a tie the hem curls
      // back on itself, with longer, loose bellies between the creases.
      const y=h-v*(fall+.069*slack+(u-.5)*tilt)+ribs*v-billow*slack-hem*(drop+.013*ripples)
      const n=start+v*(depth+.016*slack)+hem*(.012+ripples*.056*slack)
      return {p:pos(x,y,n),grain:[u*width,v*depth+hem*drop],hem:(1-v)*depth+(1-hem)*drop,
        slack:slack*(v*.334+.112*sin(PI*v)+.439*hem)}
    }
    const cols=76
    this.patch(cols,11,width,spec,edge)
    this.patch(cols,4,width,spec,(u,t)=>edge(u,1,t))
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

  // The folds spread and turn as the cloth loses the support of the counter.
  throw(f:Frame,x:number,h:number,n:number,w:number,length:number,id:number){
    const palette=[madder,bottle,indigo,flax,ochre,0x944f3e]
    const field=palette[id%palette.length]
    const spec={field,trim:field===flax?madder:chalk,braid:4}
    const fold=(u:number)=>sin(7.7*PI*u+id)+.32*sin(21*PI*u-1.6)+.19*cos(11.9*PI*u)
    this.patch(32,3,w,spec,(u,v)=>({
      p:f.pos(x+(u-.5)*w,h+.004*(1.+fold(u)),n+v*.283),
      grain:[u*w,v*.283],slack:0,hem:length+.283*(1-v)
    }))
    this.patch(32,13,w,spec,(u,v)=>{
      const a=fold(u)
      const drop=length+.035*sin(PI*2*u)+.033*a
      const p=f.pos(x+(u-.5)*w+.024*sin(v*PI+u*5.2)*v,h-v*drop+.004*(1.+a),n+.283+.067*sin(PI*v)+v*(.049*a+.032))
      return {p,grain:[u*w,.283+v*length],slack:v*v*.53,hem:(1-v)*length}
    })
  }

  // Hangers at the second-hand dealer's stall, gathered over a rail.
  hanging(f:Frame,x:number,h:number,n:number,w:number,length:number,id:number){
    const field=[0x963c2b,0x25445e,0xb2774b,0xdbbc8b,0x636959][id%5]
    const spec={field,trim:id%5===3?madder:chalk,braid:4}
    this.patch(36,16,w,spec,(u,v)=>{
      const flap=sin(PI*(7.69*u+.126*v*cos(PI*u)+id))+.284*sin(PI*(18*u-v*.268+id*.718))
      const pull=.043*sin(v*1.713*PI+u*3.271)*v
      const x0=x+(u-.5)*w*(.762+.238*v)+pull
      const drop=length+.035*sin(PI*2*u)+.023*flap
      const y=h-v*drop+.039*cos((u-.5)*PI)
      return {p:f.pos(x0,y,n+.043*flap+.04*v),grain:[u*w,v*length],slack:v*v*.476,hem:(1-v)*length}
    })
  }

  mesh(parent:T.Group){
    if(!this.indices.length)return
    const g=new T.BufferGeometry()
    const attr=(name:string,a:number[],size=3)=>g.setAttribute(name,new T.Float32BufferAttribute(a,size))
    attr('position',this.xyz)
    attr('color',this.rgb)
    attr('uv',this.uv,2)
    attr('seam',this.seam)
    attr('binding',this.binding,4)
    g.setIndex(this.indices)
    g.computeVertexNormals()
    const m=new T.Mesh(g,clothMaterial)
    m.customDepthMaterial=clothDepth
    m.layers.enable(1)
    m.userData.moving=true
    m.castShadow=m.receiveShadow=true
    parent.add(m)
  }
}

// Keep moving shades out of the solid rooftop light field. A small
// depth bias keeps the fine weave from casting stripes on itself.
const clothMaterial=linenMaterial()
const clothDepth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide,map:clothMaterial.map})
clothDepth.onBeforeCompile=shader=>{
  flutter(shader)
  shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    gl_Position.z+=.000362*gl_Position.w;
  `)
}
