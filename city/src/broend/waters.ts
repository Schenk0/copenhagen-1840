import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,type Frame,type P} from '../geometry'
import {paint} from '../materials'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,base,depth,left,pt,signs,tea,at,roses} from './site'
import {brass} from './joinery'

const dark=0x472d21,cherry=0x78442d,gold=0xd2a95b,sea=0x304f48
const waters=['CARLSBAD','PÜLLNA','MARIENBAD','EMSER','EGER','KISSINGEN','PYRMONT','DRIBURG','WILDUNGEN','SELTERS','BILIN']

function plaques(w:YardWork,f:Frame){
  const map=paint(2048,128,g=>{
    g.fillStyle='#192e2a'
    g.fillRect(0,0,2048,128)
    g.textBaseline='middle'
    g.textAlign='center'
    g.fillStyle=g.strokeStyle='#e7c787'
    const step=2048/waters.length
    for(const [i,name] of waters.entries()){
      const x=(i+.5)*step
      g.lineWidth=3
      g.strokeRect(x-step*.461,10,step*.922,108)
      g.font='22px Georgia, serif'
      g.fillText(String(i+1),x,39)
      g.font='bold 27px Georgia, serif'
      g.fillText(name,x,82,step*.858)
    }
  })
  const panel=new Batch()
  const a=f.pos(7.451,1.854,.201),b=f.pos(7.451,2.214,.201)
  const c=f.pos(1.562,2.214,.201),d=f.pos(1.562,1.854,.201)
  panel.quad(0xffffff,a,b,c,d)
  panel.mesh(w.body.group,new MeshStandardMaterial({map,side:DoubleSide,roughness:.637}),false)
}

function taps(w:YardWork){
  const {body,trim}=w
  const f=at(left,depth,left,0),x=depth/2
  body.wood.box(sea,f,x,1.546,.074,6.237,3.019,.175)
  body.stone.box(0xbdaa8d,f,x,.772,.21,6.111,.182,.477)
  body.stone.box(0xb8a789,f,x,.903,.467,6.202,.116,.068)
  course(body.wood,dark,f,x-3.23,x+3.23,2.887,[[-.072,.062],[-.059,.234],[.039,.327],[.19,.347],[.223,.01]])
  for(const y of [1.761,2.292,2.809,3.046])
    body.iron.box(brass,f,x,y,.177,6.185,.044,.058)
  plaques(w,f)
  for(const j of [1.409,7.597]){
    body.wood.box(cherry,f,j,1.481,.179,.251,2.946,.259)
    for(const y of [.186,2.789])body.iron.box(brass,f,j,y,.181,.321,.118,.316)
  }
  for(let i=0;i<11;i++){
    const u=x+(5-i)*.535
    const p=(h:number,n:number)=>f.pos(u,h,n)
    raised(trim.wood,0x597369,f,u,1.373,.161,.464,.579,.035,.023)
    rod(trim.iron,brass,p(1.382,.196),p(1.382,.222),.107,14)
    rod(trim.iron,gold,p(1.382,.212),p(1.382,.453),.037,9)
    rod(trim.iron,gold,p(1.382,.452),p(1.319,.514),.041,9)
    rod(trim.iron,brass,p(1.329,.511),p(1.267,.511),.041,9)
    rod(trim.iron,gold,p(1.348,.332),p(1.507,.332),.034,9)
    rod(trim.iron,dark,f.pos(u-.089,1.516,.332),f.pos(u+.089,1.516,.332),.027,7)
    sphere(trim.iron,gold,f,u,1.507,.332,.044)
  }
  // Standing service on the laboratory side leaves the central walk free.
  const table=at(218.288,depth,218.288,0)
  body.wood.box(dark,table,x,.553,0,6.022,.991,.574)
  body.wood.box(cherry,table,x,1.078,0,6.236,.107,.743)
  trim.iron.box(brass,table,x,1.053,.377,6.183,.036,.031)
  for(let i=-3;i<=3;i++){
    const u=x+i*.837
    raised(trim.wood,cherry,table,u,.552,.291,.671,.691,.041,.016)
    raised(trim.wood,dark,table,u,.552,.334,.611,.633,.041,.016)
  }
  const put=dress(table)
  put('pitcher',2.129,1.132,-.117,.414,1.126)
  put('saucers',3.014,1.132,-.042)
  put('decanter',4.682,1.132,.158)
  put('ledger',6.372,1.132,0,.248)
  for(let j=0;j<7;j++)beaker(w,table,3.463+.212*(j%4),1.132,.124-(j>3?.207:0))
  for(let i=0;i<4;i++)bottle(w,table,5.32+i*.171,1.132,-.041+.111*(i%2))
  trim.wood.box(cherry,f,x,3.132,.18,.931,.119,.552)
  trim.iron.box(brass,f,x,3.193,.18,.972,.031,.58)
  put('giltCrown',x,3.201,.112,0,.812)
  for(const s of signs){
    put('festoon',x+s*1.831,3.247,.071,0,.736)
    for(const a of [.607,3.053])
      rod(trim.iron,brass,f.pos(x+s*a,3.615,-.041),f.pos(x+s*a,3.615,.179),.062,8)
  }
}

