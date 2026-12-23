import {type V,type P} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {balustrade} from '../order'
import {outline,sphere,turnings} from '../trinity/carving'
import {type Chapel,brass,bronze,cream,dark,gable,gilt,ivory,limestone,pier,plaster,shadow} from './craft'
import {lettering} from './inscriptions'
import {panels} from './openings'
import {
  altarBay,apseHeight,axis,choir,choirRadius,choirRise,eastAisle,eave,face,half,
  plinth,point,pos,rear,spring,tau,
} from './site'

const floor=plinth+choirRise
const marble=0xe6d7bd,marbleDark=0x9b785f

function eastRooms(w:Chapel){
  const {body,trim}=w,plasterwork=body.get('whitewash')
  const base=(altarBay+rear)/2,span=(rear-altarBay)/2
  for(const s of sides){
    const f=face(base,s*eastAisle,-s,0)
    body.get('honed').box(0xb69b77,f,0,1.027,-.17,span*2,.854,.417)
    pier(plasterwork,0xdfd1bd,f,-span,span,floor,apseHeight,-.37,.749)
    body.get('whitewash').box(plaster,f,0,(apseHeight+spring)/2,-.357,span*2,spring-apseHeight,1.427)
    const end=face(altarBay,0,0,1)
    pier(plasterwork,plaster,end,Math.min(s*eastAisle,s*(half-.974)),Math.max(s*eastAisle,s*(half-.974)),plinth,eave-.238,-.544,1.088)
    for(const d of sides){
      trim.stone.box(marble,f,d*1.285,3.257,.18,.326,4.561,.416)
      body.stone.box(marbleDark,f,d*1.416,3.259,.103,.188,4.589,.294)
      trim.stone.box(cream,f,d*1.275,5.588,.39,.441,.332,.538)
    }
    body.stone.box(marble,f,0,5.497,.216,3.086,.461,.433)
    panels(w,f,0,floor,.127,1.148,4.238)
    gable(body,f,0,5.689,.601,1.946,.667,marble,.774)
    body.wood.box(0x513f33,f,0,9.996,.04,2.447,3.814,.132)
    balustrade(body,trim,f,0,2.462,.149,7.912,ivory)
    body.stone.box(cream,f,0,13.094,.014,3.067,1.367,.117)
    body.stone.box(shadow,f,0,13.094,.079,2.914,1.206,.024)
  }
}

function sanctuary(w:Chapel){
  const {body,trim}=w
  const ashlar=body.get('honed')
  const c=choir
  const at=(a:number,r:number,y:number):V=>pos(c-r*Math.cos(a),y,r*Math.sin(a))
  for(let i=0;i<3;i++){
    const r=choirRadius-i*.301,y=plinth+choirRise*(i+1)/3
    for(let j=0;j<46;j++){
      const a=(j/46-.5)*Math.PI,d=((j+1)/46-.5)*Math.PI
      const shade=i===2?marble:j%3===0?0xad8775:0xb1907e
      const low=y-choirRise/3-.01
      ashlar.quad(shade,at(a,r,low),at(a,r,y),at(d,r,y),at(d,r,low),.113,.086)
      if(i===2)ashlar.tri(marble,at(a,r,y),at(d,r,y),pos(c,y,0),[a,.2],[d,.2],[0,2.03])
      else ashlar.quad(shade,at(a,r,y),at(a,r-.363,y),at(d,r-.363,y),at(d,r,y),.109,.102)
    }
  }
  ashlar.box(marble,axis,(c+rear)/2,(floor+plinth)/2,0,rear-c,choirRise,eastAisle*2)
  ashlar.post(marble,point(rear,0),plinth,floor,eastAisle,eastAisle,48)
  const r=choirRadius-.784
  for(const s of sides){
    for(let k=0;k<41;k++){
      const a=s*(.223+(Math.PI*.5-.223)*k/40)
      const x=c-r*Math.cos(a),n=r*Math.sin(a)
      const p=point(x,n)
      body.iron.post(brass,p,floor+.054,floor+.838,.04,.027,7)
      for(const [b,h,u,d] of [[.08,.207,.068,.071],[.231,.348,.052,.098],[.348,.573,.098,.039],[.626,.711,.049,.067]]){
        trim.iron.post(brass,p,floor+b,floor+h,u,d,8)
      }
      if(k<40){
        const d=a+s*(Math.PI*.5-.223)/40
        for(const y of [.04,.859])rod(trim.wood,dark,at(a,r,floor+y),at(d,r,floor+y),.059,7)
        rod(body.stone,sandstoneColour,at(a,r+.188,floor-.087),at(d,r+.188,floor-.087),.128,8)
      }
    }
    body.stone.box(marble,axis,c-r*Math.cos(.197),floor+.536,1.139*s,.542,1.061,.446)
    trim.stone.box(marbleDark,axis,c-r*Math.cos(.197),floor+1.049,1.139*s,.611,.113,.561)
  }
  const stand=68.82
  for(let i=0;i<4;i++){
    const a=stand+.283*i,b=rear+6.001
    ashlar.box(0xbca28c,axis,(a+b)*.5,floor+.079+i*.148,0,b-a,.158,9.345-.494*i)
  }
  // The brass candelabra were for festival flames, unlit this Wednesday.
  for(const s of sides)for(const d of [0,1]){
    const x=66.142+d*2.813,n=s*(4.931-d*.547)
    const t:P[]=[[0,.303],[.119,.303],[.209,.266],[.379,.201],[.51,.241],[.649,.162],[2.857,.113],[2.963,.161],[3.214,.197],[3.344,.354],[3.398,.366],[3.461,.259]]
    turnings(body.iron,0x855228,axis,x,n,t.map(([y,r])=>[floor+y,r]),12)
    for(const h of [.542,.712,2.889,3.306])trim.iron.post(brass,point(x,n),floor+h-.024,floor+h+.026,h>3?.328:.219)
  }
}

