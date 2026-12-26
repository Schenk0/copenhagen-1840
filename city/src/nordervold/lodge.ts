import {through,hang} from '../archway'
import {along,dist,type Frame,random} from '../geometry'
import {mansard,stacks,teal} from '../holmen/yard/exterior'
import {face} from '../holmen/yard/plan'
import {shifted,sides} from '../mason'
import {rod} from '../moulding'
import {dormer} from '../pitched'
import {pt} from '../rosenborg/site'
import {beam} from '../timbers'
import {buildWing,front,type Exterior,type YardWork} from '../wing'
import {bayHouse,gardenWalls,gateAt,lodge,shop,wash} from './site'

const ochre=0xd4ae71,ash=0xc5ac8e,tile=0x8e4632,light=0xe6d6b7

export function quarters(w:YardWork){
  const high=7.45
  const skin:Exterior={family:'render',colour:ochre,bays:9,rows:[[1.115,3.031],[4.447,6.585]],
    sash:light,wood:teal,cap:light}
  for(let i=0;i<4;i++){
    const {w:width,f}=face(lodge,i)
    const x=i===2?width-gateAt:gateAt
    front(w,f,width,high,i%2?{...skin,closed:true}:i?{...skin,door:[6],shutter:[4,7]}:skin,1688+i*12,
      i%2?undefined:{x,w:lodge.gate[2],top:3.72})
    if(i%2)continue
    for(const a of [2.763,7.081,11.326,15.711,20.095]){
      dormer(w.body,f,a,high+.452,-.138,1742+Math.floor(a),false,tile)
    }
    for(const u of [.307,width-.307]){
      w.body.stone.box(ash,f,u,3.743,.053,.379,7.063,.132)
    }
    w.body.stone.box(0xdac6a6,f,width*.5,3.948,.053,width,.126,.178)
  }
  through(w.body,w.trim,lodge,2.573,1.147,false,teal)
  mansard(w,lodge,high,2.417,5.495,tile,1.06,false)
  stacks(w,lodge,high+5.495,[.067,.464,.929],ash)
  for(const i of [1,3]){
    const {w:d,f}=face(lodge,i)
    const p=f.pos
    const brick=w.body.get('render')
    brick.quad(ochre,p(0,high,0),p(1.06,high+2.417,0),p(d-1.06,high+2.417,0),p(d,high,0))
    brick.tri(ochre,p(1.06,high+2.416,0),p(d*.5,high+5.495,0),p(d-1.06,high+2.416,0))
    for(const x of [3.665,d-3.665]){
      w.body.wood.box(teal,f,x,high+1.314,0,.661,1.266,.073)
      for(const s of sides)w.trim.wood.box(ash,f,x+s*.289,high+1.314,.038,.071,1.281,.096)
    }
  }

  const small:Exterior={family:'straw',colour:0xb99772,bays:7,rows:[[1.058,2.689]],sash:ash,wood:teal}
  buildWing(w,wash,{
    front:{...small,door:[3]},back:{...small,door:[1],shutter:[4,5]},
    roof:{high:3.556,rise:3.561,tile:0x9c5e45,dormers:[3.296,10.38,17.432],stacks:[.222,.777]}
  },1811)
  const long:Exterior={...small,family:'render',colour:0xd9bf89,bays:17,rows:[[.517,3.311]]}
  buildWing(w,bayHouse,{
    front:{...long,bays:13,blind:[1,3,7,9,10,12],shutter:[0,2,5,6,8]},
    back:{...long,door:[3,8,13]},end:{...small,bays:3},
    roof:{high:3.96,rise:4.181,tile:0x834634,dormers:[7.715,28.133,49.208],stacks:[.391,.728]}
  },1752)
  buildWing(w,shop,{
    front:{...small,blind:[2,4]},back:{...small,door:[1,3,6]},end:{...small,bays:3},
    roof:{high:3.263,rise:4.261,tile:0x94573e,stacks:[.684]}
  },1794)
  // Half-timbered gable, small glazed doors and the crook on the flue
  // follow Juuel's view across the pots in the gardener's working yard.
  const g=shifted(face(bayHouse,2).f,bayHouse.w*.5,0)
  const x=3.211,y=5.644,p=g.pos
  w.body.get('render').quad(0xcfb176,p(-x,3.722,.039),p(-x,y,.039),p(x,y,.039),p(x,3.722,.039))
  w.body.get('render').tri(0xd5b87d,p(-x,y,.039),p(0,y+2.457,.039),p(x,y,.039))
  for(const s of sides){
    w.body.get('straw').tri(0xba9d76,p(s*x,3.96,-1.715),p(s*x,3.96,.041),p(s*x,y,.041))
    w.body.roof.quad(tile,p(s*(x+.165),y-.067,.318),p(0,y+2.556,.318),
      p(0,y+2.556,-4.556),p(s*(x+.165),y-.067,-4.556),2.167,2.427)
    beam(w.body.wood,light,p(s*(x+.22),y-.072,.318),p(0,y+2.623,.318),.137,.13)
  }
  for(const c of [-x,-1.54,0,1.54,x]){
    const h=y+2.454*(1-Math.abs(c)/x)
    w.body.wood.box(ash,g,c,(h+3.701)/2,.086,.129,h-3.701,.107)
  }
  w.body.wood.box(light,g,0,y,.126,2*x,.14,.164)
}

function terminal({body,trim}:YardWork,f:Frame,x:number,h:number){
  body.get('straw').box(ochre,f,x,h*.5,0,.834,h,.823)
  for(const y of [.244,h-.362,h-.162,h+.049]){
    body.stone.box(y<.3?0x8c7c6a:ash,f,x,y,0,.974,y<.3?.549:.122,.977)
  }
  trim.stone.post(light,f.point(x,0),h+.114,h+.365,.491,.126,4)
}

export function walls(w:YardWork){
  const randomize=random(1812)
  for(const [id,path] of gardenWalls.entries()){
    const street=id<2
    const a=pt(...path[0]),b=pt(...path[1]),f=along(a,b),l=dist(a,b)
    const h=street?2.846:2.011
    w.body.stone.box(0x88796b,f,l*.5,.204,0,l,.433,.612)
    w.body.get('straw').box(street?0xcaaa79:0xb89464,f,l*.5,h*.5+.15,0,l,h-.29,.46)
    w.body.stone.box(ash,f,l*.5,h-.063,0,l+.123,.143,.594)
    const tiles=Math.ceil(l/2.826)
    for(const s of sides){
      w.body.roof.quad(tile,f.pos(-.111,h,-s*.349),f.pos(-.111,h+.178,0),f.pos(l+.111,h+.178,0),
        f.pos(l+.111,h,-s*.349),.238,tiles)
    }
    rod(w.body.roof,0x844332,f.pos(-.132,h+.173,0),f.pos(l+.132,h+.173,0),.067,7)
    for(let i=.238;i<l;i+=4.43+randomize()*.368){
      w.body.get('straw').box(ochre,f,i,h*.493,0,.463,h-.061,.607)
    }
    terminal(w,f,id%2?0:l,h+.341)
  }
  for(const index of [0,2]){
    const a=pt(...gardenWalls[index][1]),b=pt(...gardenWalls[index+1][0]),d=dist(a,b)
    hang(w.trim,along(a,b),d*.5,d-.824,index?2.14:2.681,.081,1.42,teal)
  }
}
