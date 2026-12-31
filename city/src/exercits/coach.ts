import {Activity} from './activity'
import * as T from 'three'
import {dist,type Frame,type P,type V} from '../geometry'
import {harnessed} from '../draught'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {line,under} from '../wain'
import type {YardWork} from '../wing'

const {sin,cos,PI}=Math
const black=0x291e1a,leather=0x412921,red=0x802620,scarlet=0xa33725
const gold=0xe6b35a,bronze=0xad702e,green=0x1e3634

export function wheel({body,trim}:YardWork,f:Frame,x:number,y:number,n:number,r:number,c:number,ornate=false){
  const count=r>.67?14:12
  const p=(a:number,b:number,z:number)=>f.pos(x+b*sin(a),y+b*cos(a),z+n)
  const near=ornate?.034:.051
  const pin=ornate?.018:.029
  for(let i=0;i<2*count;i++){
    const a=PI*i/count,b=PI*(i+1)/count
    const inside=r-(ornate?.056:.081)
    for(const s of sides){
      const z=near*s
      body.wood.quad(c,p(a,r,z),p(b,r,z),p(b,inside,z),p(a,inside,z))
      if(ornate&&s*n>0)rod(trim.iron,gold,p(a,r-.033,z),p(b,r-.033,z),.008,4)
    }
    body.wood.quad(c,p(a,inside,near),p(a,inside,-near),p(b,inside,-near),p(b,inside,near))
    body.iron.quad(black,p(a,r,near),p(a,r,-near),p(b,r,-near),p(b,r,near))
    if(i%2)continue
    rod(body.wood,c,p(a,.047,0),p(a,inside+.017,0),pin,6)
    if(ornate)rod(trim.iron,gold,p(a,.134,0),p(a,.179,0),pin+.005,6)
  }
  rod(body.wood,c,p(0,0,-.099),p(0,0,.099),.097,12)
  rod(trim.iron,ornate?gold:black,p(0,0,-.116),p(0,0,.116),.073,10)
  rod(trim.iron,black,p(0,0,-.135),p(0,0,.135),.045,8)
}

function swans({body,trim}:YardWork,f:Frame,x:number,y:number,s:number){
  const t=Math.sign(x)
  const p=(a:number)=>{
    const u=.347*sin(a)-.149*(1-cos(a))
    return f.pos(x+t*u,y+.146+.412*(1-cos(a)),s*.528)
  }
  for(let i=0;i<11;i++){
    const a=i/11*2.83,b=(i+1)/11*2.83
    beam(body.iron,black,p(a),p(b),.072,.053,.008)
    rod(trim.iron,bronze,p(a),p(b),.033,5)
  }
  const link=p(2.83)
  rod(body.iron,gold,link,f.pos(x-.208*t,y+.926,s*.611),.051,8)
  beam(body.wood,leather,link,f.pos(t*.713,.869,s*.521),.048,.081,.006)
}

