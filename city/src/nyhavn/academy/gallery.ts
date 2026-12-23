import {random,type Frame} from '../../geometry'
import {sides} from '../../mason'
import {course} from '../../moulding'
import {beam} from '../../timbers'
import {sphere,turnings} from '../../trinity/carving'
import type {YardWork} from '../../wing'
import {frame,leaf,linen} from '../lodging/joinery'
import {studies} from './casts'
import {collection} from './collection'
import {procession,print} from './decoration'
import {blue,cream,openings,paper} from './openings'
import {ceiling,face,floor,hall,pos,room,stair as s} from './room'
import {block,staircase} from './stairs'

const {left,right,front,back}=room
const span=right-left,length=back-front
const bone=0xf5ebd7,pine=0xbb8954,elm=0x9a6e47
const wallTop=9.842

function partition(work:YardWork){
  const plaster=work.body.get('whitewash')
  const assembly=face(right,0,right,-1)
  const half=s.door*.5
  const side=(a:number,b:number,y=floor-.234)=>block(plaster,blue,right,s.left,a,b,y,ceiling)
  side(front,s.entry-half)
  side(s.entry+half,back)
  side(s.entry-half,s.entry+half,floor+3.103)
  frame(work,assembly,-s.entry,floor,s.door,3.103,cream)
  frame(work,face(s.left,0,s.left,1),s.entry,floor,s.door,3.103,cream)
  for(const z of sides){
    const hinge=s.entry+z*(half-.033)
    const door=face(right-.129,hinge,right-.293,hinge+z*.879)
    leaf(work,door,half-.015,floor+.015,3.038,0xa07b53)
  }
  block(plaster,blue,left-.257,left,front,back,floor-.218,ceiling)
  const south=face(left+.061,0,left+.061,1)
  // The door of the south cabinet is closed.
  const x=(front+back)*.5
  frame(work,south,x,floor,2.127,3.154,pine)
  for(const sign of sides){
    leaf(work,face(left+.056,x+sign*1.065,left+.056,x),1.064,floor+.016,3.112,0xa67b4c,sign===1)
  }
  course(work.body.wood,cream,south,x-1.355,x+1.355,floor+3.285,[
    [0,0],[0,.128],[.124,.137],[.167,.188],[.236,.237],[.266,.237],[.272,0]
  ])
  for(let i=0;i<25;i++)work.trim.wood.box(linen,south,x+(i-12)*.098,floor+3.378,.172,.051,.157,.058)
}

// A polished floor picks up the eastern light, with deeper colour in the
// narrow aprons around it. The main boards run down the length of the room.
function ground(work:YardWork){
  const {body}=work
  const floorboards=body.get('floorboards')
  const plate=(x:number,q:number,d:number,t:number,c:number)=>{
    floorboards.quad(c,pos(x,floor,d),pos(x,floor,t),pos(q,floor,t),pos(q,floor,d),(q-x)*.389,(t-d)*.408)
  }
  block(body.get('whitewash'),paper,left,s.left,front,back,floor-.224,floor-.027)
  plate(left,right,front,back,0xedc494)
  plate(right,s.left,s.entry-s.door/2,s.entry+s.door/2,0xdfae7b)
  for(const x of [left+.327,right-.327]){
    body.wood.box(elm,hall,x,floor-.006,-(back+front)*.5,.037,.018,length)
    for(const z of sides)body.wood.box(0x714b2d,hall,x+z*.052,floor-.009,-(back+front)*.5,.013,.022,length)
  }
}

function coffers(work:YardWork){
  const {body,trim}=work
  const plaster=body.get('whitewash')
  const cx=10,cz=7,w=span/cx,l=length/cz
  const y=ceiling-.223
  block(plaster,0xc0ad8e,left,right,front,back,ceiling,ceiling+.181)
  for(let i=0;i<=cx;i++)for(let j=0;j<=cz;j++){
    const u=left+w*i,d=front+l*j
    if(i===0)block(plaster,cream,left,right,d-.118,d+.118,y,ceiling)
    if(j===0)block(plaster,cream,u-.106,u+.106,front,back,y,ceiling)
    if(i===cx||j===cz)continue
    const a=u+w*.5,b=d+l*.5
    for(const z of sides){
      trim.wood.box(0xbd9861,hall,a,y+.045,-b+z*(l*.5-.133),w-.212,.109,.063)
      trim.wood.box(0xbd9861,hall,a+z*(w*.5-.132),y+.045,-b,.064,.109,l-.211)
    }
    block(plaster,0x849b98,u+.224,u+w-.224,d+.224,d+l-.224,ceiling-.018,ceiling)
    turnings(trim.stone,0xd1ae73,hall,a,-b,[[y+.076,0],[y+.149,.174],[y+.16,.283],[y+.207,.294]],10)
    for(let k=0;k<8;k++){
      const angle=Math.PI*k/4
      sphere(trim.stone,bone,hall,a+Math.cos(angle)*.203,y+.137,-b+Math.sin(angle)*.203,.082,5,.066)
    }
  }
}

