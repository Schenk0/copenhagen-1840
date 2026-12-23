import {type Frame} from '../geometry'
import {type Chapel,cream,iron} from '../latin/craft'
import {cornice,sash,shifted,sides,wall} from '../mason'
import {dress} from '../models'
import {benches} from './yardPlan'
import {course,raised,rod} from '../moulding'
import {breakAt,door} from '../nytorv/lights'
import {archTop,outline,pointed,turnings} from '../trinity/carving'
import {face,granite,lead,sandstone} from './lights'
import {axis,side,tau} from './site'

const height=11.781,mid=35.155,a=11.271,width=1.617
const pale=0xdfcfaf,creamwash=0xd4c4a4,creamframe=0xe7dcbf,ash=0x9e8d75
const dark=0x564738,clay=0x995032,dun=0xb4a287
const levels=[[1.141,2.214],[4.63,2.891],[8.741,2.194]]

function lanthorn(w:Chapel,f:Frame,x:number){
  const m=w.trim.iron,p=f.pos,z=1.584
  m.box(iron,f,x,2.897,.102,.164,.873,.131)
  m.box(iron,f,x,3.2,.921,.117,.102,1.661)
  rod(m,iron,p(x,2.554,.144),p(x,3.176,1.051),.043)
  for(const s of sides)rod(m,iron,p(x+s*.503,3.197,.039),p(x,3.198,z),.023)
  const q=f.point(x,z)
  m.post(lead,q,3.241,3.307,.223,.201,4)
  m.post(lead,q,3.813,3.863,.3,.323,4)
  m.post(iron,q,3.863,4.027,.342,.074,4)
  m.post(lead,q,4.018,4.106,.084,.093,7)
  const at=(d:number,r:number,h:number)=>p(x+Math.cos(d*tau*.25)*r,h,z+Math.sin(d*tau*.25)*r)
  for(let i=0;i<4;i++){
    const a=at(i,.188,3.287),b=at(i,.287,3.833)
    w.trim.get('crownGlass').quad(0xcfd4bd,a,b,at(i+1,.287,3.833),at(i+1,.188,3.287))
    rod(m,iron,a,b,.018)
  }
  turnings(m,0x897030,f,x,z,[[3.293,.061],[3.366,.089],[3.451,.066],[3.512,.017]],9)
  outline(w.fine.iron,iron,f,x,4.168,z,.062,.091,.012,13)
}
function openings(w:Chapel,f:Frame,l:number,r:number,xs:number[],id:number,front=false,portal=false,narrow=false){
  const {body,trim,fine}=w,plaster=body.get('render')
  const colour=front?pale:creamwash
  const side=narrow?1.286:width
  if(portal){
    const u=front?.973:.937,y=front?2.871:2.679
    const lights=xs.filter(x=>x!==0)
    const gaps=[...lights.map(x=>({x,w:side})),{x:0,w:2*u}]
    const [low,h]=levels[0]
    for(const s of sides){
      const a=s<0?l:u,b=s<0?-u:r
      body.stone.box(granite,f,(a+b)*.5,.341,-.047,b-a,.687,.204)
      wall(plaster,colour,f,a,b,.682,low)
      wall(plaster,colour,f,a,b,low+h,4.179)
    }
    breakAt(w,f,l,r,low,low+h,gaps,colour)
    archTop(body.stone,colour,pointed(f,0,y,u,u),0,4.194)
    door(w,f,0,.313,u,y,0x4c5344)
    if(front){
      course(body.stone,face,f,l-.149,r+.149,3.944,[[0,.003],[0,.144],[.159,.201],[.226,.347],[.287,.351],[.29,-.091]])
      raised(trim.stone,cream,f,0,3.927,.149,.397,.551,.172,.037)
      trim.stone.box(face,f,0,4.158,.261,.577,.128,.213)
    }
    for(let i=0;i<2;i++)body.stone.box(granite,f,0,.166-.063*i,.203+i*.261,2.323+i*.287,.257-i*.098,.299)
  }else{
    body.stone.box(granite,f,(l+r)*.5,.341,-.047,r-l,.687,.204)
    wall(plaster,colour,f,l,r,.682,levels[0][0])
  }
  for(const [i,[low,h]] of levels.entries()){
    if(!portal||i!==0){
      breakAt(w,f,l,r,low,h+low,xs.map(x=>({x,w:side})),colour)
    }
    wall(plaster,colour,f,l,r,portal&&i===0?4.178:low+h,i===2?height:levels[i+1][0])
    for(const [k,x] of xs.entries()){
      if(portal&&!x&&i===0)continue
      sash(body,trim,f,{x,width:side,y:low,h,id:id+i*37+k,frame:front?dark:creamframe,small:true})
      const tone=front?0xac9874:0xd9caaa
      for(const s of sides){
        const u=x+s*(side*.5+.054)
        fine.wood.box(tone,f,x+s*side*.246,low+h*.5,-.106,.022,h,.021)
        trim.stone.box(creamwash,f,u,low+h*.5,.014,.096,h+.027,.045)
      }
      for(const j of [1,2,4])fine.wood.box(tone,f,x,low+h*j/4.55,-.104,side,.024,.024)
      if(!front)continue
      trim.stone.box(i===0?ash:creamwash,f,x,low+h+.078,.039,side+.153,.128,.104)
      trim.stone.box(sandstone,f,x,low-.083,.074,side+.317,.136,.143)
      if(i===1&&portal){
        for(const s of sides)trim.stone.box(sandstone,f,x+s*.653,low-.249,.052,.214,.286,.232)
        trim.stone.box(dun,f,x,low-.249,.011,1.126,.238,.063)
      }
    }
  }
  cornice(w.body,shifted(f,l-.06,0),r-l+.122,height,face,front)
  if(front&&portal){
    for(let i=0;i<9;i++){
      const h=.823+i*.387
      let x=l
      for(const u of xs){
        const a=u-(u?side*.5+.103:1.101),b=u+(u?side*.5+.103:1.101)
        trim.stone.box(ash,f,(a+x)*.5,h,.009,a-x,.018,.021)
        x=b
      }
      trim.stone.box(ash,f,(r+x)*.5,h,.009,r-x,.018,.021)
    }
  }
}
function streetFront(w:Chapel){
  const f=side(69.367,mid,0,-1),g=shifted(f,0,.221)
  const middle=4.736
  for(const s of sides){
    const l=s<0?-a:middle,r=s<0?-middle:a
    openings(w,f,l,r,[l+(r-l)*.291,l+(r-l)*.706],s>0?2187:1882,true)
    w.body.stone.box(creamwash,f,s*middle,height*.5,.093,.122,height,.297)
    w.body.stone.box(ash,f,s*middle,3.634,.124,.214,.311,.286)
    w.body.stone.box(face,f,s*middle,height-.39,.251,.361,.442,.491)
    const x=s*(middle-.193)
    w.trim.stone.box(face,g,x,height-.659,.089,.133,.326,.219)
    // The barely projecting centre terminates in a shallow attic with
    // three panels under the coping in the view of Krarup's school.
    w.body.stone.box(creamwash,f,s*a,6.253,-.072,.096,12.549,.254)
  }
  openings(w,g,-middle,middle,[-2.973,0,2.973],6141,true,true)
  const b=w.body.stone
  b.box(pale,g,0,height+.482,-.047,2*middle,.96,.381)
  b.box(sandstone,g,0,height+.916,-.03,middle*2+.153,.139,.419)
  for(let i=-5;i<=5;i++){
    const x=i*.819
    raised(w.trim.stone,ash,g,x,height+.479,.149,.607,.524,.043,.037)
    w.trim.stone.box(creamwash,g,x,height+.475,.194,.509,.404,.051)
  }
  lanthorn(w,f,-5.192)
}
function chimney(w:Chapel,x:number,n:number){
  const b=w.body.get('straw')
  b.box(creamwash,axis,x,height+.687,n,.963,2.602,.798)
  b.box(creamwash,axis,x,height+2.036,n,1.083,.362,.914)
  w.body.stone.box(dun,axis,x,height+2.277,n,1.142,.174,.992)
  for(const s of sides)w.body.wood.box(iron,axis,x+.216*s,height+2.369,n,.321,.025,.624)
}
function wing(w:Chapel,s:number){
  const x=s<0?46.74:45.192,n=s<0?23.861:46.426
  const depth=5.263,len=58.046-x
  const g=side(x+len*.5,n-s*depth,-s,0)
  const count=s<0?5:6,step=len/count
  openings(w,g,-len*.5,len*.5,Array.from({length:count},(_,i)=>(i+.5)*step-len*.5),s<0?3788:1326,false,false,true)
  const outside=side(x,n,s,0)
  const d=69.367-x
  wall(w.body.get('render'),0xb39f81,outside,s<0?-d:0,s<0?0:d,.345,height+.431)
  w.body.stone.box(granite,outside,d*s*.5,.188,0,d,.375,.148)
  w.body.stone.box(ash,outside,d*s*.5,height+.418,0,d,.072,.191)
  const f=side(x,n-s*depth*.5,0,1),h=depth*.5
  openings(w,f,-h,h,[-1.202,1.202],s<0?4416:7769,false,false,true)
  const y=height+3.173
  const p=axis.pos
  const near=n-depth*s,centre=n-depth*s*.5
  const a=p(x,height,n),b=p(x,y,centre),c=p(x,height,near)
  w.body.get('straw').tri(0xb8a07e,a,b,c)
  w.body.roof.quad(clay,p(x-.187,height+.081,n),p(x-.187,y,centre),p(62.27,y,centre),p(62.27,height+.081,n),2.184,len*.517)
  w.body.roof.quad(clay,p(x-.187,height,near),p(x-.187,y,centre),p(62.27,y,centre),p(62.27,height,near),2.184,len*.517)
  rod(w.body.wood,clay,b,p(62.391,y,centre),.092)
  rod(w.body.wood,dark,a,b,.103)
  rod(w.body.wood,dark,b,c,.103)
  sash(w.body,w.trim,shifted(f,0,.182),{x:0,width:.747,y:height+.461,h:1.149,id:s<0?615:1840,frame:creamframe})
  chimney(w,x+4.483,n-s*.691)
}

