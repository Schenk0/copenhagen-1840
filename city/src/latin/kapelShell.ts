import {along,dist,type P} from '../geometry'
import {sash,sides} from '../mason'
import {course,rod} from '../moulding'
import {pitched} from '../pitched'
import {outline,sphere,turnings} from '../trinity/carving'
import {type Chapel,grey,iron,plaster,rake,sandstone} from './craft'
import {brick,pairedWall,tablet} from './kapelFront'
import {arcade,doorway,end,garden,ledge,left,north,outer,right,sideLine,south,stride,threshold,wall,westEdge} from './kapelSite'
import {leaf} from './openings'
import {axis,pt,side} from './petriSite'

const clay=0x9d4f30,earth=0x844831,stone=0xaf9682
export function range(w:Chapel,a:P,b:P,high=ledge,c=brick){
  const {body}=w
  const f=along(a,b),l=dist(a,b)
  body.get('red').box(c,f,l*.5,high*.5-.026,-wall*.5,l+.033,high+.11,wall)
  body.get('whitewash').box(plaster,f,l*.5,high*.5,-wall,l+.018,high,.021)
  body.stone.box(0x736356,f,l*.5,.144,-.099,l+.059,.377,.316)
  course(body.get('red'),earth,f,-.091,l+.091,high,[[-.379,-.095],[-.338,.093],[-.172,.142],[-.141,.267],[.012,.29],[.041,-.44]])
}

function gable(w:Chapel,a:P,b:P,rise:number,high=ledge){
  const {body,trim}=w
  const f=along(a,b),l=dist(a,b),u=l*.5
  const crown:P=[u,high+rise]
  const p=f.pos
  const red=body.get('red')
  red.tri(brick,p(0,high-.146,.218),p(u,high+rise,.218),p(l,high-.146,.218))
  const profile:P[]=[[-.163,.041],[-.153,.294],[-.054,.361],[.091,.414],[.168,.373],[.198,-.619]]
  for(const s of sides){
    const foot:P=[u+s*u,high-.044]
    rake(red,earth,f,s<0?foot:crown,s<0?crown:foot,profile)
    const steps=Math.ceil(l)
    for(let i=0;i<steps;i++){
      const d=(i+.5)/steps
      const x=u+u*d*s,h=high+rise*(1-d)
      red.tri(0x8e4733,p(x,h,.237),p(x-s*u/steps,h-rise/steps,.237),p(x,h-rise/steps,.237))
    }
    const x=u+s*(u-.168)
    body.stone.box(stone,f,x,high+.078,.104,.387,.617,.672)
    turnings(trim.stone,stone,f,x,.104,[[high+.347,.249],[high+.45,.222],[high+.48,.114],[high+.53,.111]],8)
    sphere(body.stone,sandstone,f,x,high+.681,.107,.173,10)
    if(rise<4.2)outline(trim.get('red'),earth,f,u+s*u*.452,high+.681,.264,.296,.392,.092)
  }
  const cap=high+rise
  body.stone.box(stone,f,u,cap+.058,.047,.383,.471,.563)
  sphere(body.stone,stone,f,u,cap+.424,.044,.208,10)
  const h=high+rise*.372
  body.wood.box(0x473b32,f,u,h,.221,.857,.932,.094)
  for(const j of [-3,-2,-1,0,1,2,3])trim.wood.box(0x664f39,f,u+j*.111,h,.277,.098,.862,.047)
  for(const s of sides)trim.iron.box(iron,f,u,h+.234*s,.309,.823,.041,.046)
  body.stone.box(stone,f,u,h-.503,.291,1.052,.103,.288)
  outline(trim.get('red'),earth,f,u,h+.828,.26,.211,.211,.054)
}

