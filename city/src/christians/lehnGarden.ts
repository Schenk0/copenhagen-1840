import {CanvasTexture} from 'three'
import {foliage,plant as specimen,Row} from '../rosenborg/plants'
import {local as park} from '../rosenborg/walks'
import {grassHeads} from '../rosenborg/grass'
import bloom from '../../assets/rosenborg/dandelion_01.webp'
import {Batch,along,dist,type P,random} from '../geometry'
import type {Chapel} from '../latin/craft'
import {shrubs} from '../latin/planting'
import {sides} from '../mason'
import {boards} from './stores'
import {turf} from './planting'
import {axis,local,pt,route,side} from './site'
import {bench,trees} from './lehnPlan'

function beds(){
  const p=document.createElement('canvas'),s=8
  p.width=104*s
  p.height=72*s
  const g=p.getContext('2d')!
  g.scale(s,s)
  g.translate(30,-43)
  g.lineJoin='round'
  g.lineCap='round'
  g.globalCompositeOperation='lighter'
  for(const path of [
    [[40.73,54.118],[62.08,54.118],[62.08,79.735],[40.73,79.735],[40.73,54.118]],
    [[52.079,50.2],[52.079,80.176],[56.997,82.33],[56.997,90.582]],
    [[38.315,65.358],[64.148,65.358]],
  ]){
    g.beginPath()
    for(const [x,n] of path)g.lineTo(x,n)
    g.strokeStyle='#200402'
    for(let i=0;i<8;i++){
      g.lineWidth=2.224-.146*i
      g.stroke()
    }
  }
  for(const [x,n] of trees){
    const c=g.createRadialGradient(x,n,0,x,n,3.951)
    c.addColorStop(0,'#00cbfd')
    c.addColorStop(.21,'#00a768')
    c.addColorStop(1,'#000000')
    g.fillStyle=c
    g.fillRect(x-4,n-4,8,8)
  }
  const m=new CanvasTexture(p)
  m.flipY=false
  return m
}
function boundary(w:Chapel,a:P,b:P,high:number){
  const f=along(pt(...a),pt(...b)),l=dist(a,b)
  w.body.get('whitewash').box(0xdac6a0,f,l*.5,high*.5,0,l,high,.324)
  w.body.stone.box(0x998874,f,l*.5,.194,0,l,.389,.379)
  w.body.stone.box(0xe4cfad,f,l*.5,high-.034,0,l,.191,.472)
  for(const s of sides)w.body.roof.quad(0x53463d,f.pos(0,high+.063,.276*s),f.pos(0,high+.267,0),
    f.pos(l,high+.267,0),f.pos(l,high+.063,.276*s),.159,l*.521)
}
export function lehnGarden(w:Chapel){
  boundary(w,[69.191,46.467],[69.191,84.471],2.837)
  boundary(w,[34.963,91.304],[42.487,91.304],2.411)
  boundary(w,[53.002,111.676],[59.787,111.676],3.082)
  boundary(w,[59.622,84.217],[65.195,84.217],2.276)
  boards(w,side(69.426,79.212,0,-1),0,0,.026,.642,2.411,0x444135,1)
  const land=new Batch()
  land.surface(0xffffff,route([34.927,46.051],[69.171,46.591],[69.174,84.413],[58.97,84.276],
    [58.769,88.233],[34.7,88.233]),()=>.026,p=>{
      const [x,n]=local(p)
      return [x,n-65]
    })
  const m=land.mesh(w.body.group,turf(beds()),false)
  if(m)m.name='Abraham Lehns Gaard · lysthave'
  const {plant,row,finish}=shrubs(w.trim,axis,1842),rng=random(1812)
  for(const [x,n] of trees)plant(x+.134,n-.293,1.321,2.779)
  for(const x of [36,67.781])row(x,47.661,x,82.319,1.418,1.999)
  for(const n of [47.976,82.381]){
    row(35.991,n,49.926,n,1.342,2.028)
    row(60.157,n,67.23,n,1.189,1.723)
  }
  for(const [x,n] of [[43,56],[54,56],[43,67.373],[54,67.373]]){
    const d=n<60?7.063:10.031
    for(const u of [x,x+6.483])row(u,n,u,n+d,.561,.769)
    for(const v of [n,n+d])row(x,v,x+6.483,v,.537,.717)
    for(let k=0;k<8;k++)plant(x+.734+rng()*4.83,n+.997+rng()*(d-2),.517+.391*rng(),1.241)
  }
  for(const [x,n] of bench){
    for(const s of sides){
      w.trim.wood.box(0x755739,axis,x,.49,n+s*.126,2.134,.063,.239)
      w.trim.wood.box(0x59422e,axis,x+s*.871,.254,n,.178,.452,.451)
    }
  }
  const grass=grassHeads()
  const stems=new Row(w.fine.group,'Lehns Gaard · græs',grass.geo,grass.material,388,false)
  const flowers=new Row(w.fine.group,'Lehns Gaard · mælkebøtter',specimen('dandelion'),foliage(bloom,.409),49,false)
  for(const [x,n] of trees.slice(0,-1)){
    for(let i=0;i<27;i++){
      const angle=rng()*Math.PI*2,r=.393+rng()*1.359
      const u=x+Math.sin(angle)*r,v=n+Math.cos(angle)*r
      const [a,b]=park(pt(u,v))
      const h=.63+.487*rng()
      stems.add(a,b,angle,h,.313*h,0xc0c97a,.692,.026)
      if(i<3)flowers.add(a,b,angle+.816,h,h,0xf5ebcc,1.063,.028)
    }
  }
  stems.upload()
  flowers.upload()
  finish()
}
