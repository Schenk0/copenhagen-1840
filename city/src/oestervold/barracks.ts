import {through} from '../archway'
import {face,type House} from '../holmen/yard/plan'
import {cornice,sash,shutters} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pierced,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {lights,oak,pale,tile} from '../soelvgade/masonry'
import {beam} from '../timbers'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {overheadGate} from '../world'
import {at,back,droghus,front,gateU,gateV,loft,plot,sally,signs,stable,tack} from './site'

const grey=0x5b594b,soot=0x3c3830,deepRed=0x693c32

function cavalry(w:YardWork,h:House){
  const south=h===front,high=south?7.636:11.014
  const rows:[number,number][]=south?[[.934,1.911],[4.514,2.127]]:
    [[.919,1.925],[4.209,2.217],[7.994,1.893]]
  const {body,trim}=w
  for(const j of [0,1,2,3]){
    const {w:width,f}=face(h,j)
    const bays=j%2?3:south?15:11
    const doors=j===2?south?[2,10,13]:[3,8]:!south&&j===0?[5]:[]
    lights(w,h,j,high,{rows,bays,colour:south?0xd4bb92:0xb99365,paint:south?grey:0xd9cfac,
      wall:south?'render':'straw',doors,quoins:south})
    if(south){
      // The late street views show broad horizontal joints above and
      // below the first-floor windows of the officers' wing.
      for(let y=.745;y<high-.284;y+=.362){
        const full=y>6.682||y>3.016&&y<4.366
        if(full)trim.get('render').box(0x9e865e,f,width/2,y,-.021,width,.035,.086)
        else for(let i=1;i<bays;i++)trim.get('render').box(0x9e865e,f,width*i/bays,y,-.021,width/bays-1.511,.035,.086)
      }
      for(const y of [3.487,3.713])body.stone.box(pale,f,width/2,y,.045,width+.213,.111,.276)
      for(let k=0;k<bays;k++){
        if(doors.includes(k))continue
        const x=width*(k+.5)/bays
        trim.stone.box(pale,f,x,2.917,.046,1.573,.146,.271)
        if((j===0||j===1)&&k%3===0)shutters(trim,f,x,.934,1.329,1.911,grey)
      }
    }else{
      const wood=0x664334
      for(const y of [3.441,6.927,10.392])body.wood.box(wood,f,width/2,y,.031,width+.062,.182,.199)
      for(let i=0;i<=bays;i++)body.wood.box(wood,f,width*i/bays,8.678,.036,.201,3.447,.166)
      for(const d of signs){
        const x=d<0?width/bays-.062:width-width/bays+.062
        beam(trim.wood,wood,f.pos(x,7.019,.089),f.pos(x+d*.944,10.371,.089),.132,.12)
      }
    }
  }
  const ridge=pitched(body,h.p,high,south?4.827:5.261,south?tile:0x8e412a,south?.371:.114)
  for(const t of south?[.07,.29,.476,.659,.901]:[.118,.49,.87])ridge(t,south?0xb7a078:0xbd8f69)
  if(south){
    for(const i of [1,4,8,11,13])dormer(body,h.f,(i+.5)*h.w/15,high,-.438,901+i)
    dormer(body,face(h,1).f,h.depth/2,high,-.458,948)
  }
}

