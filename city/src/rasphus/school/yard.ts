import type {Group} from 'three'
import {promenade} from '../../company'
import {axis,face,path,pt} from '../../frelsers/site'
import {type Frame,random} from '../../geometry'
import {straw} from '../../gutter'
import {onDuty} from '../../holmen/yard/exterior'
import {shrubs} from '../../latin/planting'
import {plankDoor,shifted,wall} from '../../mason'
import {dress} from '../../models'
import {stand} from '../../placement'
import {stableHorse} from '../../rider'
import {beam} from '../../timbers'
import {type Works,elevation,iron} from '../building'
import {dormer,pitch,stack} from '../tile'
import {front,schoolLevel,stalls,study} from './site'

function stockade(w:Works,g:Frame,span:number,bays:number){
  const b=w.main.wood,c=0x77583b
  const gap=span/bays
  const rng=random(2733)
  for(let i=0;i<=bays;i++){
    const x=i*gap
    const h=1.804+rng()*.07
    b.box(c,g,x,h*.5,.014,.134,h,.162)
    b.box(0x88755b,g,x,h,.024,.194,.071,.203)
    if(i===bays)break
    b.box(0x423629,g,x+gap/2,.894,-.061,gap,1.547,.05)
    for(let j=0;j<7;j++){
      const colour=[0x887357,0x806248,0x857359,0x78583a][Math.floor(rng()*4)]
      b.box(colour,g,x+gap/2,.202+j*.228,-.013,gap-.007,.224-rng()*.015,.088)
      for(const u of [x+.112,x+gap-.112])w.trim.iron.box(iron,g,u,.209+j*.228,.041,.02,.018,.02)
    }
    b.box(0x9b8064,g,x+gap/2,1.732,.037,gap,.079,.161)
  }
}

function pens(w:Works){
  const side=face(-65.969,10.713,-95.425,10.713)
  stockade(w,side,29.456,11)
  const end=face(-65.969,23.465,-65.969,10.713)
  stockade(w,end,12.752,5)
  const {row,plant,finish}=shrubs(w.main,axis,3148)
  row(-93.741,12.837,-67.816,12.537,2.184,2.593)
  row(-68.346,13.821,-68.891,22.719,2.873,3.126)
  row(-94.571,10.461,-87.857,10.531,.503,.631)
  for(const [x,n,h,d] of [[-89.171,14.772,3.073,3.145],[-73.172,14.272,3.169,2.894],[-84.131,13.956,2.653,2.862],
    [-81.826,10.47,.621,.851],[-67.061,10.35,.463,.61],[-66.381,10.23,.414,.702]])plant(x,n,h,d)
  finish()
}

function rear(w:Works){
  const north=face(-99.394,study,front,study),length=99.394+front,d=study-23.465
  const inner=face(front,23.465,-99.394,23.465)
  const eave=3.783,rise=2.803
  for(const [i,g] of [north,inner].entries()){
    const gaps=i?[2,7,9,10]:[4,5,11]
    elevation(w,g,length,14,{eave,tone:i?0xbfa77e:0xd9b782,id:i?297:552,trim:0xc2b194,
      rows:[{bottom:1.168,height:1.544,width:1.069,palette:0x5b4635}],omit:(_,i)=>gaps.includes(i)})
    for(const j of gaps)plankDoor(w.main,g,(j+.5)*length/14,1.284,.158,2.35,0x574b36)
  }
  elevation(w,face(-99.394,23.465,-99.394,study),d,2,{eave,tone:0xc0ad92,rows:[]})
  pitch(w,shifted(north,0,.313),{x:-.227,length:length+.232,depth:d+.626,eave,rise,hip:2.958,tile:0xa2553d})
  for(const u of [9.163,28.299])stack(w,north,u,-d*.5,eave+rise-.072,0xc9ae89,.644)
  for(const u of [3.538,17.521,24.394,32.868])dormer(w,north,u,eave+.381,-.518,0x8e876d)
  w.trim.drain(north,length,12.14,855)

  const west=face(-95.425,23.465,-95.425,stalls)
  const span=23.465-stalls,h=3.161,y=4.692
  const b=w.main.wood,t=w.main.get('render')
  wall(t,0x9c8666,west,0,span,-.051,y,-4.619)
  wall(t,0x775c44,west,0,span,-.072,y,-4.414)
  wall(b,0x352c21,west,0,span,-.112,h,-.161)
  const gap=span/14
  for(let i=0;i<14;i++){
    const u=i*gap
    if(i%4===0){
      wall(w.main.get('straw'),0xa9855b,west,u,u+gap,-.039,h,-.043)
      plankDoor(w.main,west,u+gap*.5,1.381,.183,2.413,0x5b4b37)
    }else{
      const k=i===7||i===9
      for(let j=0;j<14;j++){
        const c=j%3?0x805438:0x74513a
        const height=k&&j>2&&j<11?1.443:h
        b.box(c,west,u+gap*(j+.5)/14,height*.5,-.083,gap/14-.009,height,.097)
      }
      if(k){
        for(let l=0;l<9;l++)b.box(0x64462f,west,u+(l+3)*gap/14,2.193,0,.051,1.57,.048)
        b.box(0x754b36,west,u+gap/2,1.419,.019,1.882,.134,.167)
      }
      for(const l of [.342,2.937])b.box(0x6d4a36,west,u+gap*.5,l,.012,gap,.151,.078)
      const l=u+gap*(i%2?.054:.946),r=u+gap*(i%2?.946:.054)
      if(!k)beam(w.joinery.wood,0x6e5138,west.pos(l,.402,.018),west.pos(r,2.91,.013),.114,.137)
    }
    b.box(0x69452f,west,u,h*.5,.026,.186,h,.171)
  }
  const p=west.pos
  b.box(0x69452f,west,span*.5,h-.03,.041,span,.17,.323)
  w.main.roof.quad(0x894834,p(0,h,.354),p(0,y,-4.676),p(span,y,-4.676),p(span,h,.354),span*.43,2.42)
  for(const u of [0,span])w.main.stone.tri(0xb19369,p(u,h,0),p(u,h,-4.633),p(u,y,-4.633))
}

