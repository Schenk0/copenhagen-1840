import type {Group} from 'three'
import {random} from '../geometry'
import type {Range} from '../christianshavn/site'
import {Works,elevation} from '../rasphus/building'
import {dormer,stack} from '../rasphus/tile'
import {wall,sides} from '../mason'
import {beam} from '../timbers'
import {loft,casement} from '../nyhavn/storehouse'
import {pierced,type Hole} from '../palace/masonry'
import {dress} from '../models'
import {canalStores,stores,arcticStores,sailYard,westHouse,office} from './site'
import {roof,hatch,sidesOf,finish,oak,soot,putty} from './joinery'

function shed(w:Works,r:Range,eave:number,rise:number,paint:number,door:number,tile:number){
  const count=Math.round(r.w/3.464)
  const rng=random(Math.round(r.face.z*512))
  for(const [side,{f,width,end}] of sidesOf(r).entries()){
    const n=end?Math.max(3,Math.round(width/3.21)):count
    const pitch=width/n,p=f.pos
    const holes:Hole[]=[]
    for(let i=0;i<n;i++){
      const load=!end&&(i===1||i%4===2||i===n-2)
      const x=(i+.5)*pitch
      if(load){
        const o={x,y:.136,w:Math.min(2.712,pitch*.755),h:Math.min(3.022,eave-.704)}
        holes.push(o)
        hatch(w,f,o,door,!side&&rng()<.381?.181+.409*rng():0)
      }else if(!end||i===1){
        const o={x,y:1.518,w:1.154,h:.995}
        holes.push(o)
        casement({body:w.main,trim:w.joinery},f,o,i+side*41,0xbda280)
      }
      if(eave>5.237){
        const o={x,y:eave-1.837,w:load?1.468:1.056,h:1.257}
        holes.push(o)
        if(load)hatch(w,f,o,door,0)
        else casement({body:w.main,trim:w.joinery},f,o,61+i+side*33,0x806950)
      }
      for(const s of sides){
        w.joinery.wood.box(soot,f,x+s*(pitch*.5-.119),eave*.5,.014,.059,eave-.088,.049)
      }
    }
    pierced(w.main.wood,f,width,paint,eave,holes)
    for(let i=0;i<=n;i++){
      const x=Math.max(.083,Math.min(width-.084,i*pitch))
      w.main.wood.box(0x573e2f,f,x,eave*.5,.047,.155,eave,.156)
      if(!end){
        beam(w.joinery.wood,oak,p(x,eave-.321,.022),p(x,eave-.177,.408),.131,.144)
        w.joinery.wood.box(soot,f,x,eave-.187,.227,.157,.109,.471)
      }
    }
    if(eave>5.237)w.main.wood.box(soot,f,width*.5,3.54,.041,width,.182,.194)
    w.main.wood.box(soot,f,width*.5,.214,.038,width,.179,.251)
    w.main.wood.box(soot,f,width*.5,eave-.184,.046,width,.239,.207)
    w.main.stone.box(0x75614f,f,width*.5,.051,.056,width,.217,.254)
    if(!end)continue
    const x=width*.5
    w.main.wood.tri(paint,p(0,eave,0),p(x,eave+rise,0),p(width,eave,0),[0,0],[x,rise],[width,0])
    for(const s of sides){
      beam(w.main.wood,soot,p((1+s)*x,eave,.084),p(x,eave+rise,.084),.152,.174)
    }
    w.main.wood.box(soot,f,x,eave+rise*.51,.054,.14,rise,.146)
    for(let j=0;j<4;j++)wall(w.joinery.wood,0x231911,f,x-.644,x+.644,eave+.394+j*.144,eave+.47+j*.144,.054)
  }
  roof(w,r,eave,rise,tile)
}

function magazine(w:Works,r:Range,eave:number,rise:number,bays:number,colour:number,hatch:number,floors=2,brick=false){
  loft({body:w.main,trim:w.joinery},{f:r.face,p:r.p,w:r.w,depth:r.depth},
    {floors,bays,eave,rise,colour,tile:brick?0x764331:0x9d5736,hatch,door:0x59604b,upperBrick:brick})
}

function porters(w:Works){
  const eave=6.844,rise=3.332,r=office
  for(const [i,{f,width,end}] of sidesOf(r).entries()){
    elevation(w,f,width,end?4:3,{id:412+i*61,eave,tone:0xd9b375,trim:putty,omit:(row,bay)=>!i&&!row&&bay===1,
      rows:[{bottom:.967,height:1.98,width:1.146},{bottom:4.08,height:1.78,width:1.1}]})
    if(!i){
      const x=width*.5
      w.main.wood.box(0x4a392e,f,x,1.671,.044,1.23,2.805,.156)
      w.main.stone.box(0x746354,f,x,.131,.223,1.578,.292,.433)
      w.main.stone.box(0xa2866c,f,x,3.106,.094,1.536,.206,.281)
      for(const s of sides){
        w.joinery.wood.box(0x465043,f,x+s*.288,1.541,.121,.524,2.376,.093)
        w.joinery.wood.box(soot,f,x+s*.618,1.661,.121,.127,2.677,.111)
      }
      dress(f)('latch',x-.086,1.336,.192)
      dormer(w,f,x,eave+.246,-.636,oak)
    }
  }
  roof(w,r,eave,rise,0x984f37,1.863)
  stack(w,r.face,r.w*.386,-r.depth*.501,eave+rise-.293)
}

export function ranges(parent:Group){
  {
    const w=new Works()
    magazine(w,sailYard[0],6.437,4.158,23,0xcc9468,19)
    shed(w,sailYard[1],3.683,3.837,0x966d50,0x573732,0x9d5137)
    shed(w,sailYard[2],4.243,4.037,0x845341,0x645541,0x83513e)
    shed(w,sailYard[3],6.013,3.673,0x966447,0x715249,0x954d35)
    shed(w,sailYard[4],3.574,3.275,0x9a4933,0x757253,0x9c5336)
    magazine(w,westHouse,6.515,4.993,8,0xd7b790,1)
    finish(parent,w,'Sejlmagerværksted',sailYard[2].face.point(55,-5.611))
  }
  {
    const w=new Works()
    shed(w,stores[0],6.471,4.32,0x825640,0x4a473b,0x874631)
    magazine(w,stores[1],8.74,4.537,10,0xc0ad8e,5,3)
    shed(w,stores[2],3.9,3.461,0x825a42,0x8c4334,0x724334)
    finish(parent,w,'Materialskurene',stores[0].face.point(11.917,-3.417))
  }
  {
    const w=new Works()
    shed(w,canalStores[0],4.23,4.219,0x704937,0x695746,0x985e3f)
    shed(w,canalStores[1],3.687,3.335,0x974736,0x6a483d,0x774938)
    shed(w,canalStores[2],4.831,4.428,0x7d5f48,0x5c513f,0x825038)
    magazine(w,arcticStores[0],9.471,7.36,8,0xc7ab83,2,3,true)
    porters(w)
    shed(w,arcticStores[2],3.938,3.992,0x85543f,0x526056,0x9c5338)
    finish(parent,w,'Pakhusene ved Canalen',office.face.point(6,-3.727))
  }
}
