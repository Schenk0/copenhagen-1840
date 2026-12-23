import * as T from 'three'
import {breezeShader,windTime} from '../../breeze'
import type {Frame,P,V} from '../../geometry'
import {texture} from '../../surfaces'
import linen from '../../../assets/details/rough_linen.webp'
import weave from '../../../assets/details/rough_linen-n.webp'

const {cos,sin,PI}=Math
const TAU=2*PI
const fabric=new T.MeshStandardMaterial({
  vertexColors:true,side:T.DoubleSide,map:texture(linen,true),normalMap:texture(weave),
  roughness:.851,normalScale:new T.Vector2(.351,.351)
})
fabric.onBeforeCompile=shader=>{
  shader.uniforms.windTime=windTime
  shader.vertexShader=breezeShader+'attribute vec2 hems; varying float pattern;\n'+shader.vertexShader
    .replace('#include <begin_vertex>',`
      #include <begin_vertex>
      pattern=hems.x;
      float air=windAt(position);
      float drift=.71+.3*sin(1.913*windTime+position.y*4.44-position.z*1.621);
      transformed+=hems.y*drift*air*vec3(.039,.006,-.013);
    `)
  shader.fragmentShader='varying float pattern;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      float fibre=texture2D(map,vMapUv).g;
      vec2 uv=vMapUv;
      diffuseColor.rgb*=clamp(.431+.873*fibre,.62,1.31);
      if(pattern>.5){
        float space=pattern>1.5?.036:.116;
        vec2 line=abs(fract(uv/space)-.5);
        vec2 margin=clamp(fwidth(uv)/space,.007,.5);
        vec2 narrow=1.-smoothstep(.032-margin,.032+margin,line);
        vec2 wide=1.-smoothstep(.083-margin,.083+margin,line);
        vec2 check=vec2(1.)-.67*wide-.18*narrow;
        float weave=pattern>1.5?check.x:check.x*check.y;
        vec3 dye=pattern>1.5?vec3(.086,.119,.16):vec3(.412,.051,.035);
        diffuseColor.rgb*=mix(dye,vec3(1.),weave);
      }
    `)
}

type Cloth=(u:number,v:number)=>V
const tone=new T.Color()

// Share indexed vertices along the folds. Tablecloths and the linen
// pelmet can catch a draught without giving the upholstery the same motion.
export class Textiles {
  private xyz:number[]=[]
  private uv:number[]=[]
  private rgb:number[]=[]
  private hems:number[]=[]
  private faces:number[]=[]
  patch(c:number,cols:number,rows:number,[w,h]:P,point:Cloth,pattern=0,loose=0){
    tone.setHex(c)
    for(let i=0;i<=rows;i++){
      for(let j=0;j<=cols;j++){
        const u=j/cols,v=i/rows
        const n=this.xyz.length/3,m=n-cols-1
        this.xyz.push(...point(u,v))
        this.uv.push(u*w,v*h)
        this.rgb.push(tone.r,tone.g,tone.b)
        this.hems.push(pattern,loose*v*v)
        if(i&&j)this.faces.push(m-1,n-1,n,m-1,n,m)
      }
    }
  }
  cushion(c:number,f:Frame,x:number,y:number,n:number,w:number,h:number,d:number,tilt=0,pattern=0){
    const power=(v:number)=>Math.sign(v)*Math.pow(Math.abs(v),.476)
    this.patch(c,38,21,[w*2+d*2,d+h],(u,v)=>{
      const a=u*TAU,b=(v-.5)*PI
      const t=power(cos(b))
      const q=power(cos(a))*t,r=power(sin(a))*t
      const depth=r*d*.5,high=power(sin(b))*h*.5
      const creases=t*t*.008*(sin(4*a+12.1*b)+.232*cos(12*a-11*b))
      return f.pos(x+q*w*.5,y+high*cos(tilt)-depth*sin(tilt)+creases,
        n+depth*cos(tilt)+high*sin(tilt))
    },pattern)
  }
  finish(parent:T.Group){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.rgb,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    g.setAttribute('hems',new T.Float32BufferAttribute(this.hems,2))
    g.setIndex(this.faces)
    g.computeVertexNormals()
    const mesh=new T.Mesh(g,fabric)
    mesh.name='Fløjl og lærred'
    mesh.castShadow=mesh.receiveShadow=true
    parent.add(mesh)
  }
}
