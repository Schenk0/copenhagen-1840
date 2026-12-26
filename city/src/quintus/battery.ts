import type {Group} from 'three'
import {bankLevel,east,surface} from '../christiansvold/site'
import {magazines} from '../christiansvold/works'
import {railwork} from '../defence/rail'
import {errands} from '../errands'
import {pt} from '../frelsers/site'
import {along,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {rectangle} from '../holmen/yard/plan'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {carriage} from '../orlog/christian'
import {at} from '../orlog/site'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {cannon,crest,ground,ridge} from './site'

const tar=0x493932,pine=0x795b3e,red=0x883b30,ivory=0xd9c899

// Open-fronted sentry boxes. The offset leaves the sentry and the
// strips of shadow under the canopy visible from the path.
export function guard(w:YardWork,f:Frame){
  const y=ground(f.point(0,0))
  const b=w.body.wood
  const p=(u:number,h:number,n:number)=>f.pos(u,y+h,n)
  b.box(tar,f,0,y-.064,0,1.28,.427,1.251)
  b.box(0x51332a,f,0,y+1.178,-.514,1.179,2.184,.084)
  b.box(red,f,0,y+2.271,0,1.328,.172,1.227)
  for(const s of sides){
    b.box(red,f,s*.526,y+1.18,0,.117,2.222,1.086)
    b.box(red,f,s*.501,y+1.18,.525,.174,2.251,.158)
    for(let i=0;i<5;i++){
      const h=.213+i*.413
      const a=s*.411,d=s*.591
      w.trim.wood.quad(ivory,p(a,h,.614),p(a,h+.204,.614),p(d,h+.337,.614),p(d,h+.133,.614))
    }
    const a=p(s*.748,2.297,.81),d=p(s*.748,2.297,-.67)
    const c=p(0,2.879,-.67),e=p(0,2.879,.81)
    b.quad(tar,a,d,c,e)
    beam(b,ivory,a,e,.082,.106)
    rod(w.trim.wood,tar,p(.582*s,.651,.194),p(.582*s,1.86,.194),.021)
  }
  b.tri(red,p(-.675,2.321,.621),p(0,2.814,.621),p(.675,2.321,.621))
  sphere(w.trim.iron,0xd4a74e,f,0,y+2.914,.714,.088)
  prop(rectangle(f,-.62,.62,-.54,.573))
  onDuty(f.point(.441,1.123),f.point(-.397,8),12,'sentry')
}

// Woven baskets of earth and brushwood bank up the gun stations.
function gabion({body,trim}:YardWork,f:Frame){
  const h=ground(f.point(0,0))
  const top=h+1.149
  turnings(body.wood,0x765737,f,0,0,[[h-.221,.304],[top-.084,.414],[top,.408],[top,.002]],9)
  for(let i=0;i<9;i++){
    const a=i*Math.PI*2/9
    const to=(h:number,r:number)=>f.pos(Math.cos(a)*r,h,Math.sin(a)*r)
    rod(trim.wood,0xb28e5a,to(h-.139,.296),to(top+.049,.426),.025,5)
  }
  for(const t of [.089,.356,.586,.792,1]){
    const r=.333+t*.099,y=h+1.101*t
    turnings(trim.wood,0x90714d,f,0,0,[[y-.052,r-.025],[y,r],[y+.044,r-.026]],9)
  }
  turnings(body.wood,0x504231,f,0,0,[[top,.378],[top+.065,.313],[top+.112,0]],8)
  prop(rectangle(f,-.34,.34,-.34,.34))
}

export function artillery(w:YardWork){
  for(const [i,f] of cannon.entries()){
    const h=Math.max(...sides.flatMap(s=>sides.map(t=>ground(f.point(s*1.916,t*1.463)))))+.165
    w.body.wood.box(tar,f,.098,h-.571,0,3.535,.954,2.824)
    for(let j=0;j<12;j++){
      w.body.wood.box(j%2?0x816449:pine,f,-1.558+j*.302,h-.065,0,.296,.138,2.878)
      for(const s of sides)w.trim.iron.box(0x322c25,f,-1.558+j*.302,h+.009,s*1.274,.036,.023,.032)
    }
    carriage(w,f,h)
    for(const s of sides){
      const x=1.177
      w.body.wood.box(tar,f,x,h+.078,s*.587,.284,.154,.263)
      beam(w.trim.wood,pine,f.pos(-1.313,h+.059,s*.97),f.pos(1.472,h+.102,s*1.13),.056,.059)
    }
    if(i%2===0){
      dress(f)('hawser',-.466,h+.002,-1.074,.211,.65)
      const u=i?.689:.331
      for(let j=0;j<3;j++)for(let a=0;a<3-j;a++)for(let k=0;k<3-j;k++){
        sphere(w.trim.iron,0x383633,f,u-.851+.222*a+.111*j,h+.117+j*.167,.836+.222*k+.111*j,.109,6)
      }
    }
    for(const n of [-2.552,-3.557,-4.531])if(i<6)gabion(w,at(f,1.374,n))
  }
  const stand=at(ridge,10.887,-9.246,Math.PI*.75)
  guard(w,stand)
  const station=at(ridge,30.217,-10.728,.045)
  for(const [x,n] of [[-.83,1.333],[.263,1.383],[-.518,2.163],[.562,2.332]]){
    const y=ground(station.point(x,n))
    dress(station)('cask',x,y,n)
    prop(rectangle(station,x-.322,x+.322,n-.322,n+.322))
  }
  for(const i of [1,3,6]){
    const f=cannon[i]
    onDuty(f.point(-2.817,1.327),f.point(0,0),i===6?13:3,'watch')
    onDuty(f.point(-1.166,2.131),f.point(0,0),3,i===3?'stoop':'tend')
  }
  errands([[-2,-6.244],[12,-5.921],[36,-4.644],[51,-4.71],[58,-6.92],
    [53,-12.63],[44,-14.399],[21,-16.3],[6,-13],[-2,-11.351]]
    .map(([x,n])=>ridge.point(x,n)),[13,3,12,3],.981,[3])
  guard(w,along([1822.21,-1130.41],[1821.24,-1135.41]))
  guard(w,along([1920,-1164],[1919,-1161]))
  const p=along([1947,-1154.531],[2004,-1160.201])
  const outbound=[0,24,46,74,95].map(x=>p.point(x,-.633))
  const back=[97,72,48,21,-1].map(x=>p.point(x,.825))
  errands([...outbound,...back],[12,3,13],1.239,[1])
  errands([[1816,-1134],[1814,-1151],[1814,-1172],[1818,-1182],[1853,-1197],[1887,-1186],
    [1906,-1180],[1912,-1175],[1903,-1176],[1888,-1181],[1853,-1193],[1821,-1181],[1818,-1170],
    [1819,-1145],[1819,-1134]],[12,3,13,3],1.162,[1])
}

export function magazine(w:YardWork,index:number){
  const {face:f,w:width}=magazines[index]
  const x=index%2?width-5.111:5.473
  guard(w,at(f,x,4.717,index%2?-.678:.827))
  const place=at(f,width-x,4.942,.099)
  const cask=dress(place)
  for(const u of [-.641,.44]){
    const y=ground(place.point(u,0))
    cask('cask',u,y,0)
    prop(rectangle(place,u-.321,u+.321,-.339,.339))
  }
  onDuty(place.point(.534,1.094),place.point(0,0),3,'tend')
  if(index%2)onDuty(place.point(-.869,1.653),place.point(.534,1.094),4,'talk')
  const loop:P[]=[[-4.5,5],[.5,8],[width-1,8],[width+4,3],[width+4,-13],
    [width-1,-18],[.5,-18],[-4.5,-14]]
  errands(loop.map(p=>f.point(...p)),index===5?[3,12,4]:[13,3],1.082,[0])
}

export function sentries(w:YardWork,start:number,end:number){
  const path:P[]=[]
  for(let i=start;i<=end;i+=21)path.push(crest(i,1.037))
  for(let i=end;i>=start;i-=21)path.push(crest(i,-1.046))
  const patrol=start>1600?[13,12,3,13,12,3,4,13]:[3,12,13,3,13,4,12]
  errands(path,patrol,1.191,[0,3].filter(i=>patrol[i]===3))
  const a=crest(start+42,2.951),b=crest(start+43,2.951)
  guard(w,at(along(a,b),0,0,-.331))
  const u=end-28
  const f=along(crest(u,2.898),crest(u+1,2.898))
  const h=bankLevel(f.point(0,0))??0
  if(h>4){
    const put=dress(f)
    put('case',0,h-.039,0)
    put('board',0,h+.313,0)
    put('saw',.009,h+.373,0,.033)
    prop(rectangle(f,-.425,.425,-.303,.303))
    onDuty(f.point(.042,-.627),f.point(0,0),3,'stoop')
  }
  for(const x of [2.717,3.62,4.555])gabion(w,at(f,x,0))
}

export function rails(parent:Group){
  for(const [i,[start,end]] of [[564,621],[783,871],[962,1026],[1043,1138],
    [1221,1331],[1422,1494],[1577,1697],[1782,1863],[1924,2001],[2081,2197]].entries()){
    railwork(parent,start,end,9852+i,(t,n)=>east.stroll(t,-(n??0)),pt,surface)
  }
}