function beaker({trim}:YardWork,f:Frame,u:number,y:number,n:number){
  turnings(trim.get('crownGlass'),0xc3e6dc,f,u,n,
    [[y,0],[y,.039],[y+.011,.041],[y+.143,.053],[y+.143,.048],[y+.016,.036]],12)
  turnings(trim.stone,0xbfb9a2,f,u,n,[[y+.139,.054],[y+.145,.054],[y+.145,.048]],12)
}

function bottle({trim}:YardWork,f:Frame,u:number,y:number,n:number){
  const points:P[]=[[0,0],[0,.055],[.031,.066],[.199,.062],[.22,.052],[.246,.023],[.318,.023],[.322,.029],[.341,.029]]
  turnings(trim.iron,0x334633,f,u,n,points.map(([v,r])=>[y+v,r]),12)
  trim.wood.post(0xad8a5d,f.point(u,n),y+.336,y+.36,.021)
  trim.stone.post(0xceb88f,f.point(u,n),y+.073,y+.157,.068,.066,12)
}

function settings(w:YardWork){
  const {body,trim}=w,put=dress(axis)
  for(const [i,[x,v]] of tea.entries()){
    const top=base+.851
    body.wood.box(cherry,axis,x,top-.041,v,1.957,.082,1.038)
    body.wood.box(dark,axis,x,top-.149,v,1.852,.153,.92)
    for(const s of signs)for(const d of signs){
      const u=x+.819*s,n=v+.396*d,p=pt(u,n)
      turnings(trim.wood,cherry,axis,u,n,[[base,.035],[base+.114,.047],[.523,.031],[.617,.061],[top-.133,.052]],8)
      trim.iron.post(brass,p,base,base+.051,.047,.044)
    }
    const sign=i===3?-1:1
    put('empireChair',x-.341,base,v-sign*.843,i===3?3.061:-.057)
    put('decanter',x+.188,top,v-.211,.273+i*.471,1.04)
    put('saucers',x-.51,top,v-.209,.771,.924)
    if(i===2)put('roseTray',x-.336,top,v+.077,1.113,.738)
    else put('pitcher',x-.227,top,v+.078,i*.713,.939)
    for(let k=0;k<3;k++)beaker(w,axis,x+.313+k*.195,top,v+.142)
    bottle(w,axis,x+.671,top,v-.21)
  }
  put('bornholm',251.974,base,.458,.113,1.116)
  put('standur',258.482,base,8.927,3.14)
  for(const x of roses){
    put('urn',x,base,8.276,0,1.139)
    put('roseTray',x,base+.861,8.266,.138*x,1.414)
  }
}

export function furnish(w:YardWork){
  taps(w)
  settings(w)
}
