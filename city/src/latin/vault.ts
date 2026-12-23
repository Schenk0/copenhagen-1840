import {type P} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {type Chapel,coffer,cream,ivory,light,plaster,shadow} from './craft'
import {altarBay,apseHeight,axis,barrel,eastAisle,face,inner,nave,pos,rear,spring,stair} from './site'

const coffers:P[]=[[0,0],[.053,0],[.067,.041],[.086,.041],[.111,.149],[.152,.167],[.169,.234]]
const ivoryEdge:P[]=[[0,0],[.079,.004],[.135,.098],[.213,.12]]

function barrelVault(w:Chapel){
  const {body,trim}=w
  const p=body.get('whitewash')
  function run(start:number,length:number,n:number,m:number,r:number,h:number,lights:boolean){
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const gap=lights&&(Math.abs(i-5.5)<1||Math.abs(i-13.5)<1||Math.abs(i-21.5)<1)&&Math.abs(j-8.5)<1
      const at=(u:number,v:number,z:number)=>{
        const a=Math.PI*(j+v)/m
        return pos(start+(i+u)*length/n,h+(r+z)*Math.sin(a),(r+z)*Math.cos(a))
      }
      if(gap){
        for(const [a,b] of [[0,0],[0,1],[1,1],[1,0]]){
          const right=a===b
          const end=right?1-a:a,edge=right?b:1-b
          if(right&&j+b===9||!right&&[6,14,22].includes(i+a))continue
          const v=at(a,b,0),d=at(end,edge,0)
          p.quad(plaster,v,d,[d[0],25.846,d[2]],[v[0],25.846,v[2]])
          rod(trim.stone,cream,v,d,.092,7)
        }
        continue
      }
      coffer(p,ivory,at,lights?coffers:ivoryEdge,lights?shadow:plaster)
    }
  }
  run(nave,altarBay-nave,28,18,inner,spring,true)
  run(altarBay,rear-altarBay,5,16,eastAisle,apseHeight,false)
  run(stair,nave-stair,4,12,6.807,spring-.61,false)
  const border=(x:number,offset:number,r:number,h:number)=>{
    for(let i=0;i<36;i++){
      const q=(j:number,t:number,y:number,d:number)=>{
        const a=j*Math.PI/36
        return pos(x+d,y+t*Math.sin(a),t*Math.cos(a))
      }
      p.quad(plaster,q(i,r,h,0),q(i,barrel+.176,spring+.094,0),q(i+1,barrel+.176,spring+.094,0),q(i+1,r,h,0))
      rod(trim.stone,light,q(i,r,h,offset),q(i+1,r,h,offset),.131,8)
      rod(trim.stone,cream,q(i,barrel-.186,spring,offset),q(i+1,barrel-.186,spring,offset),.073,6)
    }
  }
  border(nave,.018,6.79,spring-.61)
  border(altarBay,-.024,eastAisle,apseHeight)
  p.box(shadow,axis,stair,16.681,0,.316,13.114,13.644)
}

function conch(w:Chapel){
  const {body,trim}=w
  const plasterwork=body.get('whitewash')
  const at=(longitude:number,latitude:number,relief=0)=>{
    const a=longitude*Math.PI,b=latitude*Math.PI*.5,r=eastAisle-relief
    return pos(rear+r*Math.cos(b)*Math.sin(a),apseHeight+r*Math.sin(b),r*Math.cos(b)*Math.cos(a))
  }
  const span=28,rows=14
  for(let i=0;i<span;i++){
    for(let j=0;j<rows;j++){
      const a=i/span,b=j/rows,c=(i+1)/span,d=(j+1)/rows
      plasterwork.quad((i+j)%2===0?plaster:shadow,at(a,b),at(a,d),at(c,d),at(c,b))
      const rising=(i+j)%2===0
      const h=rising?b:d,g=rising?d:b
      const p=at(a,h,.037),q=at(c,g,.037)
      rod(trim.stone,light,p,q,.063,6)
    }
    const a=i/span,d=(i+1)/span
    rod(body.stone,cream,at(a,0,.04),at(d,0,.04),.123,8)
    const p=at(a,0),q=at(d,0)
    plasterwork.quad(plaster,[p[0],.606,p[2]],p,q,[q[0],.606,q[2]],.288,4.511)
  }
  for(const s of sides){
    const f=face(altarBay,s*eastAisle,-s,0)
    const from=s>0?altarBay-rear:0,to=s>0?0:rear-altarBay
    course(body.stone,cream,f,from,to,apseHeight,[[-.279,0],[-.263,.133],[-.082,.159],[-.019,.289],[.08,.291],[.112,-.023]])
  }
}

export function vault(w:Chapel){
  barrelVault(w)
  conch(w)
}
