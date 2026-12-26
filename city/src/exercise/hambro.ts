import {barrow} from '../carts'
import {type Frame,random} from '../geometry'
import {pt} from '../frelsers/site'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {stand,rectangle} from '../placement'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {prop} from '../world'
import {herd} from './sties'
import {leanTo,rig,sheds,sties} from './site'

const tar=0x493a2b,pine=0x7f5a37,oak=0x664a34,iron=0x4d4238,rope=0xab885e

// The three hatched footprints at the east end of Hambros Plads.
function stores(w:YardWork){
  for(const [i,r] of sheds.entries()){
    const high=i===0?5.136:i===1?3.558:6.754
    const front:Exterior={family:i===2?'straw':'render',wood:i===2?0x4c554d:0x564738,
      colour:[0xd8b582,0xb98760,0xbd9861][i],rows:[[1.325,2.673]],sash:0xd9c699,
      door:i===0?[1,4,7]:[2],bays:i===0?9:5,shutter:[0,1,3,4]}
    if(i===2)front.rows.push([3.754,5.244])
    buildWing(w,r,{front,back:{...front,door:[1]},end:{...front,bays:3,door:[1]},
      roof:{high,rise:i===0?5.54:3.72,tile:i===1?0x624a3d:0x983f2c,
        dormers:i===0?[7.04,15.857,24.21]:[],stacks:i===0?[.202,.806]:[],hip:.104}},1389+253*i)
  }
  const f=leanTo,p=f.pos
  w.body.wood.box(tar,f,10.384,1.485,-2.16,20.8,2.981,4.611)
  for(let i=0;i<20;i++)w.body.wood.box(i%2?oak:pine,f,10.384,.088+.149*i,-4.473,20.843,.142,.094)
  for(let i=0;i<=10;i++)w.body.wood.box(tar,f,2.071*i,1.551,-4.519,.174,3.126,.133)
  for(const x of [3.061,15.618]){
    for(const s of sides){
      const u=x+s*.489
      w.body.wood.box(0x465144,f,u,1.283,-4.666,.971,2.479,.119)
      for(const y of [.435,2.125])w.trim.iron.box(iron,f,u,y,-4.733,.641,.079,.034)
    }
  }
  w.body.roof.quad(0x9a4933,p(-.294,3.025,-4.901),p(-.294,4.591,.264),
    p(21.026,4.591,.264),p(21.026,3.025,-4.901),8.06,2.043)
  for(const x of [-.011,20.819])w.body.wood.tri(pine,p(x,2.96,-4.549),p(x,4.557,.253),p(x,2.97,.253))
}

function shearLegs({body,trim}:YardWork,f:Frame){
  const put=dress(f),p=f.pos
  for(const s of sides){
    rod(body.wood,oak,p(s*2.613,.044,0),p(-s*.244,9.842,1.496),.168,10)
    rod(body.wood,rope,p(s*2.465,.372,-4.292),p(0,8.981,1.362),.034)
    rod(body.wood,rope,p(s*2.465,.372,-4.292),p(s*2.512,.381,0),.028)
    body.wood.post(tar,f.point(s*2.465,-4.292),-.012,1.073,.226,.199)
    beam(body.wood,pine,p(2.511*s,.12,-4.63),p(2.511*s,.12,.646),.37,.252)
  }
  for(const y of [8.764,8.816,8.874,9.341,9.423])ring(trim.wood,rope,f,0,y,1.36,.293,.036,Math.PI*.5,12)
  trim.iron.post(iron,f.point(0,1.456),8.115,8.734,.217)
  for(const x of [-.168,.168])rod(trim.wood,rope,p(x,8.148,1.46),p(x,3.753,1.46),.028)
  trim.wood.post(tar,f.point(0,1.455),3.466,3.905,.203)
  ring(trim.iron,iron,f,0,3.368,1.457,.162,.033)
  put('hawser',.161,0,-1.088)
  prop(rectangle(f,0,-2.021,5.498,5.151))
  groundContact(f.point(0,-2),Math.atan2(f.dz,f.dx),5.27,5.63,.559)
  onDuty(f.point(3.242,-1.033),f.point(2,-1),24,'tend')
}

export function millYard(w:YardWork){
  stores(w)
  herd(w)
  shearLegs(w,rig(390.411,79.171,1.529))
  shearLegs(w,rig(488.19,42.68,.016))
  tally(rig(411.94,23.227))
  tally(rig(556.86,102.44,1.553))
  const r=random(40836)
  for(const [x,n,wid,deep] of [[393,94,5,3],[404,105,6,2],[413,82,4,3],[389,21,5,3],
    [414,30,7,3],[455,-11,6,3],[472,14,9,2],[508,24,8,2],[541,77,5,2],[577,108,5,3]]){
    const f=rig(x,n,r()*.148),put=dress(f)
    for(let i=0;i<wid;i++)for(let j=0;j<deep;j++){
      const d=j*.856
      put('cask',i*.844,0,d,r()*3,.926+r()*.109)
      if(j===1&&i<wid-1&&r()<.65)put('cask',i*.844+.418,.84,d-.337,r()*6,.814)
    }
    prop(rectangle(f,(wid-1)*.422,(deep-1)*.428,wid*.844,deep*.856))
  }
  for(const [x,n,a] of [[391,-26,.09],[405,-7,.354],[428,-18,.218],[455,2,.268],[483,-17,.149],
    [494,6,1.537],[395,28,.119],[387,52,1.482],[412,64,.078],[550,16,.21],[588,57,1.488],[553,115,.078]]){
    const f=rig(x,n,a),put=dress(f)
    for(let i=0;i<4;i++){
      const t=i%3?.011:-.008
      put('lumber',0,0,i*1.556,t,1.193)
      if(i!==3)put('deals',-.316,1.143,i*1.556,-t,1.184)
      if(i===0)put('hawser',.237,2.034,.112,.127)
    }
    prop(rectangle(f,0,2.292,5.642,6.097))
  }
  for(const f of sties){
    const put=stand(f)
    put('tub',-3.98,-9.455)
    put('sack',-4.771,-9.365,.627)
    put('pail',-5.221,-9.351,.326)
    onDuty(f.point(-4.213,-10.193),f.point(-4,-9),3,'stoop')
    onDuty(f.point(4.137,-10.545),f.point(4,-5.431),19,'watch')
  }
  for(const [x,n] of [[398,86],[541,83],[447,8],[504,-11],[577,69],[424,25]]){
    const f=rig(x,n,r()*.628)
    barrow(f.point(0,0),Math.atan2(f.dz,f.dx),r()>.5?'food':'cargo')
    onDuty(f.point(-1.681,.394),f.point(0,0),4,'watch')
  }
  onDuty(pt(426.16,-12),pt(437,-4),5,'haul')
  onDuty(pt(478,-6.53),pt(490,-6),1,'haul')
  onDuty(pt(579,49),pt(587,55),3,'haul')
  onDuty(pt(417,85),pt(416,86),17,'talk')
  onDuty(pt(416,86),pt(417,85),4)
}
