import {along,dist,type P,random} from '../geometry'
import type {Chapel} from '../latin/craft'
import {sides} from '../mason'
import {runoff} from '../traffic'
import {turnings} from '../trinity/carving'
import {axis,court,pt,route,side,sideDoor,span} from './site'

const cobble=[0x978977,0x897963,0x998e7c,0x8c8173,0x998e7e,0x978878]

function kerb(w:Chapel,path:P[],seed:number,width=.253){
  const rnd=random(8415+seed)
  const b=w.trim.stone
  for(let i=1;i<path.length;i++){
    const a=path[i-1],z=path[i]
    const f=along(a,z),d=dist(a,z),p=f.pos
    let x=0
    while(x<d-.071){
      const size=.371+rnd()*.74
      const end=x+size+.257<d?x+size:d
      const high=.041+rnd()*.012
      const colour=cobble[Math.floor(rnd()*cobble.length)]
      const inner=width*(.464+.043*rnd())
      const outside=width*(.469+.04*rnd())
      const ring=(y:number,t:number)=>[
        p(x+t,y,-inner+t),p(end-.011-t,y,-inner+t),
        p(end-.019-t,y,outside-t),p(x+.01+t,y,outside-.009-t),
      ]
      const cap=ring(high,.019),edge=ring(high-.018,0),low=ring(-.044,0)
      b.quad(colour,cap[0],cap[1],cap[2],cap[3])
      for(let j=0;j<4;j++){
        const k=(j+1)%4
        b.quad(colour,cap[j],edge[j],edge[k],cap[k])
        b.quad(colour,edge[j],low[j],low[k],edge[k])
      }
      x=end
    }
  }
}

export function alleys(w:Chapel){
  // The paths under the arches in Rørbye turn back to hug the corner.
  // Leave the rougher crown of the road clear for handcarts.
  for(const s of sides){
    const x=s>0?13.561:-span
    const width=span-13.561
    const f=side(x,1.531,1,0)
    w.trim.drain(f,width,s*sideDoor-x,s>0?408:669)
    for(let i=-1;i<2;i++){
      const n=.291+i*.412+.416
      for(let j=-1;j<2;j++)w.trim.stone.box(cobble[3+i-j],court,s*sideDoor+.829*j,.006,n,.819,.047,.399)
    }
    const a=s>0?36.046:31.206,k=s>0?38.276:28.616
    const path=route([k,2.411],[a+.516*s,1.276],[a,-.007],[a,-4.413],[a+.684*s,-7.069],
      [a+1.141*s,-14.713],[a+1.053*s,-28.372],[a+.235*s,-38.431],[a+.241*s,-43.581],
      [a+.717*s,-44.663],[k,-45.283])
    kerb(w,path,42+s)
    runoff(path.slice(4,8))
    runoff(path.slice(7))
    runoff(path.slice(0,5).reverse())
    kerb(w,route([-33.36+s*2.311,1.281],[-33.36+s*2.527,-2.841],[-33.36+s*3.351,-5.682],
      [-33.36+s*3.346,-18.761],[-33.36+s*2.519,-21.547]),119+s,.213)
  }
  kerb(w,route([-12.943,8.196],[-12.211,8.611],[12.052,8.611],[12.972,8.181]),913,.298)
  const f=side(span,-4.717,0,-1)
  w.trim.drain(f,33.743,-1,446)
  w.trim.drain(side(-span,-21.171,0,1),16.934,-1,444)
  const g=side(40.366,-37.417,0,1)
  for(const n of [0,18.733])w.trim.drain(side(40.366,-37.417+n,0,1),12.873,-1,674)
  kerb(w,[g.point(13.073,1.357),g.point(18.64,1.357)],609)
  const x=side(-34.811,-35.721,0,1)
  w.trim.drain(x,12.84,-1,796)
  for(const s of sides){
    for(const d of [14.373,25.516]){
      const x=d*s,n=2.131
      turnings(w.trim.stone,0x8c7c69,axis,x,n,[
        [-.06,.224],[.139,.218],[.191,.191],[.543,.137],[.598,.151],[.628,.134],[.67,.071],[.679,0],
      ],9)
      w.trim.iron.post(0x444139,pt(x,n),.498,.566,.158,.146,10)
    }
  }
}
