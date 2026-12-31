import type {District} from '../district'
import type {P,Frame} from '../geometry'
import {look} from '../gates/site'
import {box,door,home,hospital,inside,passage,path,post,pt,rows,school,stores,watch,watchShed} from './site'
import {blocked,clear,flight,household,level,opening,rooms,solids,spindleWalk,wall} from './elephant'
import {groenneViews} from '../groennelade/site'
import {roadViews} from '../husargaard/site'

const cottages=rows.flatMap(r=>{
  const o=passage.find(p=>p.row===r)
  if(!o)return [box(r.f,0,r.width,0,-r.deep)]
  const x=door(r,o.i),room=rooms.find(q=>q.row===r)
  const l=room?x+room.l:r.width*o.i/r.count+.11,u=room?x+room.r:r.width*(o.i+1)/r.count-.11
  const t=room?wall:.26,gap=room?clear:opening
  return [box(r.f,0,l,0,-r.deep),box(r.f,u,r.width,0,-r.deep),
    ...[0,-r.deep+t].flatMap(n=>[box(r.f,l,x-gap,n,n-t),box(r.f,x+gap,u,n,n-t)])]
})
const a=inside(home.l),b=inside(home.r)
const between=(f:Frame)=>[f.point(0,3.98),f.point(0,-9.173)]
export const traverse=[...between(a),...between(b).reverse()]
export const diagonal=path([131,582],[164,574],[326,511],[464,452],[625,388],[762,341],[862,337])
const street=path([465,453],[465,783],[465,998])
const behind=pt(425,624)
const schoolyard=pt(1062,378)
const ward=hospital.f.point(0,-5.56)
const tower=pt(854,59)
const store=pt(1106,269)
export const nyboder:District={
  level,flight,
  blocked(p,y){
    const hit=blocked(p,y)
    if(hit!==undefined)return hit
    const [x,z]=p
    if(y<1.90||Math.abs(x-a.x)>29||Math.abs(z-a.z)>29)return
    for(const f of [a,b]){
      const u=(x-f.x)*f.dx+(z-f.z)*f.dz
      const n=(x-f.x)*f.dz-(z-f.z)*f.dx
      if(n<.22&&n>-7.91&&Math.abs(u)<.822)return true
      if(n<0&&n>-7.67&&u>-.99&&u<6&&y>2.223)return true
    }
  },
  sites:[
    {name:'Nyboder',x:behind[0],z:behind[1],omit:['Nyboder'],footprints:[...cottages,...solids]},
    {name:'Nyboders Vagt',x:watch.f.x,z:watch.f.z,omit:[],footprints:[watch.p,watchShed.p]},
    {name:'Søetatens Hospital',x:ward[0],z:ward[1],omit:[],footprints:hospital.footprints},
    {name:'Søetatens Drengeskole',x:schoolyard[0],z:schoolyard[1],omit:[],footprints:school.map(v=>v.p)},
    {name:'Krudttaarnet',x:tower[0],z:tower[1],omit:[],footprints:[post.p]},
    {name:'Ved Grønland',x:store[0],z:store[1],omit:[],footprints:stores.map(v=>v.p)}
  ],
  visits:[
    look('Nyboder',pt(303,519),pt(436,469),2.021,
      'Follow Adelgade past the watch and the rows of red roofs. In this part of the city the Navy housed its sailors and their families. The familiar yellow limewash probably came later.'),
    look('Nyboders Vagt',watch.f.point(-3.568,15.137),watch.f.point(7.446,-2.163),3.543,
      'A bell hangs in the timber frame behind the watch. Peter Meyn’s guardhouse dates from 1787. It stands between Ulvegade and Enhjørninggade on the old diagonal course of Adelgade.'),
    look('Enhjørninggade',a.point(-6.813,5.151),a.point(1.412,.324),1.628,
      'Look for the open door under a low red roof. Walk through the cottage and the shared yard to Rævegade. The small kitchen and the division of the rooms are interpretations.'),
    look('Ved Ildstedet',a.point(.18,-3.42),a.point(2.261,-1.693),1.182,
      'In the old houses two households could share the passage and the cooking fire. Look towards the garden. Limited space left the families little privacy.'),
    look('Rævegade',b.point(-11.286,6.18),b.point(12.024,.576),1.41,
      'The streets east of Adelgade took animal names. The fox, hare, camel and elephant are all neighbours. Along the fronts the house numbers run down one side of the street and back along the other.'),
    look('Søetatens Hospital',hospital.f.point(-2.107,8.369),hospital.f.point(1.424,-10.65),4.697,
      'A porter checks visitors at the gate. The naval hospital opened in 1806 for sailors and their families. Above the central door a carving shows a patient travelling in an open boat.'),
    look('Delfingade',pt(939,688),pt(942,572),2.117,
      'The higher rows belong to an expansion of Nyboder begun in the eighteenth century. Behind the street doors more than one family could live on each floor.'),
    look('Søetatens Drengeskole',pt(1017,444),pt(1075,400),2.605,
      'The Navy brought 240 boys to its new school on Gaasegade in 1816. They received food and uniforms and were enrolled for naval service. This outdoor lesson imagines a teacher calling on his pupils.'),
    ...household,...groenneViews,...roadViews
  ],
  passages:[diagonal,traverse,street,path([157,777],[829,777]),path([939,234],[939,692]),
    path([1019,301],[1019,596]),path([781,169],[781,751]),spindleWalk]
}
