import * as T from 'three'
import {along,type Batch,type Frame,type V} from '../geometry'
import type {Work} from '../mason'
import {rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {bay,entry,f,head,pt,sill} from './plan'

const {cos,sin,PI}=Math
const tau=2*PI
const brass=0xd4a45f,strap=0x504337
export const cream=0xe6cf9e,ochre=0xc99758,umber=0x884a2b,slate=0x486465

// Local x runs along the counter towards the back of the shop.
export function facing(u:number,n:number,turn=0){
  return along(pt(u,n),pt(u+sin(turn),n-cos(turn)))
}

// Uneven knife cuts, a thin dry rind and lighter freshly exposed faces.
// The same section, with a shallower bevel, forms the cutting board.
export function slab(b:Batch,g:Frame,x:number,y:number,n:number,w:number,h:number,d:number,
  colour:number,turn:number,bevel=.007){
  const c=cos(turn),s=sin(turn)
  const ring=(inset:number,height:number)=>{
    const a=w/2-inset,t=d/2-inset
    const at=(u:number,z:number)=>g.pos(x+c*u+s*z,y+height,n+c*z-s*u)
    return [at(-a,-t+bevel),at(-a+bevel*1.6,-t),at(a-bevel,-t),at(a,-t+bevel),
      at(a,t-bevel*1.4),at(a-bevel,t),at(-a+bevel,t),at(-a,t-bevel*1.7)]
  }
  const base=ring(.001,0),edge=ring(0,h-bevel*.7),face=ring(bevel*.77,h)
  for(let i=0;i<8;i++){
    const j=(i+1)%8
    b.quad(colour-(i%2?0:0x100b06),base[i],base[j],edge[j],edge[i])
    b.quad(colour+0x0b0906,edge[i],edge[j],face[j],face[i])
    if(i>0&&i<7)b.tri(colour,face[0],face[i],face[j])
  }
}

// The soft soap has a low hollow near one side and folded ridges where
// a measure was taken from the tub. It stays slightly up the stave ends.
function paste(b:Batch,g:Frame,y:number,r:number,count:number){
  const point=(i:number,j:number):V=>{
    const a=tau*i/count,t=j/7
    const x=t*cos(a),z=t*sin(a),d=Math.hypot(x-.28,z+.21)
    const fold=sin(d*16+1.6*z+.44*sin(9*x+2*z))*(.044+.011*sin(10*z))
    const h=.029*t+.077*t**6+.017*cos(11*x+6*z)+fold-.139*Math.exp(-10*d*d)
    return g.pos(x*r,y+h*r,z*r)
  }
  for(let i=0;i<count;i++)for(let j=0;j<7;j++){
    const a=point(i,j),b0=point(i,j+1),c=point(i+1,j+1),d=point(i+1,j)
    const slope=(b0[1]-a[1])/r
    const tone=slope>.053?0xc1aa50:slope<-.026?0x94732d:0xafa03a
    b.tri(tone,a,b0,c)
    if(j)b.tri(tone,a,c,d)
  }
}

type Cover='open'|'lid'|'pail'
export function tub({wood,iron}:Work,g:Frame,y:number,r:number,h:number,tone:number,cover:Cover='lid'){
  const open=cover==='open',count=open||r>.22?20:r>.17?14:12
  const p=g.pos,top=y+h
  const bottom=r*(cover==='pail'?.819:.905)
  const grain=[0,0x100a09,-0x120e08,-0x090501,0x140e08,-0x050907,0x080704]
  for(let i=0;i<count;i++){
    const at=(j:number,t:number,w:number)=>p(w*cos(tau*j/count),t,w*sin(tau*j/count))
    const j=i+1,c=tone+grain[i%grain.length],lip=top+.0018*sin(5.47*i)
    const a=at(i,y,bottom),b=at(j,y,bottom),d=at(j,lip,r),e=at(i,lip,r)
    wood.quad(c,a,b,d,e)
    wood.quad(0x5e3d25,a,e,at(i+.024,lip,r+.0006),at(i+.024,y,bottom+.0006))
    if(open){
      const m=at(i,lip,r*.923),q=at(j,lip,r*.923)
      wood.quad(0xe1b575,e,d,q,m)
      wood.quad(0x936134,m,q,at(j,top-.084,r*.895),at(i,top-.084,r*.895))
    }
  }
  for(const t of r>.22?[.11,.253,.783,.912]:[.121,.791]){
    const at=y+h*t,w=bottom+t*(r-bottom),band=.081*h
    const rim=w+.003,edge=rim+.081*(r-bottom)
    if(open)turnings(iron,strap,g,0,0,[[at,w-.001],[at,rim],[at+band,edge],[at+band,edge-.005]],count)
    else if(r>.22)turnings(iron,strap,g,0,0,[[at,rim],[at+band,edge],[at+band,edge-.005]],count)
    else turnings(iron,strap,g,0,0,[[at,rim],[at+band,edge]],count)
    if(open||r>.22)for(const i of [1,6,9,13]){
      const a=(i+.5)*tau/count
      rod(iron,brass,p(w*.947*cos(a),at+band/2,w*.947*sin(a)),
        p(w*cos(a),at+band/2,w*sin(a)),.004,5)
    }
  }
  if(open){
    paste(iron,g,top-.042,r*.925,count*2)
    return
  }
  // Board ends cut to the lid and cleated crosswise.
  const lid=r*1.008
  turnings(wood,tone+0x100b06,g,0,0,[[top-.006,lid],[top+.008,lid],[top+.008,0]],count)
  for(const s of [-1,1]){
    wood.box(0x704627,g,0,top+.008,s*lid*.337,lid*1.825,.002,.003)
    if(cover==='lid')wood.box(tone,g,s*r*.379,top+.016,0,r*.213,.017,r*1.56)
  }
  if(cover==='pail'){
    const handle=(a:number)=>p(1.039*r*cos(a),y+h*.841+r*sin(a),.019*sin(a))
    for(let i=0;i<10;i++)rod(iron,strap,handle(i*PI/10),handle((i+1)*PI/10),.004,4)
    rod(wood,0x89532a,handle(.415*PI),handle(.585*PI),.011)
    for(const s of [-1,1])iron.box(strap,g,s*r,y+h*.836,0,.017,.024,.021)
  }
}

type Section=[height:number,radius:number,colour:number,offset?:number,tilt?:number]
type Form='pot'|'tied'|'jug'|'bowl'

// Project the actual pair of high windows into the glaze. The cellar
// receives a diffuse light field, so the small panes need a sharper glint.
function glaze(){
  const m=new T.MeshStandardMaterial({roughness:.183,metalness:.104,vertexColors:true,side:T.DoubleSide})
  m.onBeforeCompile=shader=>{
    shader.uniforms.cellarFrame={value:new T.Vector4(f.x,f.z,f.dx,f.dz)}
    shader.uniforms.openings={value:new T.Vector4(1.5*bay,2.5*bay,(sill+head)*.5,entry.x)}
    shader.fragmentShader='uniform vec4 cellarFrame, openings;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        vec3 shine=reflect(normalize(-vViewPosition),normal)*mat3(viewMatrix);
        vec3 pointInShop=cameraPosition-vViewPosition*mat3(viewMatrix);
        vec2 axis=cellarFrame.zw,front=vec2(axis.y,-axis.x);
        float facing=dot(shine.xz,front);
        float distToGlass=(-.132-dot(pointInShop.xz-cellarFrame.xy,front))/max(.065,facing);
        vec3 hit=pointInShop+distToGlass*shine;
        float along=dot(hit.xz-cellarFrame.xy,axis);
        float horizontal=min(abs(along-openings.x),abs(along-openings.y));
        float vertical=abs(hit.y-openings.z);
        // Stock under the shelf overhang catches a duller, broader glint
        // than the polished balance and pots out on the counter.
        float cabinet=smoothstep(openings.y,openings.y+1.79,dot(pointInShop.xz-cellarFrame.xy,axis));
        float blur=clamp(.056+.038*distToGlass+.122*cabinet,.074,.422);
        float panes=(1.-smoothstep(.565-blur,.565+blur,horizontal))*
                    (1.-smoothstep(.367-blur,.367+blur,vertical));
        float rail=min(vertical,min(horizontal,abs(horizontal-.304)));
        float bars=.55+.45*smoothstep(.002,.04+blur*.5,rail);
        float door=(1.-smoothstep(.384,.661,abs(along-openings.w)))*
                   (1.-smoothstep(.784,1.159,abs(hit.y+.12)));
        float flash=(panes*bars+.49*door)*smoothstep(.1,.42,facing);
        outgoingLight+=flash*mix(1.,.43,cabinet)*vec3(.098,.107,.112);
        #include <opaque_fragment>
      `)
  }
  return m
}

// One smooth, indexed surface for the polished pans and all the pottery.
// Adjacent rings share normals along a curve. A lip starts a fresh profile.
export class Wares{
  private xyz:number[]=[]
  private colour:number[]=[]
  private indices:number[]=[]

  turn(g:Frame,x:number,n:number,rows:Section[],count:number){
    const dye=new T.Color()
    let prev=0
    for(const [j,[y,r,c,offset=0,tilt=0]] of rows.entries()){
      const start=this.xyz.length/3,dx=cos(tilt),dy=sin(tilt)
      for(let i=0;i<(r?count:1);i++){
        const a=tau*i/count,u=r*cos(a)
        this.xyz.push(...g.pos(x+offset+dx*u,y+dy*u,n+r*sin(a)))
        dye.setHex(c).multiplyScalar(1+.036*sin(5*a+7*y)+.024*cos(3*a+5*j))
        this.colour.push(dye.r,dye.g,dye.b)
      }
      if(j)for(let i=0;i<count;i++){
        const k=(i+1)%count,base=rows[j-1][1]
        if(base)this.indices.push(prev+i,prev+k,r?start+i:start)
        if(r)this.indices.push(start+i,base?prev+k:prev,start+k)
      }
      prev=start
    }
  }

  crock(b:Work,g:Frame,y:number,r:number,h:number,body:number,trim:number,form:Form='pot'){
    const count=r<.1?14:form==='tied'?16:18
    const turn=(rows:Section[])=>this.turn(g,0,0,rows.map(([t,w,c])=>[y+t*h,r*w,c]),count)
    if(form==='bowl'){
      turn([[0,.53,body],[.134,.535,body],[.212,.621,body],[.523,.876,body],[.902,1,body],
        [.972,1,trim],[1,.949,trim],[.812,.861,body],[.461,.65,body],[.272,0,body]])
      return
    }
    if(form==='jug'){
      turn([[0,.688,body],[.058,.739,body],[.127,.762,body],[.34,1,body],[.552,.924,body],
        [.659,.701,body],[.712,.417,trim],[.757,.321,trim],[.894,.292,body],
        [.922,.372,body],[.963,.361,trim],[.967,.257,trim],[.905,.248,body]])
      turnings(b.wood,0xad8151,g,0,0,[[y+h*.903,r*.244],[y+h,r*.257],[y+h,0]],10)
      // Sweep each section normal to the handle's curve, flaring into the neck.
      const grip:Section[]=[]
      for(let i=0;i<=8;i++){
        const c=cos(i*PI/8),s=sin(i*PI/8)
        const x=r*(.251+.819*s+.292*(1-c)),height=y+h*(.651+.198*c)
        const tilt=Math.atan2(-r*(.819*c+.292*s),-.198*h*s)
        grip.push([height,r*(.106+.024*c**4),body,x,tilt])
      }
      this.turn(g,0,0,grip,6)
      return
    }
    const tied=form==='tied'
    turn([[0,.693,body],[.042,.715,body],[.084,.69,body],[.192,.852,body],
      [.385,1,body],[.53,.975,body],[.623,.891,body],[.713,.678,body],[.796,.656,body]])
    if(tied){
      const at=(i:number,t:number,w:number)=>{
        const a=i*PI/12,q=r*(w+(t<.76?.049:.016)*sin(9*a))
        return g.pos(q*cos(a),y+h*(t+(t<.76?.029*cos(7*a):0)),q*sin(a))
      }
      for(let i=0;i<24;i++){
        const j=i+1,c=i%4===0?0xcbb78c:0xedddbc
        b.wood.quad(c,at(i,.643,1.04),at(i,.755,.804),at(j,.755,.804),at(j,.643,1.04))
        b.wood.quad(c,at(i,.755,.804),at(i,.799,.701),at(j,.799,.701),at(j,.755,.804))
        b.wood.quad(c,at(i,.799,.701),at(i,.937,.757),at(j,.937,.757),at(j,.799,.701))
        b.wood.tri(c,at(i,.937,.757),at(j,.937,.757),g.pos(0,y+h*.969,0))
      }
      turnings(b.wood,0x90633c,g,0,0,[[y+h*.789,r*.746],[y+h*.819,r*.735]],18)
    }else{
      turn([[.784,.648,trim],[.807,.786,trim],[.854,.771,trim],[.857,.711,body]])
      turn([[.854,.748,body],[.88,.722,body],[.919,.405,body],[.924,0,body]])
      this.turn(g,0,0,[[y+h*.919,r*.106,trim],[y+h*.964,r*.186,trim],[y+h,0,trim]],10)
      turn([[.513,.985,trim],[.536,.976,trim]])
    }
  }

  finish(b:Work){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.colour,3))
    g.setIndex(this.indices)
    g.computeVertexNormals()
    const mesh=new T.Mesh(g,glaze())
    mesh.name='Sæbekælderen · glaseret lertøj og vægtskåle'
    mesh.castShadow=mesh.receiveShadow=true
    b.group.add(mesh)
  }
}