// A suspended berlin, with a round-ended body over the perch and
// gilt fittings on black leather. The coachman has left his box.
export function carriage(w:YardWork,f:Frame,panels=green){
  const {body,trim}=w
  const p=f.pos,put=dress(f)
  for(const s of sides){
    const x=s<0?-1.078:1.291,y=s<0?.719:.538
    rod(body.iron,black,p(x,y,-.883),p(x,y,.883),.052)
    body.wood.box(red,f,x,y+.094,0,.243,.133,1.278)
    for(const t of sides){
      wheel(w,f,x,y+.011,.823*t,y,red,true)
      swans(w,f,x,y,t)
    }
    beam(body.wood,scarlet,p(-1.178,.658,.337*s),p(1.448,.503,.261*s),.104,.108)
    beam(body.iron,bronze,p(-1.178,.661,.389*s),p(1.448,.513,.313*s),.019,.025,.002)
    for(const t of sides){
      rod(trim.iron,bronze,p(t*.292,.857,.469*s),p(t*.292,.476,.811*s),.017)
      rod(trim.iron,bronze,p(t*.318,1.495,.658*s),p(t*.318,1.731,.712*s),.015)
    }
    body.iron.box(black,f,0,.492,.803*s,.749,.041,.201)
    trim.iron.box(gold,f,0,.501,.896*s,.744,.026,.023)
  }

  body.wood.box(panels,f,0,.874,0,1.499,.178,1.051)
  type Section=[y:number,half:number,n:number,c:number]
  const profile:Section[]=[
    [.892,.727,.521,bronze],[.964,.829,.562,panels],[1.314,.938,.621,panels],
    [1.476,.974,.638,gold],[1.512,.971,.633,0x243139],
    [2.142,1.008,.648,black],[2.198,1.064,.685,bronze],[2.247,1.061,.692,black],
    [2.331,.962,.596,black],[2.412,.5,.317,black],[2.436,.112,.081,black]
  ]
  function corner(i:number,j:number):V{
    const [,u,n]=profile[i]
    const a=(j-1)*PI/2
    const side=cos(a)>0?1:-1
    return p((u-.134)*side+.134*cos(a),profile[i][0],Math.sign(sin(a))*Math.max(0,n-.134)+.134*sin(a))
  }
  // Keep the windows flat on the sides, with three bevels at each return.
  const path=Array.from({length:16},(_,i)=>Math.floor(i/4)+(i%4+.15)/3.3)
  for(let i=0;i<profile.length-1;i++){
    const batch=i===4?body.get('crownGlass'):body.wood
    for(const [j,a] of path.entries()){
      const b=path[(j+1)%path.length]
      batch.quad(profile[i][3],corner(i,a),corner(i+1,a),corner(i+1,b),corner(i,b))
      if(i===2||i===5||i===7)rod(trim.iron,gold,corner(i,a),corner(i,b),.016)
    }
  }
  body.wood.box(black,f,0,2.426,0,.321,.021,.206)
  for(const s of sides){
    const z=s*.653
    body.wood.box(red,f,.806*s,1.428,0,.099,.46,1.123)
    body.wood.box(scarlet,f,.579*s,1.243,0,.514,.116,1.146)
    trim.iron.box(bronze,f,.804*s,1.653,0,.112,.036,1.126)
    for(const t of sides){
      const x=t*.345
      beam(body.wood,black,p(x,.926,s*.557),p(x,2.171,z),.079,.066)
      rod(trim.iron,gold,p(x,.982,s*.595),p(x,2.178,z+s*.037),.013,5)
      beam(body.wood,black,p(t*.857,1.296,s*.606),p(t*.901,2.17,s*.611),.143,.104)
      rod(trim.iron,gold,p(t*.851,1.461,s*.619),p(t*.894,2.15,s*.656),.022,5)
      rod(trim.iron,bronze,p(t*.958,1.468,s*.442),p(t*1.013,2.17,s*.445),.037)
      const u=t*.897
      sphere(trim.iron,gold,f,u,2.342,s*.518,.041,6,.067)
      // Gather the crimson curtains into the far corners of the lights.
      for(let j=0;j<4;j++)rod(trim.wood,j%2?red:scarlet,p(u*.933,1.612,s*.639),
        p(u*.827+j*.039*t,2.116,s*.658),.023)
    }
    for(const y of [1.024,1.392,1.562,2.102])
      rod(trim.iron,gold,p(-.318,y,s*(y<1.1?.606:.656)),p(.318,y,s*(y<1.1?.606:.656)),.012)
    const at=(i:number)=>p(i*.153,2.29+.031*cos(i*PI*.5),.689*s)
    for(let i=-6;i<6;i++){
      rod(trim.iron,bronze,at(i),at(i+1),.012,5)
      if(i%2===0)sphere(trim.iron,gold,f,i*.153,2.307,.691*s,.028,5,.021)
    }
    put('giltCrown',0,1.193,z,s>0?0:PI,.263)
    for(let i=0;i<7;i++){
      const a=i/6*PI
      sphere(trim.iron,gold,f,-.659+.111*cos(a),1.288-.08*sin(a),.634*s,.028,5,.039)
    }
    rod(trim.iron,gold,p(.219,1.46,s*.687),p(.328,1.453,s*.703),.015)
    // Paired front lamps and the scarlet hammercloth.
    beam(body.wood,red,p(1.289,.641,s*.38),p(1.676,1.374,s*.485),.099,.103)
    body.wood.box(red,f,1.671,1.189,s*.538,.741,.414,.034)
    trim.iron.box(gold,f,1.671,1.031,s*.558,.756,.024,.021)
    for(let j=-5;j<=5;j++)rod(trim.wood,j%2?bronze:gold,p(1.668+j*.066,1.026,s*.553),
      p(1.668+j*.066,.947-.029*cos(j*.9),s*.557),.021,5)
    const n=s*.681
    rod(trim.iron,black,p(1.742,1.324,.517*s),p(1.911,1.621,n),.027)
    turnings(trim.iron,bronze,f,1.907,n,[[1.601,.032],[1.654,.092],[1.692,.094],[1.714,.073]],8)
    turnings(trim.get('crownGlass'),0xb59c74,f,1.907,n,[[1.705,.074],[1.868,.081]],8)
    turnings(trim.iron,black,f,1.907,n,[[1.856,.089],[1.878,.093],[1.932,.039],[1.971,0]],8)
    for(const t of sides)rod(trim.iron,gold,p(1.907+t*.067,1.699,n),p(1.907+t*.075,1.86,n),.01)
    beam(body.wood,red,p(1.779,1.203,s*.438),p(2.336,.931,s*.412),.074,.119)
    rod(trim.wood,leather,p(1.537,1.412,.377*s),p(2.084,1.416,.344*s),.029)
  }
  body.wood.box(red,f,1.676,1.313,0,.719,.141,1.152)
  body.wood.box(scarlet,f,1.674,1.396,0,.691,.082,1.067)
  body.wood.box(panels,f,2.234,.958,0,.348,.079,1.049)
  rod(body.iron,bronze,p(1.996,1.442,-.576),p(1.996,1.442,.576),.029)
  beam(body.wood,red,p(1.424,.619,0),p(5.326,.924,0),.083,.076)
  rod(body.iron,bronze,p(5.305,.927,-.278),p(5.305,.927,.278),.037)
  rod(body.wood,black,p(2.583,.724,-.912),p(2.583,.724,.912),.052)
  for(const s of sides)for(const t of sides){
    const z=s*.533+t*.348
    beam(body.wood,leather,p(2.583,.722,z),p(4.883,1.018,z),.027,.058,.005)
  }
}