function cornice(work:YardWork,f:Frame,width:number){
  const {body,trim}=work
  const plaster=body.get('whitewash')
  const lower=wallTop
  course(plaster,0xcfbe9c,f,0,width,lower,[
    [-.089,0],[-.089,.066],[-.037,.091],[.014,.099],[.054,.182],[.122,.182],[.125,0]
  ])
  blockBand(0xc3b598,lower+.12,lower+1.047,.048)
  course(plaster,bone,f,0,width,lower+1.046,[
    [0,0],[0,.112],[.046,.129],[.053,.168],[.115,.182],[.138,.192],[.139,0]
  ])
  course(plaster,cream,f,0,width,ceiling,[
    [-.549,0],[-.549,.081],[-.517,.127],[-.426,.176],[-.416,.222],[-.31,.284],
    [-.266,.318],[-.192,.361],[-.142,.374],[-.027,.371],[0,0]
  ])
  for(let i=0;i<width/.217;i++)
    trim.wood.box(0xc7ae79,f,(i+.5)*.217,ceiling-.391,.203,.087,.164,.161)
  function blockBand(tint:number,lo:number,hi:number,n:number){
    plaster.box(tint,f,width/2,(lo+hi)*.5,n/2,width,hi-lo,n)
  }
}

function collectionRoom(work:YardWork){
  const {body,trim}=work
  const plaster=body.get('whitewash')
  const casts=studies()
  const rnd=random(188)
  const hues=[0xc4af93,0xd6c6ab,0xc6b298,0xd2c3ad]
  for(const {study,x,d,w,l,h,angle} of collection){
    const y=floor+h,tone=hues[Math.floor(rnd()*4)]
    const horse=study==='KAS2120'
    if(horse){
      for(const s of sides){
        const t=d+s*(l*.5-.211)
        body.wood.box(0xb5905a,hall,x+.123,floor+h*.5,-t,w*.7,h-.043,.184)
        trim.wood.box(0xa77b4f,hall,x-.226,floor+h*.5,-t,.112,h-.067,.223)
        sphere(trim.wood,0xc49b64,hall,x-.318,y-.247,-t,.146,10,.126)
      }
    }else{
      body.wood.box(tone,hall,x,floor+h*.5,-d,w-.089,h-.087,l-.095)
      plaster.box(tone,hall,x,floor+h*.5,-d,w-.077,h-.103,l-.084)
    }
    body.wood.box(horse?pine:tone,hall,x,floor+.059,-d,w,.121,l)
    body.wood.box(horse?pine:tone,hall,x,y-.081,-d,w+.041,.137,l+.031)
    plaster.box(horse?paper:bone,hall,x,y-.031,-d,w+.078,.061,l+.088)
    casts.add(study,x,y-.001,d,angle)
  }
  // The fragment rests under a relief as in Købke's study. A second
  // plaster exercise lies on the bottom board, between the brackets.
  casts.add('DEP457',right-.14,floor+2.434,5.764,-Math.PI*.5,1.827)
  casts.add('KAS27',7.831,floor+.118,5.812,1.286)
  const f=face(right,5.773,right,4.773)
  course(body.wood,cream,f,-1.078,1.078,floor+2.434,[[-.141,.017],[-.121,.164],[-.073,.382],[-.007,.39],[0,0]])
  for(const z of sides){
    body.wood.box(0xb79268,f,.77*z,floor+2.237,.136,.088,.317,.231)
    trim.wood.box(0xc9ad84,f,.77*z,floor+2.313,.254,.097,.149,.173)
  }
  for(const u of [0,.329,.568]){
    const p=(a:number,y:number,n=0)=>pos(7.229+.325*y+u*.631+n,floor+y+.008,4.81-u+a+.096*y)
    const b=.453+u*.234
    beam(body.wood,u?0x624127:0x9c6e38,p(0,0),p(0,b),.373,.042,.006)
    for(const s of sides)beam(trim.wood,0x68411f,p(.171*s,0,-.026),p(.171*s,b,-.026),.019,.025,.004)
    for(const h of [.031,b-.038])beam(trim.wood,0xb88e55,p(-.167,h,-.025),p(.167,h,-.025),.018,.027,.003)
  }
  casts.finish(trim.group)
}

export function gallery(work:YardWork){
  openings(work)
  staircase(work)
  partition(work)
  ground(work)
  coffers(work)
  cornice(work,face(right,front,left,front),span)
  cornice(work,face(left,back,right,back),span)
  cornice(work,face(left,front,left,back),length)
  cornice(work,face(right,back,right,front),length)
  procession(work)
  print(work)
  collectionRoom(work)
}
