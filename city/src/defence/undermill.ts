import {type Frame,type P,type V,along,frame,random} from '../geometry'
import {arch,archFace,cornice,sash,shifted,sides,wall} from '../mason'
import {course,rod} from '../moulding'
import {ring} from '../timbers'
import type {YardWork} from '../wing'
import {deck} from './site'

const plinth=0x817364,lime=0xd4c19b,iron=0x37302b,ash=0x614738
const eaves=deck+5.693
export const platform=eaves+.263
export const width=11.928

export function face(f:Frame,i:number){
  const a=i*Math.PI*.5
  return frame(f.point(0,0),f.dx*Math.cos(a)+f.dz*Math.sin(a),f.dz*Math.cos(a)-f.dx*Math.sin(a))
}

export function plank(work:YardWork,f:Frame,base:number,w:number,h:number,colour:number){
  const {body,trim}=work
  const n=Math.ceil(w/.21)
  body.wood.box(0x34271e,f,0,base+h/2,.017,w,h,.014)
  for(let i=0;i<n;i++)body.wood.box(colour,f,(i+.5-n/2)*w/n,base+h/2,.041,w/n-.006,h,.049)
  for(const s of sides){
    body.wood.box(ash,f,s*(w/2+.058),base+.5*h,.071,.149,h+.118,.183)
    for(const y of [.137,.857]){
      const u=w*.5*s
      trim.iron.box(iron,f,u*.594,base+y*h,.086,w*.435,.073,.035)
      trim.iron.box(iron,f,u*.937,base+y*h,.103,.071,.144,.048)
      rod(trim.iron,iron,f.pos(u,base+y*h-.087,.147),f.pos(u,base+y*h+.096,.147),.028,7)
      for(const d of [.26,.65,.812])rod(trim.iron,iron,f.pos(u*d,base+y*h,.09),f.pos(u*d,base+y*h,.121),.019,5)
    }
  }
  body.wood.box(ash,f,0,base+h+.047,.063,w+.29,.147,.162)
  trim.wood.box(0x4f372d,f,0,base+h/2,.066,.059,h,.043)
  trim.iron.box(iron,f,-.098,base+1.04,.086,.129,.117,.077)
  ring(trim.iron,iron,f,-.098,base+.962,.159,.079,.014)
}

function door(work:YardWork,f:Frame,colour:number){
  const {body}=work
  const sill=deck+.081
  const archway=archFace(f,0,sill+2.442,1.281,.479)
  arch(body.stone,0xad8d70,archway,.018,.261,0,.129,11,1)
  for(let i=0;i<20;i++){
    const a=i*Math.PI/20,b=(i+1)*Math.PI/20
    body.wood.tri(colour,f.pos(0,sill+2.442,.05),archway(a,0,.05),archway(b,0,.05))
  }
  for(const s of sides){
    body.stone.box(0xbdaa8e,f,s*1.424,sill+1.211,.047,.259,2.452,.17)
    body.stone.box(plinth,f,s*1.404,sill+.174,.103,.307,.36,.276)
  }
  plank(work,f,sill,2.357,2.44,colour)
  body.stone.box(0x8c8275,f,0,deck+.022,.093,2.57,.14,.591)
}

const tones=[0x4e5243,0x6d3329,0x494138,0x615049,0x425148,0,0x444635,0x4c3f33,0,0x693d31]
export function storey(work:YardWork,axis:Frame,id:number){
  const {body,trim}=work
  const r=random(id+981)
  const half=width/2
  const colour=tones[id]
  const dress=id===0||id===2||id===6?'render':id===4||id===9?'straw':'red'
  const tint=dress==='render'?(id===2?0xc0ad8e:0xd9c999):0xebc99e
  const base=body.get(dress)
  for(let i=0;i<4;i++){
    const f=shifted(face(axis,i),0,half)
    const doorHere=i%2===0
    body.stone.box(plinth,f,0,deck+.174,-.108,width+.092,.412,.311)
    course(body.stone,0x9a8b7b,f,-half,half,deck,[[.259,.067],[.329,.087],[.425,.04],[.441,0]])
    for(let j=0;j<5;j++){
      const left=-half+j*(width/5),right=left+width/5
      const x=(left+right)*.5
      if(j===2&&doorHere){
        wall(base,tint,f,left,right,deck+.267,deck+3.475)
        door(work,f,colour)
      }else if(j===2||j%2){
        wall(base,tint,f,left,right,deck+.267,deck+3.475)
      }else{
        const low=deck+1.249,high=low+1.254
        wall(base,tint,f,left,right,deck+.267,low)
        wall(base,tint,f,left,right,high,deck+3.475)
        wall(base,tint,f,left,x-.471,low,high)
        wall(base,tint,f,x+.471,right,low,high)
        sash(body,trim,f,{x,y:low,width:.942,h:high-low,id:981+i*3+j,frame:ash})
      }
      const y=deck+3.668
      if((j+id)%2===0||doorHere&&j===2){
        wall(base,tint,f,left,right,deck+3.475,y)
        wall(base,tint,f,left,right,y+.899,eaves)
        wall(base,tint,f,left,x-.365,y,y+.899)
        wall(base,tint,f,x+.365,right,y,y+.899)
        sash(body,trim,f,{x,y,width:.73,h:.899,id:682-i*17+j,frame:0xb6a688})
      }else wall(base,tint,f,left,right,deck+3.475,eaves)
      if(j===1||j===3){
        const h=deck+3.156+.14*r()
        trim.iron.box(iron,f,x,h,.04,.067,.634,.046)
        trim.iron.box(iron,f,x,h,.055,.29,.082,.05)
      }
    }
    cornice(body,shifted(f,-half,0),width,eaves,lime)
  }
  body.wood.box(0x372b23,axis,0,eaves-.053,0,width,.19,width)
}

export function gallery(work:YardWork,axis:Frame,octagonal=false){
  const {body,trim}=work
  const slats=body.wood,oak=0x765741
  const point=(a:number,r:number):P=>axis.point(r*Math.sin(a),r*Math.cos(a))
  for(let i=0;i<16;i++){
    const a=Math.PI*i/8,b=a+Math.PI/8
    const l=point(a,8.589),r=point(b,8.589)
    const edge=along(l,r)
    const w=2*8.589*Math.sin(Math.PI/16)
    const board=(angle:number,r:number,y:number):V=>{
      const [x,z]=point(angle,r)
      return [x,y,z]
    }
    for(const y of [platform-.261,platform]){
      slats.quad(0x49372a,board(a,4.466,y),board(a,8.589,y),board(b,8.589,y),board(b,4.466,y))
    }
    slats.box(oak,edge,w*.5,platform-.086,.034,w+.038,.27,.112)
    const radius=octagonal?5.908/Math.cos((i%2)*Math.PI/8):width*.5/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)))
    const [x,z]=point(a,radius-.16)
    const [u,n]=point(a,8.391)
    const rise=platform-.255
    if(radius<8.11&&i%8!==0){
      rod(slats,0x493426,[x,deck+2.184,z],[u,rise,n],.139,4)
      rod(slats,0x73503a,[x,rise,z],[u,rise,n],.147,5)
    }
    for(const s of [0,.5]){
      const t=w*s
      slats.box(0x684938,edge,t,platform+.43,.046,.115,1.321,.14)
      trim.iron.box(iron,edge,t,platform-.047,.126,.093,.141,.029)
      trim.iron.box(iron,edge,t,platform+1.04,.034,.152,.057,.168)
    }
    for(const y of [.226,.638,.986])slats.box(y>.9?0xa28567:oak,edge,w*.5,platform+y,.075,w+.069,.079,.093)
  }
}
