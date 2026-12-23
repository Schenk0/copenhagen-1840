import {through} from '../../archway'
import {along,type Frame} from '../../geometry'
import {doorLeaf} from '../../holmen/stonework'
import {office} from '../../holmen/yard/houses'
import {face,rectangle} from '../../holmen/yard/plan'
import {shifted,sides,wall} from '../../mason'
import {course} from '../../moulding'
import {pierced} from '../../palace/masonry'
import type {YardWork} from '../../wing'
import {prop} from '../../world'
import {at} from '../garden/plan'
import {brick,eave,facade,lowRoof,oak,panes,parapet,pearl,spout,stone,tile} from './masonry'
import {across,back,canal,court,east,end,fence,front,gallery,limit,margin,recess,rooms,service,shed,side,stair,studio} from './site'
import {balcony,niche,portico,rise,spring} from './portal'
import {pavement} from './court'
import {pupils} from './pupils'
import {centre,roofs} from './roofs'
import {laundry} from './yard'
import {dispatch} from './cases'
import {gallery as classroom} from './gallery'
import {panes as rhythmWest} from './openings'

const rhythm=[-36.198,-32.043,-27.891,-23.741,-19.591,-15.441,-11.291,
  -7.435,across,-1.036,2.833,6.759,10.663,14.547,18.271]
const gate=(x:number,w:number,h:number)=>({x,w,y:-.021,h:h+.021})

function west(work:YardWork){
  const {w,f}=front
  const x=w*.5,opening=gate(x,front.gate[2],spring+rise)
  const bays=rhythmWest
  facade(work,f,w,bays.map(a=>({x:x+a,ornament:Math.abs(a)===3.875})),{gate:opening,academy:'square'})
  portico(work,f,x,front.gate[2],true)
  through(work.body,work.trim,front,spring,rise,true,oak,1)
  balcony(work)
  const rear=face(front,2)
  facade(work,rear.f,w,bays.map(a=>({x:x+a})),{gate:opening,tone:0x9c6856,academy:'court'})
  for(const u of [.381,w-.381])spout(work,rear.f,u,eave)
}

function arcades(work:YardWork){
  for(const h of [canal,service]){
    const facing=h===canal
    const {w,f}=h
    const [x,,span]=h.gate
    through(work.body,work.trim,h,2.776,1.415,false,oak)
    const bays=rhythm.map(a=>({x:facing?a-end:east-a,narrow:a===-7.435||a===-1.036}))
    facade(work,f,w,bays.sort((a,b)=>a.x-b.x),{gate:gate(x,span,4.191),tone:facing?0x946650:0xa87251})
    portico(work,f,x,span,false)
    for(const a of [-20.978,-8.156,-.173,11.771])spout(work,f,facing?a-end:east-a,eave)
    // The pair of west pavilions stands proud of the balcony wall.
    const tip=face(h,facing?3:1)
    facade(work,tip.f,side,[{x:2.762,ornament:true},{x:6.13,ornament:true}])
    const far=face(h,facing?1:3)
    facade(work,far.f,side,[{x:2.431},{x:5.997}])
    const d=facing?margin:limit
    const frame=(a:number,b:number)=>along(at(facing?b:a,d),at(facing?a:b,d))
    const turn=frame(end,recess)
    facade(work,turn,recess-end,[{x:(recess-end)*.5,ornament:true}])
    const courtFace=frame(court,studio)
    const lights=rhythm.filter(a=>a>court&&a<studio)
    const row=lights.map(a=>({x:facing?studio-a:a-court,narrow:a===-7.435||a===-1.036}))
    const axis=facing?studio-across:across-court
    facade(work,courtFace,studio-court,row.sort((a,b)=>a.x-b.x),
      {gate:gate(axis,span,4.191),tone:0x9e6d54})
    for(const u of [.297,studio-court-.297])spout(work,courtFace,u,eave)
    // Above the low garden gallery the attic runs on to the inner corner.
    const returnEnd=frame(studio,east)
    facade(work,returnEnd,east-studio,[{x:2.063},{x:5.631}],{from:2,quiet:true})
    wall(work.body.get('red'),brick,frame(back,east),0,east-back,-.04,lowRoof,.004)
  }
}