function passage(w:Chapel){
  const {body,trim}=w
  const a=-9.622,b=21.14,d=26.783
  const l=a-right,depth=d-b,h=5.986
  const straw=body.get('straw')
  for(const s of sides){
    const f=s<0?side(a,b,-1,0):side(right,d,1,0)
    straw.box(0xad8d64,f,l*.5,h*.5,-depth*.51,l,h,depth-.417)
    for(let i=0;i<3;i++){
      const x=l*(i+.5)/3
      if(i===1){
        const half=s<0?.697:1.101
        straw.box(0xbe995d,f,x,h-.548,-.143,l/3,1.096,.311)
        straw.box(0xb69267,f,x,3.825,-.169,l/3,1.837,.351)
        for(const q of sides){
          leaf(w,f,x+.5*q*half,.031,threshold,half,2.638,0x514b38,2)
          const width=l/6-half
          straw.box(0xb19068,f,x+q*(half+width*.5),1.457,-.143,width,2.939,.316)
          if(s>0)for(let k=0;k<8;k++){
            const start=f.pos(x+q*.079,.361+.251*k,.229)
            rod(trim.wood,0x715b3d,start,f.pos(x+q*.978,.773+.251*k,.227),.058,4)
          }
        }
        body.stone.box(grey,f,x,.114,.263,2*half+.252,.226,.658)
        continue
      }
      const y=3.446,size=1.617
      sash(body,trim,f,{x,y,width:1.266,h:size,frame:0xc2b592,id:479+i})
      straw.box(0xbaa072,f,x,y*.5,-.177,l/3,y,.376)
      straw.box(0xb99865,f,x,h-.459,-.194,l/3,.937,.413)
      for(const q of sides)straw.box(0xb99d71,f,x+q*(l/12+.318),y+size*.5,-.16,l/6-.619,size,.342)
    }
    course(straw,0xc3a777,f,-.053,l+.053,h,[[-.224,-.028],[-.184,.174],[-.089,.192],[.011,.238],[.053,-.281]])
  }
  pitched(body,[pt(a,b),pt(right,b),pt(right,d),pt(a,d)],h,2.989,clay,0)
}

function tail(w:Chapel,west:boolean){
  const u=outer(west,end),v=outer(west,end+4.527)
  const span=west?4.538:-3.799,h=west?5.487:3.817
  const a=pt(u,end),b=pt(u+span,end),c=pt(v+span,end+4.527),d=pt(v,end+4.527)
  for(const [x,y] of [[b,c],[c,d],[d,a]])range(w,west?y:x,west?x:y,h,0xa36a4e)
  const f=west?along(c,b):along(b,c)
  const l=dist(b,c)
  if(west){
    const p=f.pos
    const cap=w.body.get('sheet')
    for(let i=0;i<16;i++){
      const at=(k:number,r:number,y:number)=>{
        const angle=Math.PI*(k+.5)/8
        const reach=r/Math.max(Math.abs(Math.cos(angle)),Math.abs(Math.sin(angle)))
        return p(l*.5+Math.cos(angle)*reach,h+y,-2.253+Math.sin(angle)*reach)
      }
      const points=[[2.447,0],[1.918,.147],[1.734,.324],[1.484,1.142],[.817,1.697],[.337,1.787]]
      for(let j=1;j<points.length;j++){
        const [r,y]=points[j-1],[r2,y2]=points[j]
        cap.quad(0x637b63,at(i,r,y),at(i,r2,y2),at(i+1,r2,y2),at(i+1,r,y))
      }
    }
    turnings(w.body.iron,0x586348,f,l*.5,-2.253,[[h+1.714,.526],[h+1.921,.212],[h+2.126,.132],[h+2.44,0]],10)
  }else pitched(w.body,[a,b,c,d],h,1.761,clay,.14)
  for(const s of sides){
    const x=l*.5+s*.897
    w.body.wood.box(0x53432f,f,x,h*.53,.047,.854,1.317,.086)
    outline(w.trim.stone,stone,f,x,h*.542,.12,.537,.833,.097)
  }
}

export function chapelShell(w:Chapel){
  const {body}=w
  const f=side(right,south,-1,0)
  pairedWall(w,f,stride,10,'front')
  tablet(w,f,right-doorway)
  const a=pt(westEdge(south),south),b=pt(right,south),c=pt(right,north),d=pt(westEdge(north),north)
  range(w,a,d)
  range(w,c,b)
  const court=pt(garden(true,north),north),portal=pt(garden(false,north),north)
  pairedWall(w,along(court,portal),dist(court,portal)/3,3,'court')
  range(w,pt(outer(false,north),north),c)
  pitched(body,[b,a,d,c],ledge,5.301,clay,0)
  gable(w,a,d,5.301)
  gable(w,c,b,5.301)
  for(const west of [false,true]){
    const {length,f}=sideLine(west)
    const outerSide=(n:number)=>pt(outer(west,n),n),innerSide=(n:number)=>pt(garden(west,n),n)
    const a=outerSide(north),c=innerSide(end),d=outerSide(end)
    range(w,west?a:d,west?d:a)
    pairedWall(w,f,length/4,4,west?'west':'east')
    range(w,west?d:c,west?c:d)
    pitched(body,[innerSide(north-3.512),c,d,outerSide(north-3.512)],ledge,2.861,clay,0)
    gable(w,west?d:c,west?c:d,2.861)
    tail(w,west)
  }
  passage(w)
  body.stone.box(0x837366,axis,(left+right)*.5,.053,arcade,right-left,.16,10.431)
}
