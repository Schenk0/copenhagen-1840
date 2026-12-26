import {box} from '../gammelholm/layout'
import {Batch,type Frame,random} from '../geometry'
import {grasses} from '../holmen/garden'
import {shrubs} from '../latin/planting'
import {sides} from '../mason'
import {grass} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {turnings} from '../trinity/carving'
import {seat} from '../vestervold/walk'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {north,south} from './site'

export function orchard(w:YardWork,f:Frame,seed:number){
  const turf=new Batch(),rng=random(seed)
  const stems=grasses(w,f,rng),leaves=shrubs(w.trim,f,seed+154)
  const bloom=w.trim.get('chips'),bud=random(seed+583)
  function petals(x:number,n:number,h:number,r:number,tone:number){
    const y=h-.233
    const base=f.pos(x-.044,y,n+.027)
    for(let i=0;i<5;i++){
      const a=i*2.398,b=a+.613
      const u=x-.044+.056*Math.cos(a),v=n+.027+.056*Math.sin(a)
      const tip=f.pos(u+.12*Math.cos(b),y+.21*bud(),v+.121*Math.sin(b))
      bloom.tri(0x5b6d2d,base,tip,f.pos(u,y+.076,v))
      const q=bud()*.078
      const leaf=f.pos(x+r*Math.cos(a),h+q,n+r*Math.sin(a))
      const inner=f.pos(x,h-.026,n)
      bloom.tri(tone,inner,leaf,f.pos(x+r*Math.cos(b),h+q*.5+.026,n+r*Math.sin(b)))
      bloom.tri(tone,inner,f.pos(x+r*Math.cos(b),h+q*.5+.026,n+r*Math.sin(b)),
        f.pos(x+r*Math.cos(a+1.18),h+q,n+r*Math.sin(a+1.18)))
    }
    bloom.post(0xc39554,f.point(x,n),h-.022,h+.023,.031,.019,5)
  }
  function bed(x:number,n:number,l:number,d:number,flowers=true){
    turf.surface(0xb7af8c,box(f,x,n,l,d),()=>.047)
    for(const s of sides){
      const v=n+s*d/2
      w.body.stone.box(0x95816a,f,x,.081,v,l+.078,.161,.152)
      w.body.stone.box(0x998672,f,x+s*l*.5,.081,n,.144,.161,d)
      leaves.row(x-l*.44,v-.459*s,x+l*.44,v-.459*s,.477,.994)
      if(!flowers)continue
      const tones=[0xd8c399,0xb8594a,0xe1d6b7,0xb29762]
      const tint=tones[Math.floor(rng()*4)]
      for(let j=0;j<l*2.143;j++){
        const u=x+l*(.871*rng()-.43),h=.462+rng()*.366
        const a=v-s*(.331+.692*rng())
        rod(w.trim.wood,0x5b692d,f.pos(u,.065,a),f.pos(u-.061,h,a+.061),.012,4)
        petals(u-.061,a+.061,h,.061+.052*rng(),tint)
      }
    }
    for(let j=0;j<l*d*.657;j++){
      const u=x+l*(.5-rng()),v=n+d*(.5-rng())
      stems.tussock(u,v,.524+.844*rng())
    }
  }
  function finish(){
    turf.mesh(w.body.group,grass,false)
    leaves.finish()
    stems.finish()
  }
  return {bed,finish,leaf:leaves}
}

export function kitchenGardens(w:YardWork){
  const o=orchard(w,north(0,0),1714)
  for(const x of [19.446,27.481,40.596,48.791]){
    for(const n of [42.942,55.511])o.bed(x,n,6.21,9.396)
  }
  for(const x of [22.531,44.47])seat(w.body,north(x,-32.494,Math.PI),3.347)
  for(const x of [22.283,44.241]){
    o.leaf.row(x-5.984,28.788,x+5.661,28.788,1.129,1.864)
    o.leaf.row(x-7.013,65.942,x+6.948,65.942,.877,1.429)
  }
  o.bed(127.421,56.917,3.744,9.17,false)
  o.bed(141.966,58.104,6.79,18.781)
  o.bed(144.322,72.618,16.371,3.363,false)
  o.bed(90.663,62.288,16.531,5.697)
  o.bed(31.941,-29.741,3.677,12.445,false)
  o.bed(57.239,-50.583,9.411,4.364)
  o.finish()
}

function pump(w:YardWork,f:Frame){
  const p=f.pos
  turnings(w.body.stone,0x837767,f,0,0,[[.017,1.33],[.273,1.337],[.362,1.149],[.632,1.129],
    [.671,1.214],[.718,1.214],[.732,.937],[.313,.936]],16)
  w.body.get('water').post(0x738878,f.point(0,0),.239,.462,.99,.99,16)
  w.body.wood.box(0x765034,f,0,1.026,0,.293,2.147,.308)
  for(const y of [.764,1.401,1.989])w.body.iron.box(0x41392d,f,0,y,0,.349,.144,.361)
  rod(w.body.iron,0x4d4334,p(0,1.222,.087),p(0,1.139,.671),.072)
  rod(w.body.iron,0x433830,p(-.165,1.811,0),p(.178,1.816,.141),.065)
  rod(w.body.wood,0xb18a54,p(.106,1.806,.104),p(.959,1.139,.213),.047)
  dress(f)('pail',-1.446,.041,.86)
  prop(box(f,0,0,2.28,2.297))
}

export function courtyards(w:YardWork){
  const o=orchard(w,south(0,0),1801)
  o.bed(52.466,-21.279,12.07,8.489)
  o.bed(68.336,-22.466,8.612,12.694,false)
  o.bed(89.77,-17.722,7.838,5.72)
  o.bed(102.976,-18.663,5.678,7.176)
  o.bed(120.911,-21.077,7.412,13.653)
  o.bed(112.744,-111.359,14.419,7.286)
  o.leaf.row(102.783,-120.372,123.82,-120.372,1.243,2.077)
  o.leaf.row(65.93,-71.426,48.214,-71.426,.845,1.661)
  seat(w.body,south(89.644,31.124),2.921)
  seat(w.body,south(118.356,117.897),2.714)
  o.finish()
  pump(w,south(50.491,31.654))
  pump(w,at(south(93.449,91.133),0,0,-.441))
}