function offices(w:YardWork){
  for(const h of [droghus,tack,loft]){
    const eave=h===loft?3.554:h===tack?4.461:4.22
    const bays=h===tack?3:Math.round(h.w/3.191)
    const profile:Exterior={family:'render',colour:h===droghus?0xcfbea4:0xc2a276,wood:grey,
      cap:pale,sash:0xb8a789,bays,rows:[[.926,eave-1.024]],door:h===tack?[0]:[1,bays-1]}
    const end={...profile,bays:Math.round(h.depth/3.454),door:h===tack?[1,4]:[0]}
    buildWing(w,h,{front:profile,back:{...profile,door:[1]},end,otherEnd:end,
      roof:{high:eave,rise:h===tack?4.194:3.667,tile,hip:.168,stacks:h===droghus?[.283]:[]}},572)
  }
  const {body,trim}=w
  const f=at(gateU,gateV,gateU,gateV-1)
  for(const s of signs){
    const x=s*3.615
    body.stone.box(0xb9a480,f,x,.087,0,1.177,.301,1.217)
    for(let i=0;i<13;i++)
      body.get('render').box(i%2?0xc0ad8e:0xd5be96,f,x,.343+i*.351,0,1.027,.333,1.104)
    body.stone.box(pale,f,x,4.85,0,1.35,.248,1.326)
    dress(f)('lantern',x,2.893,.654,0,1.171)
    // Leaves are folded back against the yard walls.
    const u=s*3.013
    for(let i=0;i<17;i++)body.wood.box(i%2?grey:0x505045,f,u,2.2,-.141-i*.179,.104,4.207,.168)
    for(const y of [.468,2.031,4.014])trim.iron.box(soot,f,u-s*.084,y,-1.558,.081,.099,2.901)
    beam(trim.wood,oak,f.pos(u-s*.103,.496,-.191),f.pos(u-s*.103,3.961,-2.908),.141,.088)
  }
  body.wood.box(grey,f,0,4.796,0,9.291,.31,.869)
  body.wood.box(0x332917,f,0,5.073,0,9.636,.191,.966)
  body.stone.box(0xafa38a,f,0,4.655,.362,9.051,.114,.311)
  overheadGate(plot(gateU-.697,gateU+.697,9,15.292),4.523)
}

function stalls(w:YardWork){
  const {body,trim}=w,h=stable,high=4.556
  for(const j of [0,2]){
    const {f}=face(h,j),p=f.pos
    const openings:Hole[]=sally.map(u=>({x:j?h.w-u:u,y:-.094,h:3.88,w:3.78}))
    const n=33
    for(let i=0;i<n;i++){
      const x=h.w*(i+.5)/n
      if(openings.slice(0,2).some(a=>Math.abs(a.x-x)<3.15))continue
      if(i%4===1){
        body.wood.box(soot,f,x,1.472,.053,2.059,2.968,.161)
        for(const s of signs){
          const u=x+s*.48
          for(let k=0;k<6;k++)
            trim.wood.box(k%2?0x575240:0x615e47,f,u+(k-2.5)*.156,1.448,.167,.147,2.818,.083)
          for(const y of [.43,1.441,2.554])trim.iron.box(soot,f,u,y,.221,.876,.082,.054)
        }
        body.wood.box(oak,f,x,3.037,.124,2.57,.196,.378)
        dress(f)('latch',x-.116,1.174,.222)
      }else{
        const o={x,y:1.524,h:1.147,w:1.298}
        openings.push(o)
        sash(body,trim,f,{x,y:o.y,width:o.w,h:o.h,frame:grey,small:true,id:989+i+j*41})
        for(const s of signs)trim.iron.box(soot,f,x+s*.334,2.1,.084,.032,1.128,.048)
        trim.stone.box(0xaa8e68,f,x,2.804,.035,1.56,.158,.207)
        if(i%3===0)shutters(trim,f,x,o.y,o.w,o.h,grey)
      }
    }
    pierced(body.get('straw'),f,h.w,0xb99669,high,openings)
    cornice(body,f,h.w,high-.014,0xc3ac84)
    body.wood.box(deepRed,f,h.w*.5,4.039,.028,h.w,.198,.177)
    for(let i=0;i<=n;i++){
      const x=i*h.w/n
      if(sally.some(u=>Math.abs((j?h.w-u:u)-x)<2.614))continue
      body.wood.box(oak,f,x,2.026,.028,.163,4.134,.167)
      if(i%3===0)rod(trim.iron,soot,p(x,.22,.186),p(x,4.487,.186),.067)
    }
    for(const u of sally){
      const x=j?h.w-u:u
      for(const s of signs)dress(f)('lantern',x+2.617*s,2.212,.213)
    }
  }
  for(const x of sally)through(body,trim,{...h,gate:[x,x,3.78]},2.821,.965,false,grey)
  for(const j of [1,3])lights(w,h,j,high,{colour:0xb99669,bays:2,rows:[[1.524,1.147]]})
  pitched(body,h.p,high,4.853,0x964832,.193)
  for(let i=0;i<10;i++)dormer(body,h.f,h.w*(i+.55)/10,high,-.471,765+i,true,tile)
}

export function husar(w:YardWork){
  cavalry(w,front)
  cavalry(w,back)
  offices(w)
  stalls(w)
}
