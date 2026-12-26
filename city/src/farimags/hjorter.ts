import type {Group} from 'three'
import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {turn} from '../faelled/site'
import {cottage} from '../faelled/village'
import {Yard,canopy,dray,floor,rail,stand,tether} from '../faelled/yard'
import type {Frame} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {block,cargo,iron,seat,tar} from '../stadsgrav/kit'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import {buildWing,type Exterior} from '../wing'
import {hotel,inn as f,lodge} from './site'

const green=0x284339,gilt=0xe6be72
const y=floor(f)-.085
const n=hotel.d/2

function antlers({trim}:Yard,x:number,h:number){
  const q=(u:number,v:number)=>f.pos(x+u,h+v,n+.72)
  const b=trim.iron
  sphere(b,gilt,f,x,h-.056,n+.692,.077,7,.108)
  sphere(b,0x956435,f,x,h-.151,n+.718,.049,7,.053)
  for(const s of sides){
    rod(b,gilt,q(0,.01),q(.142*s,.06),.034)
    rod(b,gilt,q(.055*s,.033),q(.133*s,.171),.014,5)
    rod(b,gilt,q(.133*s,.171),q(.079*s,.289),.012,5)
    rod(b,gilt,q(.089*s,.119),q(.052*s,.168),.009,4)
    rod(b,gilt,q(.13*s,.171),q(.213*s,.268),.012,5)
  }
}

function coachingInn(w:Yard){
  const {body,trim}=w
  const front:Exterior={family:'render',colour:0xe9d5a5,rows:[[.714,2.567],[4.127,5.791]],
    door:[2,8],shutter:[0,1,9,10],sash:0xd9d8bd,wood:green,bays:11,surrounds:true}
  const end={...front,bays:3,door:[],shutter:[1],surrounds:false}
  w.raise(y,()=>buildWing(w,hotel,{
    front,back:{...front,door:[1,9],surrounds:false},end,otherEnd:end,
    entry:{spring:2.614,rise:.851,colour:green},
    roof:{tile:0x9b4832,high:6.276,rise:3.935,hip:3.167,dormers:[6.311,18.16],stacks:[.268,.767]}
  },14733))
  cottage(w,lodge,7)
  const wing=(hotel.w-hotel.gate[2])/2
  for(const s of sides){
    const u=s*(hotel.w-wing)/2
    body.stone.box(0x887664,f,u,y-.121,0,wing+.071,.471,hotel.d+.096)
    trim.stone.box(0xb69b77,f,u,y+3.031,n+.066,wing+.043,.17,.171)
    body.wood.box(green,f,s*11.973,y+3.131,n+.066,.208,6.118,.239)
    for(const level of [.171,2.813,3.126,6.033])
      trim.stone.box(0xd0b890,f,s*11.973,y+level,n+.089,.288,.119,.324)
    for(let i=0;i<2;i++){
      const u=s*6.63
      body.stone.box(0xa18e76,f,u,y+.092-.122*i,n+.247+.379*i,1.804+.122*i,.197,.438)
    }
    const a=turn(f,s*2.424,n+.228)
    body.stone.post(0x7d7366,a.point(0,0),floor(a)-.212,y+.747,.199,.133,9)
    trim.iron.post(iron,a.point(0,0),y+.651,y+.713,.158,.15,9)
    block(f,s*2.424,n+.228,.356,.37)
    const b=trim.iron
    // A lantern hangs from a weathered wrought iron wall bracket.
    rod(b,iron,f.pos(s*3.481,y+2.886,n),f.pos(s*3.481,y+2.886,n+.789),.027)
    rod(b,iron,f.pos(s*3.481,y+2.94,n+.654),f.pos(s*3.481,y+2.516,n+.654),.016)
    const at=f.point(s*3.481,n+.654)
    b.post(iron,at,y+2.464,y+2.672,.213,.053,4)
    trim.get('crownGlass').post(0xe0c68f,at,y+2.112,y+2.471,.134,.183,4)
    b.post(iron,at,y+2.051,y+2.115,.096,.156,4)
    for(let j=0;j<4;j++){
      const a=j*Math.PI/2
      const edge=(r:number,h:number)=>f.pos(s*3.481+r*Math.cos(a),y+h,n+.654+r*Math.sin(a))
      rod(b,iron,edge(.134,2.088),edge(.185,2.479),.014)
    }
  }
  body.wood.box(green,f,0,y+3.534,n+.487,6.31,.805,.303)
  for(const s of sides){
    trim.iron.box(gilt,f,0,y+3.534+s*.342,n+.648,6.213,.029,.03)
    trim.iron.box(gilt,f,s*3.076,y+3.534,n+.648,.029,.684,.03)
    antlers(w,s*2.614,y+3.481)
    beam(body.wood,tar,f.pos(s*2.91,y+2.814,n),f.pos(s*2.91,y+3.261,n+.494),.092,.094)
  }
  lettering(trim.iron,gilt,f,0,y+3.329,n+.661,'TRE HJORTER',.415,4.264)
  // The third head forms a crest between the two painted wings.
  body.wood.post(green,f.point(0,n+.471),y+3.834,y+4.174,.244,.191,8)
  antlers(w,0,y+3.914)
}