export function pair(parent:T.Group,f:Frame){
  const team=new Activity('Forspand')
  team.position.set(f.x,.012,f.z)
  team.rotation.y=-Math.atan2(f.dz,f.dx)
  parent.add(team)
  const centre=f.point(3,0)
  under(team,.079,0,5.673,2.549)
  const horses=sides.map(s=>{
    const lead=4.592,n=s*.533
    const horse=harnessed(s>0?2:10,f,lead,n,0,'walk')
    horse.root.position.set(lead,0,n)
    team.add(horse.root)
    under(horse.root,0,0,2.75,1.086)
    return {horse,s,rein:line(team,5,.011,true)}
  })
  let previous=-1
  return function harness(pos:P,time:number){
    const range=dist(centre,pos)
    team.visible=range<96
    if(!team.visible||range>36&&time-previous<.135)return
    previous=time
    for(const {horse,s,rein} of horses){
      const {head,neck,body}=horse
      horse.update(time,0,0,range,0,.084*sin(time*.45+s))
      for(const obj of [head,neck,body])obj.updateMatrix()
      const [a,b,c,d,e]=rein.points
      a.set(1.988,1.446,.293*s)
      b.set(3.313,1.347,.722*s)
      c.set(4.561,1.504,.827*s)
      e.set(.181,-.336,.111*s).applyMatrix4(head.matrix).applyMatrix4(neck.matrix)
        .applyMatrix4(body.matrix).add(horse.root.position)
      d.lerpVectors(c,e,.49)
      d.z=s*.893
      rein.update(.034)
    }
  }
}
