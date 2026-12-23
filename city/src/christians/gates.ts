import {along,dist,frame,random,type Frame} from '../geometry'
import {type Chapel,iron} from '../latin/craft'
import {sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {mould,outline,pointed,sphere,turnings} from '../trinity/carving'
import {base,face,granite} from './lights'
import {pt,side} from './site'
import {aperture,gate,fenceN,opening,south,walls} from './yardPlan'

const paint=0x5d6658,bar=0x6a7264,wet=0x42463e,grain=0x897458
const vase=0xb6ac92

// Berner's vases crowned timber posts. The closed boards around the two
// burial grounds are separate from the open work across Strandgade.
function post(w:Chapel,f:Frame,x:number,main:boolean,large=false){
  const r=large?.226:.149,h=large?2.395:2.069
  const {body,trim,fine}=w
  body.stone.box(granite,f,x,.226,0,2*r+.086,.452,2*r+.086)
  body.wood.box(paint,f,x,h*.5+.201,0,2*r,h-.402,2*r)
  trim.wood.box(wet,f,x,.543,0,2*r+.026,.249,2*r+.026)
  for(const s of sides){
    raised(trim.wood,bar,f,x,h*.5+.228,s*r,r*1.516,h-1.024,.033*s,.035)
    trim.wood.box(paint,f,x,h*.5+.228,s*(r+.032),r*1.236,h-1.103,.012)
  }
  for(const [y,b,d] of [[-.157,.046,.048],[-.059,.063,.133],[.023,.124,.091],[.083,.174,.071]]){
    trim.wood.box(y<-.03?paint:bar,f,x,h+y,0,2*r+b,d,2*r+b)
  }
  body.wood.box(large?vase:paint,f,x,h+.128,0,2*r+.079,.132,2*r+.079)
  if(main){
    const scale=large?1:.713
    turnings(trim.wood,vase,f,x,0,[
      [.006,.17],[.071,.184],[.108,.163],[.152,.107],[.204,.094],[.23,.137],
      [.263,.14],[.273,.105],[.314,.18],[.381,.211],[.471,.234],[.497,.251],
      [.53,.247],[.545,.217],[.639,.178],[.709,.151],[.735,.181],[.786,.179],[.796,.088],
      [.833,.047],[.861,.037],
    ].map(([y,d])=>[h+.19+y*scale,d*scale]),12)
    sphere(trim.wood,vase,f,x,h+.19+.887*scale,0,.063*scale,8)
    for(const s of sides){
      outline(fine.wood,vase,f,x+s*.231*scale,h+.19+.575*scale,0,.074*scale,.109*scale,.021*scale,11)
      for(const q of sides){
        const a=f.pos(x+q*.178*scale,h+.19+.402*scale,s*.124*scale)
        const b=f.pos(x,h+.19+.336*scale,s*.198*scale)
        rod(fine.wood,vase,a,b,.018*scale,5)
      }
    }
  }else{
    turnings(trim.wood,bar,f,x,0,[[h+.184,r+.078],[h+.316,.028],[h+.323,0]],4,Math.PI*.25)
  }
}

function bars(w:Chapel,f:Frame,start:number,end:number,door:boolean){
  const gap=end-start,count=Math.round(gap/.147),x=(start+end)*.5
  const c=door?paint:bar
  const h=door?1.791:1.571
  w.body.wood.box(wet,f,x,.201,0,gap,.151,.117)
  w.body.wood.box(c,f,x,.298,0,gap,.093,.149)
  w.body.wood.box(paint,f,x,h,0,gap,.117,.123)
  w.body.wood.box(c,f,x,h+.074,0,gap,.048,.155)
  for(let i=0;i<count;i++){
    const a=(i+.5)/count,u=start+gap*a
    const top=h+.237+.219*(door?Math.sin(a*Math.PI*.5):1-Math.sin(a*Math.PI))
    w.body.wood.box(c,f,u,(top+.337)*.5,0,.072,top-.334,.072)
    w.trim.wood.post(c,f.point(u,0),top-.027,top+.104,.051,0,4)
  }
  if(door){
    for(const u of [start+.042,end-.047])w.body.wood.box(paint,f,u,1,0,.131,1.79,.139)
    rod(w.trim.wood,c,f.pos(start+.047,h,-.064),f.pos(gap+start-.052,.311,-.064),.049,4)
    for(const y of [.331,h-.038]){
      w.trim.iron.box(iron,f,end-.352,y,-.101,.776,.079,.047)
      w.trim.iron.box(iron,f,end-.03,y,-.121,.065,.201,.076)
      for(const x of [end-.174,end-.638])rod(w.fine.iron,iron,f.pos(x,y,-.077),f.pos(x,y,-.159),.021,5)
    }
    w.trim.iron.box(iron,f,start+.092,1.026,-.074,.146,.204,.043)
    outline(w.fine.iron,0x897249,f,start+.104,.949,-.167,.077,.089,.014,11)
  }
}
function gateway(w:Chapel,f:Frame,r:number,a:number,d:number,main:boolean){
  for(const s of sides){
    const x=s*r,end=s<0?a:d
    const u=x+s*(main?1.646:1.793)
    const p=f.point(x,0),g=frame(p,f.dz,-f.dx)
    const n=main?1.399:.608
    post(w,f,x,main,true)
    post(w,f,u,main)
    bars(w,f,Math.min(x,u),Math.max(x,u),false)
    bars(w,g,-r+.093,-.059,true)
    if(main){
      const b=s<0?end+.091:end-.091
      bars(w,f,Math.min(b,u),Math.max(b,u),false)
      post(w,f,b,false)
    }
    w.body.stone.box(granite,f,x,.081,.217,.492,.162,n)
    for(const sign of sides)w.trim.iron.box(iron,f,x,1.614+sign*.697,s*.219,.326,.047,.061)
  }
  if(main){
    w.body.stone.box(base,f,0,.048,0,r*2,.096,.406)
    for(const s of sides){
      const x=s*(r-.463)
      turnings(w.body.stone,granite,f,x,.468,[[.031,.235],[.158,.213],[.502,.148],[.546,.167],[.605,.125],[.651,0]],9)
    }
  }
}

export function gates(w:Chapel){
  gateway(w,side(gate,fenceN,1,0),aperture,-6.151-gate,8.514-gate,true)
  gateway(w,side(south,opening,0,-1),1.534,0,0,false)
  const randomUnit=random(1794)
  function boards(f:Frame,length:number,h:number,c:number){
    const count=Math.ceil(length/.213),step=length/count
    const spans=Math.ceil(length/2.861),bay=length/spans
    for(let i=0;i<spans;i++){
      const extent=h-.218,centre=(i+.5)*bay
      const x1=centre-bay*.5,x2=centre+bay*.5
      w.body.wood.box(c,f,centre,extent*.5+.172,.009,bay+.004,extent+.167,.072)
      w.body.wood.box(wet,f,centre,.186,0,bay+.023,.194,.095)
      w.body.wood.box(c,f,centre,h+.021,0,bay+.024,.081,.147)
      for(const y of [h-.231,.411])w.trim.wood.box(c,f,centre,y,.053,bay,.127,.088)
      for(const x of i?[x2]:[x1,x2]){
        w.body.wood.box(wet,f,x,h*.5+.057,.051,.157,h+.131,.171)
        w.body.wood.box(c,f,x,h+.149,.049,.186,.061,.19)
      }
    }
    for(let i=0;i<count;i++){
      const colour=randomUnit()<.813?c:randomUnit()<.5?grain:0x5a4f3d
      const half=h-.194+randomUnit()*.044
      w.trim.wood.box(colour,f,(i+.5)*step,half*.5+.161,0,step-.008,half,.105)
    }
  }
  for(const [i,points] of walls.entries()){
    const h=(i===10?2.064:1.703)+randomUnit()*.37
    for(let j=1;j<points.length;j++){
      const a=pt(...points[j-1]),b=pt(...points[j])
      boards(along(a,b),dist(a,b),h,i===10?0x635540:0x71624e)
    }
  }
  // The shallow blind arches in the base of the Wildersgade wall
  // are the one survivor attributed to the first half of the 1800s.
  const f=side(south,opening,0,-1),g=side(south-.209,opening,0,1)
  for(const [a,b] of [[opening-24.075,-3.324],[3.327,opening+19.243]]){
    const len=b-a,u=(a+b)*.5,h=2.286
    w.body.get('straw').box(0xb9a382,f,u,h*.5,-.047,len,h,.303)
    wall(w.body.get('render'),0xd5c4a4,f,a,b,.327,h,.119)
    w.body.stone.box(base,f,u,.171,-.052,len,.348,.509)
    w.body.stone.box(face,f,u,h-.036,-.049,len,.151,.484)
    for(const s of sides){
      w.body.roof.quad(0x87523b,f.pos(a,h+.231,-.053),f.pos(b,h+.231,-.053),
        f.pos(b,h+.048,-.048+s*.309),f.pos(a,h+.048,-.048+s*.309),len*.503,.224)
    }
    rod(w.trim.wood,0x874936,f.pos(a,h+.24,-.05),f.pos(b,h+.24,-.05),.072,7)
    const count=Math.round(len/2.721),bay=len/count
    for(let i=0;i<count;i++){
      const x=-b+(i+.5)*bay,r=bay*.5-.183
      for(const s of sides){
        w.body.get('straw').box(0xc3b190,g,x+s*(r+.09),1.136,.064,.186,2.274,.154)
      }
      const arch=pointed(g,x,1.774,r,.307)
      mould(w.trim.get('straw'),0xbca07b,arch,[[0,-.013],[0,.137],[.171,.149],[.174,-.013]],13)
    }
  }
  for(const n of [37.873,40.821])post(w,side(25.209,n,0,1),0,false)
  for(const [x,n] of [[22.183,12.917],[24.791,14.206],[31.21,-.541],[31.21,-3.106]]){
    w.body.stone.box(base,side(x,n,1,0),0,.211,0,.276,.422,.279)
    w.trim.stone.box(face,side(x,n,1,0),0,.421,0,.301,.067,.31)
  }
}
