import {DoubleSide,MeshBasicMaterial} from 'three'
import {type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {type Chapel,cream,grey,pier,plaster} from '../latin/craft'
import {archTop,fold,mould,pointed} from '../trinity/carving'
import {base,eave} from './site'

export const oil=0xd4b990,shadow=0xb69b77,drab=0xd3c09d,ashlar=0xbca88e
export const red=0x9a4a30,pine=0x594638,verdigris=0x557268

export function source(w:Chapel,name:string){
  const lights=w.windows.mesh(w.body.group,new MeshBasicMaterial({side:DoubleSide,vertexColors:true}),false)
  if(lights){
    lights.name=name
    lights.visible=false
  }
}

export function infill(w:Chapel,f:Frame,a:number,b:number,y:number,top:number,depth:number,paint=oil){
  if(b<=a||y>=top)return
  const p=f.pos
  pier(w.body.get('render'),paint,f,a,b,y,top,-depth*.5,depth)
  w.body.get('whitewash').quad(plaster,p(a,y,-depth-.007),p(a,top,-depth-.007),p(b,top,-depth-.007),p(b,y,-depth-.007))
}

type Light={u:number;low:number;r:number;spring:number;rise:number;depth:number;cap:number;blind?:boolean;ward?:boolean}
function panes(w:Chapel,f:Frame,{u,low,r,spring:y,rise,blind,ward}:Light,z:number){
  const {body,trim,fine}=w,head=pointed(f,u,y,r,rise)
  const p=f.pos,rows=Math.round((y-low)/(ward?.246:.337)),cols=ward?6:8
  const fixed=blind?body.get('render'):body.get('crownGlass')
  for(const b of blind?[fixed]:[fixed,w.windows]){
    const c=blind?shadow:b===fixed?0xd4ddda:0xffffff
    b.quad(c,p(u-r,low,z),p(u-r,y,z),p(u+r,y,z),p(u+r,low,z),cols,rows)
    for(let i=0;i<18;i++){
      const a=i/9-1,d=(i+1)/9-1,v=head(a,0,z),e=head(d,0,z)
      b.tri(c,p(u,y,z),v,e,[cols*.5,0],[(a+1)*cols*.5,3*(v[1]-y)],[(d+1)*cols*.5,3*(e[1]-y)])
    }
  }
  if(blind)return
  const paint=ward?0x746352:0x493d31
  for(let i=0;i<=cols;i++){
    const a=2*i/cols-1,high=y+rise*Math.sqrt(Math.max(0,1-a*a))
    const main=i===0||i===cols||i===cols/2
    const width=main?.061:.014,b=main?trim:fine
    b.iron.box(paint,f,u+r*a,(low+high)*.5,z+.012,width,high-low,width*1.531)
  }
  for(let i=0;i<=rows;i++){
    const main=i%4===0||i===rows
    const width=main?.048:.014,b=main?trim:fine
    b.iron.box(paint,f,u,low+(y-low)*i/rows,z+.021,2*r+.027,width,width*1.331)
  }
  const arms=ward?2:4
  for(let i=1;i<arms;i++){
    const level=i/arms,w=Math.sqrt(1-level*level)
    fine.iron.box(paint,f,u,y+level*rise,z+.016,2*r*w,.018,.036)
  }
  if(!ward)for(const s of sides){
    rod(trim.iron,paint,p(u,y,z),p(u+s*.707*r,y+.707*rise,z),.023)
    for(let i=0;i<4;i++){
      const h=low+(i+.5)*(y-low)/4
      trim.iron.box(0x443832,f,u+s*r*.497,h,z-.034,.034,(y-low)*.251,.037)
      fine.iron.box(0x443832,f,u+s*r*.497,h-.097,z-.076,.109,.233,.047)
    }
  }
}

export function rounded(w:Chapel,f:Frame,o:Light){
  const {u,low,r,spring:y,rise,depth,cap,ward}=o
  const {body,trim}=w
  const z=ward?-.177:-.267,d=ward?.153:.222
  const shape=pointed(f,u,y,r,rise)
  const outside=pointed(f,u,y,r+d,rise+d)
  const wall=body.get('render'),lime=body.get('whitewash')
  archTop(wall,oil,outside,0,cap,18)
  archTop(lime,plaster,outside,-depth-.007,cap,18)
  const bevel:P[]=[[d+.066,-.019],[d+.061,.063],[d-.026,.072],[d-.037,.026],[d-.062,-.037],[.068,-.122],[.028,z],[0,z]]
  const rebate:P[]=[[0,z],[.028,z-.061],[d-.018,-depth+.107],[d,-depth-.007],[d+.022,-depth-.009]]
  for(const [b,c,line] of [[body.stone,drab,bevel],[lime,cream,rebate]] as const){
    mould(b,c,shape,line,18)
    for(const s of sides)fold(b,c,f,u+s*r,low,y,line.map(([x,n])=>[x*s,n]))
  }
  const ledge=ward?.079:.132
  body.stone.box(grey,f,u,low-ledge*.5,-depth*.461,2*(r+d)+.121,ledge,depth+.263)
  trim.stone.box(ashlar,f,u,low-.102,.101,2*(r+d)+.251,.072,.297)
  panes(w,f,o,z)
}

export function bay(w:Chapel,f:Frame,a:number,b:number,o:Light,door?:number){
  const {u,low,r,depth,cap}=o
  const size=r+(o.ward?.153:.222)
  infill(w,f,a,u-size,-.083,cap,depth)
  infill(w,f,u+size,b,-.083,cap,depth)
  if(door){
    for(const s of sides){
      const x=u+s*door,v=u+s*size
      infill(w,f,Math.min(x,v),Math.max(x,v),-.083,low,depth)
    }
    const arch=pointed(f,u,2.833,door,door)
    archTop(w.body.get('whitewash'),plaster,arch,-depth-.007,low)
    archTop(w.body.get('render'),oil,arch,0,low)
    mould(w.body.get('whitewash'),cream,arch,[[0,-depth],[0,0]])
    for(const s of sides)fold(w.body.get('whitewash'),cream,f,u+s*door,base,2.833,[[0,-depth],[0,.007]])
  }else infill(w,f,u-size,u+size,-.083,low,depth)
  rounded(w,f,o)
}

export function naveLight(u:number,low:number,depth:number,blind=false,r=1.179):Light{
  return {u,low,r,spring:11.726,rise:r,depth,cap:eave+.279,blind}
}
