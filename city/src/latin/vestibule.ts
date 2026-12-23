import type {P} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {balustrade} from '../order'
import {type Chapel,ash,brass,coffer,cream,cutArch,doric,gilt,ivory,light,limestone,oak,pier,plaster,shadow,walnut} from './craft'
import {axis,capital,eave,face,gallery,half,nave,plinth,portWidth,rail,spring,stair,west} from './site'

function ceiling(w:Chapel,x0:number,x1:number,n0:number,n1:number,y:number,nx:number,nn:number){
  const pattern:P[]=[[0,0],[.062,0],[.109,.078],[.139,.091],[.167,.142]]
  const b=w.body.get('whitewash')
  for(let i=0;i<nx;i++)for(let j=0;j<nn;j++){
    coffer(b,plaster,(a,d,z)=>axis.pos(x0+(i+a)*(x1-x0)/nx,y+z,n0+(j+d)*(n1-n0)/nn),pattern,shadow)
  }
}

function bellroom(w:Chapel){
  const {body,trim}=w
  const p=body.get('whitewash')
  const h=gallery+.241
  const m=stair*.5,a=3.519,b=10.523
  ceiling(w,a,b,-3.747,3.747,h,1,1)
  ceiling(w,.231,a,-portWidth,portWidth,7.144,4,4)
  ceiling(w,b,stair+.062,-portWidth,portWidth,6.617,4,4)
  for(const s of sides){
    const from=s>0?portWidth:-half,to=s>0?half:-portWidth
    pier(p,plaster,west,from,to,plinth,h,-1.882,3.276)
    pier(p,plaster,west,from,to,plinth,h,-12.298,3.554)
    const f=face(m,s*3.747,-s,0)
    const r=1.971
    pier(p,plaster,f,-3.513,-r,plinth,h,-1.592,3.177)
    pier(p,plaster,f,r,3.513,plinth,h,-1.592,3.177)
    cutArch(p,plaster,f,0,plinth,r,5.538,h,0,-3.196)
    const side=face(m,s*15.293,-s,0)
    for(const dir of sides){
      const u=dir*3.241
      body.stone.box(limestone,f,u,4.089,.154,.466,6.941,.398)
      body.stone.box(cream,f,u,plinth+.311,.236,.633,.642,.641)
      body.stone.box(cream,f,u,7.36,.222,.757,.296,.585)
      for(let j=0;j<11;j++){
        body.stone.box(limestone,side,u*.739,plinth+.09+j*.081,6.02-j*.278,1.884,.194+j*.162,.344)
      }
    }
    p.box(plaster,f,0,eave-.398,-5.529,7.118,.449,12.631)
    for(const z of [-3.247,3.247])p.box(plaster,f,z,11.917,-7.137,.35,11.016,8.969)
    course(body.stone,cream,f,-3.521,3.521,7.418,[[0,0],[0,.294],[.128,.33],[.185,.376],[.343,.408],[.372,.513],[.492,.531],[.54,-.061]])
    for(let i=-6;i<=6;i++)trim.stone.box(cream,f,i*.492,7.543,.302,.23,.173,.2)
  }
  p.box(shadow,axis,stair*.5,12.603,0,stair,8.543,13.881)
  p.box(shadow,axis,stair*.5,7.898,0,stair,.437,7.483)
  body.stone.box(limestone,axis,stair+.212,6.337,0,1.942,1.393,portWidth*2+.15)
}