function refreshment(w:Yard,g:Frame,id:number){
  const put=dress(g),h=cargo(g,'table',0,0,.03,1.11)
  const t=seat(w,g,.01,-1.038,1.96)
  put('pitcher',-.388,h,.026,.26)
  put(id?'cheese':'rye',.373,h,-.072)
  put('flagon',.127,h,.127,2.34)
  put('flagon',-.157,h,-.126,.341)
  put('basket',.743,t,-1.038,.293,.693)
  stand(g,-.217,-1.035,-.028,.137,id?8:7,'sell')
  stand(g,.419,1.119,-.128,0,id?10:5,'talk')
}

export function stags(parent:Group){
  const w=new Yard()
  coachingInn(w)
  const shaded=turn(f,9.543,7.176)
  canopy(w,shaded,2.262,1.813,true)
  for(const s of sides)for(const d of sides)block(shaded,s*2.262,d*1.813,.206,.206)
  refreshment(w,shaded,0)
  refreshment(w,turn(f,14.438,6.814,.083),1)
  refreshment(w,turn(f,5.142,-8.038,.17),1)
  const halt=turn(f,-7.277,8.084,Math.PI-.024)
  dray(w,halt,'field')
  tether(w.body.group,f,-9.948,8.172,Math.PI-.024,3)
  stand(f,-10.37,9.661,-10.596,8.376,3,'tend')
  cargo(f,'hamper',-4.034,7.856,.311)
  cargo(f,'sack',-4.613,7.711)
  stand(f,-3.826,8.715,-4.163,7.717,2,'watch')
  stand(f,-2.36,8.161,-3.813,8.646,7,'talk')
  for(const x of [-10.636,-7.423]){
    tether(w.body.group,f,x,-8.384,-.31,x< -8?2:1)
    cargo(f,'waterPail',x+.054,-10.796)
  }
  rail(w,f.point(-12.173,-10.097),f.point(-5.686,-10.097))
  stand(f,-9.124,-8.876,-10.48,-9.36,8,'tend')
  const s=seat(w,f,-3.39,-5.52)
  dress(f)('pitcher',-3.875,s,-5.518)
  cargo(f,'cask',9.43,-7.816)
  cargo(f,'cask',10.19,-7.995)
  cargo(f,'chest',11.24,-7.133)
  cargo(f,'barrelBasket',10.35,-6.828)
  for(const side of sides){
    for(let j=0;j<22;j++){
      const x=side*15.857+j*.468,n=13.761+.059*j
      const h=floor(f,x,n)
      leafy(w.body,f,x,n,h,1.384,1.298+.238*Math.sin(j),0xadbb7c)
    }
  }
  promenade([f.point(1.027,10.741),f.point(6.047,10.91),f.point(13.231,10.818),
    f.point(16.37,11.246),f.point(13.64,12.226),f.point(4.151,12.073),f.point(.174,11.968)],
    37,[{at:4,clothes:[2,7],pause:[13,4]},{at:19,clothes:[3]}])
  finishDomestic(w.body)
  w.finish(parent,'Tre Hjorter',f,386)
}
