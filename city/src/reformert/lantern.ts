import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,frame,type P} from '../geometry'
import type {Workshop} from '../latin/craft'
import {sides} from '../mason'
import {paint} from '../materials'
import {rod} from '../moulding'
import {archTop,mould,pointed,sphere,tongue,turnings} from '../trinity/carving'
import {axis,centre} from './site'

const tau=Math.PI*2,eighth=tau/8,secant=1/Math.cos(eighth/2)
const copper=0x638575,fold=0x405e56,rim=0x789888,gold=0xffcc57
const at=axis.pos
function face(i:number,r:number){
  const a=i*eighth,c=Math.cos(a),s=Math.sin(a)
  return frame(axis.point(s*r,c*r),axis.dx*c-axis.dz*s,axis.dz*c+axis.dx*s)
}

// Apothems, in elevation. A narrow folded rib along each hip helps the
// two distinct bell-shaped caps read from the far side of the parade.
function metal(w:Workshop,colour:number,profile:P[],ribs=false){
  const rings=profile.map(([y,r]):P=>[y,r*secant])
  turnings(w.body.get('sheet'),colour,axis,0,0,rings,8,eighth/2)
  if(!ribs)return
  for(let i=0;i<8;i++){
    const a=(i+.5)*eighth
    const edge=([y,r]:P)=>at(r*Math.sin(a),y,r*Math.cos(a))
    for(let j=1;j<rings.length;j++)rod(w.trim.iron,fold,edge(rings[j-1]),edge(rings[j]),.028,4)
  }
}

function arcade(w:Workshop,r:number,low:number,top:number,width:number){
  const half=r*Math.tan(eighth*.5),spring=top-width-.283
  const b=w.body.get('sheet')
  for(let j=0;j<8;j++){
    const f=face(j,r)
    const head=pointed(f,0,spring,width,width)
    archTop(b,copper,head,0,top,10)
    archTop(b,fold,head,-.173,top,10)
    mould(b,rim,head,[[0,-.179],[0,.027],[.067,.049],[.084,-.014]],10)
    for(const s of sides){
      const x=s*(width+half)*.5
      b.box(copper,f,x,(top+low)*.5,-.081,half-width,top-low,.162)
      w.trim.iron.box(fold,f,s*(width+.027),(spring+low)*.5,.018,.052,spring-low,.049)
      for(const y of [spring,low+.049]){
        w.trim.iron.box(rim,f,x,y,.021,half-width+.098,.116,.108)
      }
    }
  }
}

function clock(w:Workshop){
  const tex=paint(320,320,g=>{
    g.fillStyle='#242624'
    g.fillRect(0,0,320,320)
    g.translate(160,160)
    g.strokeStyle='#e3ba69'
    for(const r of [95,139,145]){
      g.beginPath()
      g.arc(0,0,r,0,tau)
      g.lineWidth=r===145?5:2
      g.stroke()
    }
    g.textAlign='center'
    g.textBaseline='middle'
    g.font='bold 34px Georgia, serif'
    g.fillStyle='#ffdc87'
    for(const hour of ['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']){
      g.fillText(hour,0,-115,52)
      g.rotate(tau/12)
    }
    for(let j=0;j<48;j++){
      g.fillRect(-1.5,-151,3,j%4?5:10)
      g.rotate(tau/48)
    }
    g.font='bold 25px Georgia, serif'
    g.fillText('1731',0,56)
  })
  const b=new Batch(),y=21.394,d=.715
  for(const i of [0,4]){
    const f=face(i,1.614),p=f.pos
    w.body.iron.box(fold,f,0,y,.041,1.496,1.509,.237)
    b.quad(0xffffff,p(d,y-d,.165),p(d,y+d,.165),p(-d,y+d,.165),p(-d,y-d,.165))
    const a=8.75*tau/12
    const hand=(h:number,k=0)=>p(-Math.sin(a)*h+Math.cos(a)*k,y+Math.cos(a)*h+Math.sin(a)*k,.19)
    rod(w.body.iron,gold,hand(-.216),hand(.555),.024)
    w.body.iron.tri(gold,hand(.478,-.057),hand(.598),hand(.478,.057))
    sphere(w.body.iron,gold,f,0,y,.211,.058,7)
  }
  const clock=b.mesh(w.body.group,new MeshStandardMaterial({map:tex,side:DoubleSide,roughness:.7}),false)
  if(clock)clock.name='Reformert Kirke · 1731'
}