function threshold(work:YardWork,f:Frame,x:number,h:number){
  for(let i=0;i<5;i++){
    const y=h-i*h/5,n=i*.303+.253
    work.body.stone.box(0x9a8b76,f,x,y*.5,n,2.177,y,i?.312:.614)
    work.body.stone.box(stone,f,x,y-.048,n,2.254,.111,i?.344:.674)
  }
  prop(rectangle(f,x-1.08,x+1.08,.031,1.653))
}

function exhibition(work:YardWork){
  const {body}=work
  const width=(gallery.w-centre)*.5
  for(const i of [0,2]){
    const garden=i===0
    const {f}=face(gallery,i)
    const c=shifted(f,width,0),x=centre*.5
    for(const offset of [0,width+centre]){
      const end=shifted(f,offset,0)
      const bays=[1.612,width*.5,width-1.612].map(x=>({x}))
      facade(work,end,width,bays,{low:true,tone:0x985e47})
    }
    const studio=[-4.107,0,4.107].map(a=>({x:x+a,y:1.074,h:3.376,w:1.977}))
    const door=studio[garden?0:1]
    door.y=.813
    door.h=3.625
    door.w=1.723
    const balcony={x,y:5.966,w:2.291,h:3.738}
    pierced(body.get('red'),c,centre,brick,lowRoof,[...studio,balcony])
    for(const [j,o] of studio.entries()){
      if(o!==door)panes(work,c,o,1842+j)
      else{
        doorLeaf(work,c,o,.207,oak)
        threshold(work,c,o.x,o.y)
        for(const s of sides)body.stone.box(stone,c,o.x+s*.934,2.608,.09,.171,3.723,.222)
        body.stone.box(pearl,c,o.x,4.507,.077,2.101,.193,.311)
      }
    }
    panes(work,c,balcony,1849)
    for(const s of sides){
      niche(work,c,x+4.107*s)
      spout(work,c,x+6.038*s,lowRoof)
    }
    body.stone.box(0x827565,c,x,.297,-.013,centre,.711,.263)
    course(body.stone,stone,c,0,centre,5.349,[[-.21,-.019],[-.21,.17],[-.061,.177],[.016,.246],[.161,.247],[.167,-.037]])
    parapet(work,c,centre,lowRoof,true)
  }
}

function outbuildings(work:YardWork){
  office(work,rooms,{paint:0xc39c6a,bays:4,eave:7.421,rise:3.11,roof:tile,door:1})
  office(work,stair,{paint:0xb9966d,bays:1,eave:3.415,rise:1.14,one:true,door:0})
  office(work,shed,{paint:0xa78968,bays:4,eave:3.461,rise:2.518,one:true,door:1,wood:true})
  const {body,trim}=work
  for(const {f,w}of fence){
    wall(body.wood,0x684d35,f,0,w,-.02,2.871)
    const n=Math.ceil(w/.242)
    for(let i=0;i<n;i++)trim.wood.box(0x53361f,f,i*w/n,1.422,0,.027,2.914,.033)
    for(const y of [.371,2.541])body.wood.box(0x573d28,f,w*.5,y,0,w,.153,.177)
    const count=Math.ceil(w/2.662)
    for(let i=0;i<=count;i++)body.wood.box(0x493127,f,w*i/count,1.465,.018,.197,3.064,.176)
    body.wood.box(0x836044,f,w*.5,2.918,0,w+.123,.117,.323)
  }
}

export function hallExterior(work:YardWork){
  west(work)
  arcades(work)
  exhibition(work)
  roofs(work)
  classroom(work)
}

export function palace(work:YardWork){
  hallExterior(work)
  outbuildings(work)
  pavement(work)
  pupils(work)
  laundry(work)
  dispatch(work)
}
