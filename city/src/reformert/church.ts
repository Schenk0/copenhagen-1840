import {type Frame,type P,random} from '../geometry'
import type {Workshop} from '../latin/craft'
import {shifted,sides,wall} from '../mason'
import {rod} from '../moulding'
import type {Lettering} from './lettering'
import {bay,brick,granite,iron,light,sand} from './lights'
import {ionic,portal,sideDoor} from './portal'
import {axis,back,depth,east,eaves,front,half,west} from './site'

const projection=.244,breakHalf=3.124
const show=shifted(front,half,0),middle=shifted(show,0,projection)
const surfaces=[
  {f:show,w:half,lights:[-9.717,-5.326,5.326,9.717]},
  {f:shifted(east,depth,0),w:depth,lights:[-4.537,0,4.537]},
  {f:shifted(back,half,0),w:half,lights:[-9.716,-5.118,0,5.118,9.716]},
  {f:shifted(west,depth,0),w:depth,lights:[-4.537,0,4.537]},
]

function plinth({body,trim}:Workshop,f:Frame,a:number,b:number,vent:boolean){
  const count=Math.ceil((b-a)/1.392),du=(b-a)/count,rnd=random(Math.floor(f.x*10))
  wall(body.stone,0x645648,f,a,b,-.023,.582,-.014)
  const tones=[0x9a8b7e,0x978d80,0x8e8279,0x988875,0xa59884]
  for(let j=0;j<count;j++){
    const x=a+(j+.5)*du
    trim.stone.box(tones[Math.floor(tones.length*rnd())],f,x,.284,-.014,du-.013,.592,.092)
  }
  if(vent){
    const x=a+(b-a)*.589
    trim.iron.box(0x282728,f,x,.266,.042,.639,.322,.03)
    for(let i=-3;i<=3;i++)trim.iron.box(iron,f,x+i*.082,.266,.076,.026,.325,.043)
  }
}

// Mitre the eaves round the hips. Only the street front has the
// three-band architrave, with a strip of exposed brick above it.
function cornice(w:Workshop){
  const profile:P[]=[[-.552,-.032],[-.552,.092],[-.482,.151],[-.431,.161],
    [-.382,.296],[-.302,.316],[-.214,.437],[-.118,.484],[-.068,.593],[0,.609],[0,-.071]]
  for(const [i,{f,w:span}] of surfaces.entries()){
    for(let j=1;j<profile.length;j++){
      const at=(s:number,[h,n]:P)=>f.pos(s*(span+n),eaves+h,n)
      w.body.stone.quad(j===7?0xb7a286:sand,at(-1,profile[j-1]),at(-1,profile[j]),at(1,profile[j]),at(1,profile[j-1]))
    }
    if(i===0)continue
    for(const s of sides)w.trim.stone.box(granite,f,s*(span-.093),11.872,.037,.199,.17,.098)
  }
  for(const [y,h,out] of [[10.752,.129,.288],[10.913,.194,.329],[11.096,.18,.38],[11.235,.093,.438],[11.306,.064,.466]]){
    w.body.stone.box(sand,show,0,y,out*.46,2*half+.116,h,out)
    w.body.stone.box(light,middle,0,y,out*.46,6.703,h+.006,out)
  }
}

function pilasters(w:Workshop){
  const b=w.body.stone
  for(const s of sides){
    const lo=breakHalf,hi=half,x=s*(lo+hi)*.5
    b.box(sand,show,x,1.681,.081,hi-lo,.149,.22)
    b.box(light,show,x,1.774,.104,hi-lo,.079,.26)
    b.box(sand,middle,s*2.339,1.707,.072,1.614,.182,.276)
    for(const u of [7.543,11.948])ionic(w,show,s*u,1.789,10.692,.98)
    ionic(w,show,s*3.296,1.789,10.692,.699)
    ionic(w,middle,s*2.612,1.789,10.692,1.024)
    w.body.get('red').quad(brick,show.pos(s*lo,0,0),show.pos(s*lo,12.433,0),
      middle.pos(s*lo,12.433,0),middle.pos(s*lo,0,0))
    // The rainwater drops in the angle beside each half pilaster.
    const u=s*3.726
    rod(w.trim.iron,0x665d4f,show.pos(u,.36,.078),show.pos(u,11.968,.078),.063,7)
    for(const y of [.584,3.456,6.52,9.84])w.fine.iron.box(iron,show,u,y,.092,.166,.057,.137)
    rod(w.trim.iron,0x665d4f,show.pos(u,.36,.078),show.pos(u,.213,.296),.067,7)
  }
}

export function exterior(w:Workshop,letters:Lettering){
  const b=w.body.get('red')
  for(const [i,{f,w:span,lights}] of surfaces.entries()){
    const end=i===1||i===3
    const fill=(a:number,bayEnd:number)=>{
      wall(b,brick,f,a,bayEnd,.582,11.38)
    }
    let edge=-span
    for(const [j,x] of lights.entries()){
      if(i===0&&j===2){
        fill(edge,-breakHalf)
        edge=breakHalf
      }
      const door=end&&x===0
      fill(edge,x-.955)
      bay(w,f,x,210+i*6+j,i===2,door)
      if(door)sideDoor(w,f,letters,i===3)
      edge=x+.955
    }
    fill(edge,span)
    wall(b,brick,f,-span,span,11.38,eaves)
    if(i===2)plinth(w,f,-span,span,true)
    else for(const s of sides){
      const a=end?.638:breakHalf
      plinth(w,f,s<0?-span:a,s<0?-a:span,i===3||i===0&&s<0)
    }
  }
  pilasters(w)
  cornice(w)
  portal(w,middle,letters)
  // Seal the attic beneath the roof and the central projecting pediment.
  w.body.wood.box(0x453531,axis,0,12.403,0,2*half+.184,.142,2*depth+.18)
}