function bells(w:Workshop){
  const b=w.trim.iron
  for(const [x,r] of [[-.467,.355],[.43,.255]]){
    const y=23.54
    const shape:P[]=[[0,.812],[0,1],[.12,.97],[.278,.826],[.539,.714],[1.337,.586],[1.464,.438],[1.509,0]]
    turnings(b,0x927341,axis,x,0,shape.map(([h,a])=>[y+r*h,r*a]),12)
    b.post(0x433830,axis.point(x,0),y-.145,y+.621,.031)
    sphere(b,0x584e39,axis,x,y-.048,0,.061,6)
    b.box(0x544538,axis,x,y+.607,0,.122,.114,.643)
  }
  w.body.wood.box(0x624633,axis,0,24.133,0,2.116,.123,.16)
  for(const s of sides){
    b.box(0x483a2d,axis,s*.995,23.442,0,.109,1.49,.117)
    rod(b,0x483a2d,at(s*.995,24.081,0),at(s*.995,22.72,-.825),.061,4)
  }
}

function vane(w:Workshop){
  const b=w.body.iron
  b.post(fold,centre,33.553,37.5,.051,.035)
  sphere(b,gold,axis,0,34.146,0,.358,12,.391)
  sphere(b,gold,axis,0,35.799,0,.166,9)
  for(const i of [0,2]){
    const f=face(i,0)
    for(const s of sides){
      tongue(w.trim.iron,gold,f,0,34.418,0,[[0,0],[s*.079,.34],[s*.32,.623],[s*.351,.827],
        [s*.231,.923],[s*.141,.804],[s*.222,.759]],.032)
      tongue(w.trim.iron,gold,f,0,35.921,0,[[0,0],[s*.087,-.273],[s*.231,-.363],[s*.211,-.549],[0,-.743]],.026)
      rod(w.trim.iron,gold,f.pos(0,37.454,0),f.pos(.185*s,37.243,0),.032,5)
    }
  }
  const p=face(0,0).pos
  rod(b,gold,p(-.982,36.645,0),p(.823,36.645,0),.044)
  b.tri(gold,p(-1.058,36.645,0),p(-.228,36.862,0),p(-.228,36.464,0))
  b.quad(gold,p(.039,36.422,0),p(.039,36.892,0),p(.798,36.967,0),p(.68,36.483,0))
  b.tri(gold,p(.526,36.74,0),p(.838,36.366,0),p(.599,36.402,0))
  for(const k of [.188,.381,.564])sphere(w.trim.iron,gold,axis,k,36.969,0,.061,6)
}

export function lantern(w:Workshop){
  metal(w,copper,[[18.948,1.594],[22.183,1.594],[22.247,1.732],[22.413,1.714],[22.449,1.569],[22.716,1.569],[22.716,0]])
  clock(w)
  arcade(w,1.526,22.684,25.126,.367)
  bells(w)
  metal(w,fold,[[25.083,0],[25.083,1.588],[25.218,1.698],[25.319,1.847],[25.422,1.851]])
  metal(w,copper,[[25.42,1.851],[25.614,1.722],[25.821,1.65],[26.108,1.58],[26.389,1.451],
    [26.597,1.283],[26.933,1.037],[27.174,.963],[27.321,.962]],true)
  metal(w,rim,[[27.319,.962],[27.365,1.047],[27.484,1.051],[27.53,.967],[28.188,.967],
    [28.224,1.052],[28.322,1.059],[28.439,.94],[28.439,0]])
  arcade(w,.926,28.423,30.028,.24)
  metal(w,fold,[[30.026,0],[30.026,.981],[30.143,1.046],[30.196,1.134],[30.258,1.144]])
  metal(w,copper,[[30.256,1.144],[30.428,.992],[30.668,.903],[31.112,.853],[31.398,.794],
    [31.623,.704],[31.866,.504],[32.105,.298],[32.369,.181],[32.654,.119],[33.835,.075]],true)
  vane(w)
}