function patients(parent:Group,w:Works){
  const patient=(x:number,n:number,u:number,v:number,coat:number)=>{
    const a=pt(x,n),b=pt(u,v)
    stableHorse(parent,a,schoolLevel(a)??0,Math.atan2(a[1]-b[1],b[0]-a[0]),coat)
  }
  // The horse and two attendants at right echo Jens Holm’s print.
  patient(-78.305,-9.173,-78.744,-11.642,6)
  onDuty(pt(-79.212,-10.841),pt(-78.546,-10.632),3,'tend')
  onDuty(pt(-79.839,-7.913),pt(-79.514,-6.878),23,'talk')
  onDuty(pt(-79.514,-6.878),pt(-79.839,-7.913),24,'watch')
  patient(-66.238,-4.716,-64.613,-3.374,5)
  onDuty(pt(-64.62,-4.069),pt(-65.096,-3.616),4,'browse')
  patient(-85.518,-17.413,-86.291,-19.224,0)
  onDuty(pt(-86.634,-18.092),pt(-85.694,-18.317),1,'wait')
  onDuty(pt(-63.479,13.469),pt(-62.737,12.678),5,'talk')
  onDuty(pt(-62.737,12.678),pt(-63.479,13.469),24,'watch')
  onDuty(pt(-58.466,2.667),pt(-58.119,5.539),3,'watch')
  onDuty(pt(-54.287,-6.457),pt(-56.117,-5.347),24,'talk')
  onDuty(pt(-55.027,-5.119),pt(-54.287,-6.457),4,'watch')
  const put=stand(axis),furnish=dress(axis)
  put('cask',-94.737,-7.211,-.113)
  put('tub',-94.399,-8.141,.163)
  put('broom',-95.099,-6.503,.393)
  put('sack',-91.863,-19.046,.461)
  put('sack',-92.184,-18.366,.528)
  put('lumber',-93.768,-15.977,1.514)
  put('tub',-86.021,-19.424,.512)
  put('pail',-85.106,-19.481,.136)
  put('broom',-71.898,-19.81,.343)
  put('nested',-71.103,-19.758,-.418)
  put('case',-63.171,-14.964,.081)
  put('pail',-63.736,-15.275,.708)
  furnish('sconce',front-.222,2.473,22.118,Math.PI*.5)
  const rng=random(12813)
  for(const [x,n] of [[-85,-18],[-79.004,-9.763],[-66.61,-4.737],[-76,-17.877],[-70.34,-19.315]])
    for(let i=0;i<9;i++)straw(w.trim.get('chips'),axis,x+rng()*2-1,n+rng()*2-1,2.132,rng)
}

function lessons(){
  promenade(path(
    [-45.436,-12.354],[-53.135,-12.327],[-61.878,-12.287],[-69.165,-10.721],[-74.218,-5.937],
    [-75.617,-.487],[-72.551,5.467],[-64.374,9.562],[-56.319,12.045],[-51.483,12.219],
    [-46.184,11.548],[-43.437,4.646],[-43.021,-7.832]
  ),76,[{at:4.318,clothes:[2,5]},{at:33.69,clothes:[24]},{at:51.461,clothes:[12]}])
}

export function exercises(w:Works,parent:Group){
  rear(w)
  pens(w)
  patients(parent,w)
  lessons()
}