function entryArcades(w:Chapel){
  const {body,trim}=w
  const p=body.get('whitewash'),f=face(nave,0,0,-1)
  const h=gallery,r=1.353,y=plinth+4.539
  const width=7.725
  ceiling(w,stair+.915,nave-1.265,-6.425,6.425,gallery-.253,6,16)
  let begin=-width
  for(const u of [-4.33,0,4.33]){
    pier(p,plaster,f,begin,u-r,plinth,h,-.682,1.357)
    cutArch(p,plaster,f,u,plinth,r,y,h,0,-1.358)
    begin=u+r
    for(const s of sides){
      const x=u+s*(r+.062)
      body.stone.box(cream,f,x,plinth+.259,-.637,.179,.517,1.568)
      body.stone.box(cream,f,x,y-.044,-.627,.228,.184,1.587)
    }
    for(let j=0;j<13;j++){
      const pt=(i:number,d:number,z:number)=>{
        const a=i*Math.PI/13
        return f.pos(u-(r-z)*Math.cos(a),y+(r-z)*Math.sin(a),d)
      }
      rod(trim.stone,cream,pt(j,-.024,.047),pt(j,-1.363,.047),.041,5)
      for(const d of [-.148,-1.227])rod(trim.stone,light,pt(j,d,.061),pt(j+1,d,.061),.047,5)
    }
  }
  pier(p,plaster,f,begin,width,plinth,h,-.676,1.355)
  for(const s of sides){
    const side=face(17.389,s*6.338,-s,0)
    p.box(plaster,side,0,4.216,-3.139,4.498,7.239,6.285)
    const x=s*2.169
    doric(w,f,x,-.561,rail,capital,.489,light)
    balustrade(body,trim,f,4.682*s,4.657,-.464,gallery+.189,ivory)
    body.stone.box(limestone,f,x,gallery+.506,-.411,1.299,1.024,1.092)
    body.stone.box(limestone,f,7.153*s,rail+2.86,-.711,1.206,7.559,1.803)
    const back=face(stair,0,0,-1)
    body.stone.box(cream,back,1.777*s,3.518,1.234,.383,5.861,.342)
    body.wood.box(walnut,back,1.633*s,3.235,1.163,.118,5.393,.285)
    body.stone.box(cream,back,4.884*s,4.256,.59,6.667,7.546,1.156)
  }
  balustrade(body,trim,f,0,3.562,-.467,gallery+.182,ivory)
  p.box(plaster,f,0,gallery-.19,-3.631,2*width,.438,7.398)
  p.box(plaster,f,0,(capital+spring)*.5,-.439,2*width,spring-capital,.919)
  course(body.stone,cream,f,-width,width,spring,[[-.47,-.09],[-.372,.23],[-.299,.272],[-.236,.467],[-.071,.512],[.089,.215],[.112,-.014]])
  for(const s of sides){
    const x=s*11.349
    p.box(shadow,f,x,12.24,-3.372,8.443,8.899,6.771)
    p.box(plaster,f,x,4.338,-6.514,10.15,7.621,.774)
  }
  course(body.stone,limestone,face(stair+1.244,0,0,-1),-2.243,2.243,5.249,[[-.023,0],[-.014,.263],[.169,.351],[.206,.353],[.478,.268],[.471,.464],[.529,.468],[.552,-.029]])
}

function organ(w:Chapel){
  const {body,trim}=w
  const f=face(stair+1.847,0,0,-1)
  body.wood.box(oak,f,0,10.196,-.867,11.699,4.093,1.883)
  const heights=[5.768,4.3,5.138,6.711,5.138,4.3,5.768]
  for(let j=0;j<heights.length;j++){
    const u=(j-3)*1.594
    const h=heights[j],y=11.248,base=y+.239
    const n=j%2===0?.146:.423
    body.wood.box(ash,f,u,y+h*.5,n,1.519,h,.327)
    for(const s of sides)body.wood.box(oak,f,u+s*.711,y+h*.5,n+.236,.123,h+.112,.243)
    for(let k=-3;k<=3;k++){
      const x=u+.183*k
      const pipe=f.point(x,n+.264+.087*Math.cos(k*.4))
      const top=y+h-.398-.206*Math.abs(k)
      body.iron.post(0xb9a894,pipe,base+.351,top,.076,.083,10)
      trim.iron.post(0xc4b49f,pipe,base,base+.337,.019,.082,9)
      trim.iron.post(0x443425,pipe,base+.337,base+.452,.085,.081,8)
      trim.iron.post(brass,pipe,top-.153,top+.011,.086,.093,8)
    }
    for(const level of [y+.121,y+h+.053]){
      body.wood.box(0x785538,f,u,level,n+.231,1.657,.268,.66)
      trim.iron.box(gilt,f,u,level+.029,n+.587,1.708,.044,.036)
    }
  }
}
export function vestibule(w:Chapel){
  bellroom(w)
  entryArcades(w)
  organ(w)
}