const sandstoneColour=0x987667
export const altar=face(71.627,0,0,1)
export const pedestal=3.416
function baldachin(w:Chapel){
  const {body,trim}=w
  const stone=body.get('honed')
  const f=altar
  const base=floor+.613,y=8.643
  stone.box(marbleDark,f,0,base+.433,-.37,5.969,.886,1.943)
  stone.box(0xd0aa8f,f,0,pedestal-.097,.143,1.559,.211,1.399)
  stone.box(0xc8ab85,f,0,pedestal-.522,.122,1.328,.757,1.288)
  lettering(trim.iron,brass,f,0,pedestal-.354,.772,'KOMMER TIL MIG',.068,1.214)
  lettering(trim.iron,bronze,f,0,pedestal-.462,.772,'MATTH. XI. 28',.042,1.146)
  stone.box(0xb48b6f,f,0,base+.838,-.113,6.237,.157,1.845)
  body.wood.box(0x68201e,f,0,base+.481,1.013,3.533,.966,.81)
  for(const h of [base+.066,base+.873])trim.iron.box(brass,f,0,h,1.426,3.449,.019,.016)
  body.stone.box(cream,f,0,base+1.019,1.053,3.722,.122,1.077)
  const at=(j:number,h:number)=>f.pos(1.771*Math.cos(Math.PI*j/22),h,-.281-1.159*Math.sin(Math.PI*j/22))
  for(let j=0;j<22;j++){
    const c=j%3===0?0xdaaf5f:0xd9aa53
    stone.quad(c,at(j,base+.443),at(j,y),at(j+1,y),at(j+1,base+.443),.208,2.119)
  }
  for(const s of sides){
    const x=1.866*s
    stone.box(marbleDark,f,x*1.222,(base+y)/2,-.526,1.201,y-base,1.063)
    stone.box(marble,f,x,2.159,.544,.928,1.031,.935)
    const profile:P[]=[[2.669,.483],[2.788,.463],[2.841,.381],[2.969,.344],[7.589,.268],[7.644,.322],[7.729,.326],[8.014,.381],[8.107,.419]]
    turnings(stone,cream,f,x,.537,profile,24)
    stone.box(cream,f,x,8.166,.537,.956,.152,.937)
    for(let k=0;k<14;k++){
      const a=k*tau/14
      const pos=(u:number,h:number,r:number)=>f.pos(x+r*Math.sin(a+u),h,.536+r*Math.cos(a+u))
      trim.iron.tri(brass,pos(-.168,7.71,.328),pos(0,8.009,.448),pos(.168,7.71,.328))
      rod(trim.iron,bronze,pos(0,7.718,.331),pos(0,7.952,.401),.026,5)
    }
    for(const d of sides){
      const u=x+d*.351
      outline(trim.iron,gilt,f,u,8.04,.947,.069,.083,.026,10)
    }
  }
  body.stone.box(limestone,f,0,8.627,.093,6.216,.781,1.962)
  course(body.stone,cream,f,-3.22,3.22,8.793,[[0,.481],[.016,1.133],[.162,1.21],[.262,1.284],[.276,.407]])
  gable(body,f,0,9.067,1.365,2.552,.889,marble,.783)
  for(let i=-21;i<=21;i++)trim.stone.box(marbleDark,f,i*.127,8.899,1.226,.074,.147,.089)
  for(const s of sides)for(let k=0;k<14;k++){
    const h=10.239-k*.066,u=s*(k+.5)*.181
    outline(trim.iron,brass,f,u,h,1.367,.087,.067,.018,8)
    sphere(trim.iron,gilt,f,u,h+.071,1.374,.033,6,.067)
  }
  body.iron.box(gilt,f,0,10.631,1.391,.074,1.287,.084)
  body.iron.box(gilt,f,0,10.874,1.391,.716,.082,.086)
}

export function sanctuaryWork(w:Chapel){
  eastRooms(w)
  sanctuary(w)
  baldachin(w)
}
