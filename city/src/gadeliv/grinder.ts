import * as T from 'three'
import {random,type Batch,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {wheel} from './plan'
import {black,blue,bone,box,cream,gilt,green,iron,oak,oval,performer,piece,red,smooth,staging,
  tau,umber,type Stage} from './stage'

const {PI,cos,sin,atan2,acos,hypot}=Math
const wheelY=.546,wheelZ=.327,headY=.921,headZ=-.312
const treadle=.725,drive=.258,pulley=.0645,stoneR=.227

// Turned rims share an axis parallel to the street vendor's shoulders.
function disc(b:Batch,c:number,x:number,r:number,d:number,inside=0,n=28){
  const pt=(i:number,l:number,v:number):V=>[x+l,cos(i*tau/n)*v,sin(i*tau/n)*v]
  const depth=d/2
  for(let i=0;i<n;i++){
    b.quad(c,pt(i,-depth,r),pt(i,depth,r),pt(i+1,depth,r),pt(i+1,-depth,r))
    if(inside)b.quad(c,pt(i,depth,inside),pt(i,-depth,inside),pt(i+1,-depth,inside),pt(i+1,depth,inside))
    for(const s of sides){
      const h=depth*s
      if(inside)b.quad(c,pt(i,h,inside),pt(i,h,r),pt(i+1,h,r),pt(i+1,h,inside))
      else b.tri(c,pt(i,h,0),pt(i,h,r),pt(i+1,h,r))
    }
  }
}

function chassis(stage:Stage){
  const {f,work:w,occupy}=stage
  // The travelling barrow rests on its two short legs. A shaft through
  // the top frame carries the small, fast stone and its leather belt.
  for(const s of sides){
    const x=s*.252
    beam(w.wood,green,f.pos(x,.684,.628),f.pos(x,.468,-.98),.081,.072)
    beam(w.wood,green,f.pos(x,.68,.611),f.pos(x,.858,.219),.074,.089)
    beam(w.wood,green,f.pos(x,.858,.229),f.pos(x,.855,.49),.091,.095)
    beam(w.wood,green,f.pos(x,.741,.469),f.pos(x,.907,-.145),.054,.071)
    beam(w.wood,oak,f.pos(x,.007,.392),f.pos(x,.831,.474),.072,.066)
    beam(w.wood,oak,f.pos(x,.016,-.713),f.pos(x,.558,-.261),.06,.062)
    w.iron.box(iron,f,x,headY,.312,.127,.144,.123)
    w.iron.box(iron,f,x,wheelY,-wheelZ,.126,.118,.141)
    rod(w.wood,oak,f.pos(x,.469,-.97),f.pos(x,.423,-1.312),.043,9)
    for(const n of [.295,-.361])w.wood.box(umber,f,x,.636,n,.111,.078,.099)
  }
  for(const [h,n] of [[.683,.568],[.351,.404],[.169,-.774],[.447,-.797]])
    w.wood.box(green,f,0,h,n,.654,.07,.057)
  // Two common external tangents between the drive and spindle pulleys.
  const y=headY-wheelY,z=headZ-wheelZ
  const normal=atan2(z,y),spread=acos((drive-pulley)/hypot(y,z))
  for(const side of sides){
    const a=normal+spread*side
    beam(w.wood,umber,f.pos(.177,wheelY+drive*cos(a),-wheelZ-drive*sin(a)),
      f.pos(.177,headY+pulley*cos(a),-headZ-pulley*sin(a)),.044,.017)
  }
  occupy(0,.222,.804,2.095)
  occupy(0,-.965,.742,.547)
}

function motion(stage:Stage){
  const fly=piece(stage.root,b=>{
    for(const [c,r,d,t] of [[green,.459,.093,.407],[iron,.468,.096,.453],[oak,.091,.197,0]])
      disc(b,c,0,r,d,t)
    disc(b,iron,0,.033,.771)
    for(let i=0;i<12;i++){
      const pt=(r:number):V=>[0,r*cos(i*tau/12),r*sin(i*tau/12)]
      rod(b,oak,pt(.06),pt(.419),.023)
    }
    disc(b,oak,.177,drive,.054,.21)
    for(const i of [0,1,2,3]){
      const a=i*PI/2
      rod(b,umber,[.177,0,0],[.177,.227*cos(a),.227*sin(a)],.021)
    }
    box(b,iron,-.316,.012,0,.04,.102,.056)
    rod(b,gilt,[-.295,.036,0],[-.424,.036,0],.021)
  })
  fly.position.set(0,wheelY,wheelZ)
  const stone=piece(stage.root,b=>{
    disc(b,0x948779,0,stoneR,.122,.021,50)
    for(const side of sides){
      disc(b,0xa69b8a,side*.063,.196,.006,.178,35)
      disc(b,iron,side*.073,.076,.022)
      for(let j=0;j<4;j++)oval(b,black,side*.081,.046*sin(PI*j/2),.046*cos(PI*j/2),.011,.011,5)
    }
    disc(b,iron,0,.021,.608)
    disc(b,umber,.177,pulley,.041)
    for(const side of sides)disc(b,gilt,.177+.023*side,pulley+.007,.006)
  })
  stone.position.set(0,headY,headZ)
  const pedal=piece(stage.root,b=>{
    box(b,umber,0,0,-.67,.089,.056,1.34)
    box(b,oak,.072,.041,-1.293,.257,.053,.346)
    box(b,iron,.021,0,-.498,.159,.048,.077)
  })
  const pinZ=.729,pinY=.191,arm=.498,link=.366,heel=1.304
  pedal.position.set(-.361,pinY,pinZ)
  const connector=piece(stage.root,b=>rod(b,iron,[0,0,0],[0,link,0],.015,7))
  const {actor,expression,plant,grasp,pose}=performer(stage.root,3,1)
  const centre=-.852
  actor.position.z=centre
  const knife=piece(stage.root,b=>{
    box(b,0xb7b6ac,-.044,.052,0,.464,.092,.012)
    box(b,0xdfded1,-.044,.012,0,.472,.016,.009)
    box(b,gilt,.188,.052,0,.02,.114,.037)
    rod(b,umber,[.17,.071,0],[.385,.081,0],.033,9)
    oval(b,gilt,.383,.082,0,.032)
  })
  const sparks=new Float32Array(2*3*26)
  const tails=new T.BufferGeometry()
  const position=new T.BufferAttribute(sparks,3).setUsage(T.DynamicDrawUsage)
  tails.setAttribute('position',position)
  const light=new T.LineBasicMaterial({color:0xffae3e,toneMapped:false})
  const spray=new T.LineSegments(tails,light)
  spray.frustumCulled=false
  stage.root.add(spray)
  const rnd=random(1840)
  const sprayData=Array.from({length:26},()=>({start:rnd(),speed:2.141+1.961*rnd(),rise:rnd()*1.22-.257,
    side:rnd()-.5,lifetime:rnd()*.192+.116}))
  stage.cue((time,d)=>{
    const a=time*tau/treadle,cycle=time%5.8
    // The second pass starts sooner, leaving a longer pause for inspection.
    const segment=cycle<2.9?cycle:cycle-2.55
    fly.rotation.x=a
    stone.rotation.x=a*drive/pulley
    // Close the crank-and-rocker linkage. The ankle follows the board
    // while the knee absorbs the remaining travel of each stroke.
    const y=wheelY+.036*cos(a)-pinY,z=wheelZ+.036*sin(a)-pinZ
    const radius=hypot(y,z)
    const pitch=atan2(y,z)+acos((arm*arm+radius*radius-link*link)/(2*arm*radius))
    pedal.rotation.x=PI-pitch
    connector.position.set(-.367,pinY+arm*sin(pitch),pinZ+arm*cos(pitch))
    connector.rotation.x=atan2(z-arm*cos(pitch),y-arm*sin(pitch))
    const load=smooth(segment,.46,.64)*(1-smooth(segment,2.29,2.533))
    const touch=segment>=.64&&segment<=2.29
    const reach=sin(tau*cycle/2.9)
    const edge=headY+stoneR
    const forward=.064*cos(a),slide=.122*reach
    knife.position.set(slide,edge+.133*(1-load),headZ+.042*(1-load))
    knife.rotation.x=-.285*load
    pose.pelvis.bone.position.set(-.073,-.019*load+.903,.009)
    pose.spine.bone.rotation.set(.194+.191*load+forward,.068*reach,-.087*reach)
    pose.chest.bone.rotation.x=.145
    pose.head.bone.rotation.set(.124+.163*load,slide*1.5-.314*(1-load),.092)
    plant(0,-.266,pinY+heel*sin(pitch)+.154,pinZ+heel*cos(pitch)-centre,PI-pitch,0,1)
    plant(1,.119,.093,-.061,0,.271,1)
    const h=knife.position.y,depth=knife.position.z-centre
    grasp(0,slide-.173,h+.127,depth-.029,-1.841,.227,-.304)
    grasp(1,slide+.273,h+.08,depth-.02,-1.456,.117,.127)
    expression(time+.811,d,.146,.114)
    spray.visible=touch&&d<25
    if(!spray.visible)return
    for(const [i,p] of sprayData.entries()){
      const t=(time+p.start)%p.lifetime
      for(const j of [0,1]){
        const v=Math.max(0,t-.028*j)
        position.setXYZ(i*2+j,p.side*v,edge+p.rise*v-4.9*v*v,headZ+p.speed*v)
      }
    }
    position.needsUpdate=true
  })
}

export function sharpener(parent:T.Group){
  const stage=staging(parent,wheel,'Skjærsliberen')
  chassis(stage)
  motion(stage)
  const {work:w,f,set,put,occupy,crowd}=stage
  const x=1.973
  set('table',x,.387,-.073)
  put('hawser',x,.805,.413,.18,.404)
  put('axe',x,.817,.202,.372)
  put('knife',x+.27,.808,.476,1.01,1.36)
  set('sack',1.479,1.232)
  set('pail',-1.145,.223)
  set('chest',-1.438,1.239,-.292)
  set('nested',2.769,.379)
  const post=x+.247
  w.wood.post(green,f.point(post,1.343),0,3.874,.081,.066,8)
  occupy(post,-1.343,.157,.157)
  w.wood.box(blue,f,post-.199,3.471,1.343,1.738,.094,.083)
  const u=post-.199
  // Hanging wooden cutlery makes a readable trade sign at a distance.
  for(const [i,tone] of [bone,red,cream].entries()){
    const v=u+(i-1)*.477
    rod(w.iron,iron,f.pos(v,3.429,1.27),f.pos(v,3.127,1.27),.017)
    w.wood.box(tone,f,v,2.836,1.214,.197,.628,.096)
    w.iron.box(gilt,f,v,2.514,1.213,.253,.061,.101)
    w.iron.box(0xb7b5ac,f,v,2.093,1.211,.154,.84,.042)
    w.iron.tri(0xb7b5ac,f.pos(v-.077,1.681,1.19),f.pos(v+.077,1.681,1.19),f.pos(v+.07,1.458,1.19))
  }
  crowd([-2.481,-.151,5],[1.281,.71,8],[2.143,.694,11],[1.19,1.961,19],[-.992,-1.987,4])
  return stage.finish()
}