export function schoolhouse(w:Chapel){
  // The headmaster's house was on the tall first floor. The fourth
  // floor in the later schoolyard plate was only added in 1846.
  for(const [i,[x,n]] of benches.entries()){
    const s=n>35?-1:1,f=side(x,n,s,0)
    for(const j of sides){
      w.trim.wood.box(0x796248,f,0,.481,j*.126,2.447,.066,.247)
      w.trim.wood.box(0x68533c,f,j*.96,.249,0,.137,.456,.463)
      rod(w.trim.wood,0x654d36,f.pos(j*.911,.122,0),f.pos(j*.468,.443,0),.044,4)
    }
    if(i===2)dress(f)('books',.631,.523,.031,.26,.896)
  }
  streetFront(w)
  const f=side(58.036,mid,0,1)
  openings(w,f,-6.124,6.124,[-4.628,-2.323,0,2.323,4.628],8662,false,true,true)
  for(const s of sides)wing(w,s)
  const p=axis.pos,y=height+.049
  w.body.roof.quad(clay,p(69.423,y,mid-a),p(63.917,y+3.207,mid-a),
    p(63.917,y+3.207,mid+a),p(69.423,y,mid+a),3.462,11.38)
  w.body.roof.quad(clay,p(57.823,y,mid-a),p(63.917,y+3.207,mid-a),
    p(63.917,y+3.207,mid+a),p(57.823,y,mid+a),3.584,11.38)
  rod(w.body.wood,clay,p(63.917,y+3.207,mid-a),p(63.917,y+3.207,mid+a),.094)
  for(const s of sides){
    const n=mid+s*a
    w.body.get('straw').tri(creamwash,p(58.036,height,n),p(63.917,y+3.207,n),p(69.369,height,n))
    chimney(w,66.838,mid+s*8.179)
  }
}
