import type {Group} from 'three'
import {promenade} from '../company'
import {errands} from '../errands'
import {along,frame,type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {rectangle} from '../holmen/yard/plan'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {stableHorse} from '../rider'
import {sentryBox} from '../sentry'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {east,fence,green,height,hut,line,lower,moor,seats,signs,strand} from './site'

const oak=0x6d4931,tar=0x453123,iron=0x383731

function tether(w:YardWork,parent:Group,f:Frame,coat:number){
  const at=f.point(0,-1.85)
  for(const s of signs)w.body.wood.post(oak,f.point(s*1.11,0),-.037,1.311,.088,.082)
  rod(w.body.wood,oak,f.pos(-1.36,1.128,0),f.pos(1.36,1.128,0),.074,8)
  prop(rectangle(f,-1.274,1.274,-.091,.091))
  stableHorse(parent,at,height(at)+.036,Math.atan2(f.dx,f.dz),coat)
  onDuty(f.point(.916,-.872),at,3,'watch')
}

function gateWatch(w:YardWork,parent:Group){
  onDuty(fence.point(4.53,-2.682),fence.point(1.328,-3.15),12,'sentry')
  onDuty(fence.point(-2.127,-.874),fence.point(-1.246,-1.943),13,'talk')
  onDuty(fence.point(-1.15,-2.033),fence.point(-2.127,-.874),5,'watch')
  onDuty(fence.point(-.157,-2.868),fence.point(-2.127,-.874),16,'watch')
  tether(w,parent,along([1231.501,-1365.176],[1238,-1365.44]),6)
  const check=along([1017.823,-1271.665],[1015.979,-1271.073])
  sentryBox(w.body,check.point(-.921,.433),-1.153)
  onDuty(check.point(.367,.772),check.point(2.421,1.512),12,'sentry')
  onDuty([989.281,-1262.923],[986.618,-1262.132],8,'talk')
  onDuty([987.842,-1262.789],[989.281,-1262.923],4,'watch')
}

export function walk(w:YardWork,parent:Group){
  gateWatch(w,parent)
  promenade(line([1000.168,-1269.432],[985.228,-1266.343],[964.458,-1257.925],
    [944.317,-1247.486],[908.46,-1228.027],[873.778,-1207.438],[853.612,-1194.233],
    [847.261,-1188.16],[851.284,-1189.315],[878.441,-1197.231],[921.141,-1210.39],
    [954.367,-1219.471],[990.337,-1230.007],[1011.57,-1238.63],[1017.976,-1253.338],
    [1013.878,-1264.87]),317,[
      {at:11,clothes:[12,13]},{at:38,clothes:[16,4],pause:[127,8.7]},
      {at:72,clothes:[9]},{at:151,clothes:[1,3]},
      {at:204,clothes:[8,17],pause:[84,12.1]},{at:263.73,clothes:[4]}
    ])
  promenade([...east.slice(1,7),...green.slice(1,6).reverse()],377,[
    {at:31,clothes:[10,5],pause:[127,12]},
    {at:84,clothes:[15,9],pause:[25,6.42]},
    {at:139.28,clothes:[8]},{at:163.73,clothes:[12,13]},
    {at:268.17,clothes:[3,17],pause:[304,6.21]},{at:332.04,clothes:[1]},
  ])
  promenade([...strand.slice(1,10),...lower.slice(1,10).reverse()],677,[
    {at:37,clothes:[8,5],pause:[162,10.38]},
    {at:97.176,clothes:[4]},{at:138.813,clothes:[17,15]},
    {at:190.2,clothes:[5,9],pause:[267,8.53]},{at:244.32,clothes:[8]},
    {at:307,clothes:[13,12]},{at:453,clothes:[3]},{at:571.68,clothes:[4,5]},
    {at:617.55,clothes:[10]}
  ])
  for(const [i,f] of seats.entries()){
    if(i===2||i===6)continue
    const a=f.point(.873,.812),b=f.point(-.387,.951)
    onDuty(a,b,[10,18,3,14,9,16][i],'talk')
    onDuty(b,a,[4,5,8,7,5,4][i],'watch')
  }
}

export function gardenParty(w:YardWork){
  const f=hut.f,set=stand(f),put=dress(f)
  set('roundwood',1.64,.961,-.039,.829)
  set('pail',3.611,.552,0,.931)
  set('washTub',9.514,1.223,-.357,.96)
  const p=f.point(2.332,2.573),rnd=random(8411)
  w.body.wood.post(oak,p,.016,.828,.287,.252,12)
  w.trim.wood.post(0xb28958,p,.828,.833,.235,.234,12)
  prop(rectangle(f,2.043,2.615,2.284,2.862))
  put('axe',2.378,.837,2.547,-.392)
  for(let i=0;i<16;i++){
    const u=.53+rnd(),n=1.821+rnd()*.79,h=.061+.082*(i%3)
    const p=f.pos(u,h,n)
    rod(w.trim.wood,i%3?oak:0xa58051,p,f.pos(u+.274+rnd()*.33,h+.087,n+rnd()*.163),.069)
  }
  onDuty(f.point(.771,3.126),p,1,'stoop')
  onDuty(f.point(3.128,2.392),p,3,'watch')
  onDuty(f.point(9.526,2.081),f.point(9.514,1.16),10,'tend')
  onDuty([1243.171,-1587.053],[1242.6,-1589.7],2,'watch')
  onDuty([1244.716,-1590.272],[1243.537,-1590.799],3,'talk')
  onDuty([1243.537,-1590.799],[1244.716,-1590.272],5,'watch')
  onDuty([1249.199,-1594.984],[1250.886,-1595.491],1,'watch')
}

function snub(w:YardWork,f:Frame,u:number,n:number){
  const p=f.point(u,n)
  w.body.wood.post(tar,p,-.151,.923,.23,.192,9)
  w.body.iron.post(iron,p,.796,.876,.214,.214,9)
  w.trim.wood.post(0x93724f,p,.923,.932,.171,.171,9)
  groundContact(p,0,.654,.614,.741)
  prop(rectangle(f,u-.238,u+.238,n-.238,n+.238))
}

// The municipal water mask has a narrow outer arm here. Keep a path
// past the small capstan, the warp and the returns of the timber guard.
export function spit(w:YardWork){
  const f=frame([1337.111,-1274],1,0),set=stand(f)
  for(const n of [-20.611,-13.298,-6.216,1.353,9.713,17.114])snub(w,f,2.239,n)
  const g=along([1317.586,-1291.424],[1332.317,-1286.313])
  for(const s of signs){
    w.body.wood.box(oak,g,0,.841,s*.966,.299,1.689,.341)
    beam(w.body.wood,tar,g.pos(-.912,.129,s*.966),g.pos(0,1.108,s*.966),.187,.197)
    const a=s*1.304
    ring(w.body.wood,oak,g,0,1.042,a,.889,.078,0,18)
    for(let i=0;i<8;i++){
      const theta=.25*Math.PI*i
      rod(w.trim.wood,oak,g.pos(0,1.042,a),g.pos(1.071*Math.sin(theta),1.042+1.071*Math.cos(theta),a),.047)
    }
  }
  rod(w.body.wood,tar,g.pos(0,1.042,-1.417),g.pos(0,1.042,1.417),.142,10)
  rod(w.body.wood,0x92704b,g.pos(0,1.042,-.627),g.pos(0,1.042,.627),.284,12)
  prop(rectangle(g,-1.158,1.197,-1.471,1.47))
  for(const v of [.33,-.36])rod(w.trim.wood,0x917153,g.pos(.231,.846,v),g.pos(3.147,.071,v+.496),.029)
  onDuty(g.point(-1.21,1.564),g.point(-.463,1.213),3,'tend')
  onDuty(g.point(-.1,-2.014),g.point(.677,-1.254),5,'watch')
  set('cask',-4.173,10.189,.186)
  set('tub',-4.152,9.396,.25)
  set('cask',-3.573,10.924,.141)
  dress(f)('hawser',.112,.065,-19.742,.253,.783)
  onDuty(f.point(.733,-17.18),f.point(-5,-17),1,'watch')
  const h=along([1277.761,-1281.55],[1287.334,-1281.668])
  const stage=stand(h)
  for(let i=0;i<3;i++)stage('roundwood',i*4.477,0,.124*i)
  stage('wheel',-.329,1.523)
  stage('basket',3.196,1.234)
  onDuty(h.point(3.166,2.362),h.point(3.196,.653),11,'stoop')
  onDuty(h.point(-1.311,2.414),h.point(-.329,1.563),3,'tend')
  errands([...moor.slice(0,5),[1324,-1295.046],[1327,-1297.647],[1313.857,-1300.792],
    [1288.29,-1306.019],[1261,-1299.916],[1233.57,-1292.766],[1205.116,-1281.728]],[1,3,11,5],1.107,[0])
}
