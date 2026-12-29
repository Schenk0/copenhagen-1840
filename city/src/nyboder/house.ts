import type {Group} from 'three'
import {along,Batch,frame,type Frame} from '../geometry'
import {Work,plankDoor,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {axis,ceiling,clear,depth,floor,hall,head,left,opening,opposite,partition,point,right,rooms,steps,wall} from './elephant'
import {furnish} from './room'
import {terrace} from './terrace'
import {elephant} from './site'

const bone=0xeeddbd,sea=0x5c776f,tar=0x492f25,oak=0x996c49,red=0x89382a

function entrance(w:Work,f:Frame,back:boolean){
  const front=back?frame(f.point(0,-depth),-f.dx,-f.dz):f
  const {wood,iron,stone}=w
  const tread=steps.run/steps.count,h=floor*.5
  stone.box(0x9f907c,front,0,h*.5-.012,tread-steps.end,1.332,h+.024,steps.run)
  wood.box(oak,front,0,h*1.5,tread*.5-steps.end,1.216,h,tread)
  stone.box(0xb8a084,front,0,floor*.5,-(wall+steps.end)*.5,opening*2,floor,wall-steps.end)
  const tone=back?sea:red
  for(const s of sides){
    wood.box(tone,front,s*(opening+clear)*.5,head*.5,-wall*.5,opening-clear,head,wall+.084)
    wood.box(tone,front,s*(opening+.034),head*.5,.014,.101,head,.052)
  }
  if(f===opposite){
    for(const s of sides)w.get('whitewash').box(bone,front,s*(opening+hall)*.5,ceiling*.5,-wall*.5-.005,
      hall-opening,ceiling,wall-.01)
    w.get('whitewash').box(bone,front,0,(ceiling+head)*.5,-wall*.5-.005,opening*2,ceiling-head,wall-.01)
  }
  wood.box(tone,front,0,head+.037,-.126,1.391,.102,.336)
  // Both doors swing in towards the stair side of the through hall.
  const a=back?depth-wall:wall,b=a+(back?-1:1)*1.103
  const leaf=along(f.point(-.552,-a),f.point(-.584,-b))
  const n=back?-1:1
  for(let i=0;i<8;i++)wood.box(tone,leaf,(i+.5)*.138,1.226,0,.136,2.025,.049)
  for(const y of [.473,1.968]){
    wood.box(tar,leaf,.547,y,n*.036,1.072,.106,.039)
    iron.box(0x43332a,leaf,.372,y,n*.06,.737,.046,.017)
    for(const u of [.073,.359,.672])rod(iron,0x966d42,leaf.pos(u,y,n*.064),leaf.pos(u,y,n*.077),.013,5)
  }
  iron.box(0x352c24,leaf,1.009,1.146,n*.039,.139,.108,.043)
  rod(iron,0xbe9250,leaf.pos(1.038,1.163,n*.064),leaf.pos(.908,1.163,n*.092),.016)
  if(!back){
    for(let i=-3;i<=3;i++)wood.box(i%2?0x795b43:0x8b704e,f,i*.169,.073,1.23,.163,.043,.697)
  }
}

function passage(w:Work,{f,l,r}:typeof rooms[number]){
  const width=r-l,m=(r+l)/2,half=depth*.5
  const wash=w.get('whitewash'),wood=w.wood
  w.get('red').box(0xb48461,f,m,floor-.064,-half,width,.128,depth-2*wall)
  // Terminate room surfaces within the masonry so the flanks and
  // ceiling never show through the street limewash at grazing angles.
  wash.box(bone,f,m,ceiling+.072,-half,width+.151,.144,depth-.07)
  for(const x of [l,r]){
    const s=x===l?-1:1
    wash.box(f===axis?0xe7d9ba:0xd9cdae,f,x+s*.078,ceiling*.5,-half,.156,ceiling,depth-.07)
    wood.box(sea,f,x,floor+.116,-half,.071,.232,depth-2*wall)
  }
  for(const d of [.65,2.36,4.09,5.82,7.53]){
    wood.box(f===axis?0x8a5838:tar,f,m,ceiling-.072,-d,width,.144,.139)
    wood.box(0xad8562,f,m,ceiling-.139,-d,width,.023,.174)
  }
  for(const back of [false,true])entrance(w,f,back)
  if(f===opposite){
    // Leave the two rooms on Elsdyrgade private.
    for(const s of sides){
      const x=s>0?r:l,d=half+s*1.773
      const face=along(f.point(x,-d),f.point(x,-d+s))
      plankDoor(w,face,0,.901,floor,1.944,bone)
    }
    const put=dress(f)
    put('oilskin',-.787,.783,-3.407,Math.PI*.5)
    put('shawl',-.835,1.143,-4.08,Math.PI*.5)
    wood.box(tar,f,-.918,1.874,-3.773,.063,.107,1.583)
  }
}

function partitions(w:Work){
  const {wood}=w,wash=w.get('whitewash')
  const h=ceiling-floor,mid=floor+h*.5
  // The stair cupboard narrows the hall opposite the shared hearth.
  wood.box(0x5c6154,axis,(left-.674)/2,mid,-depth*.5,-.674-left,h,5.13)
  for(let i=0;i<23;i++)wood.box(0x495246,axis,-.671,mid,-1.621-.222*i,.013,h,.008)
  const stair=along(point(-.667,2.28),point(-.667,3.28))
  plankDoor(w,stair,0,.851,floor,1.904,0x8c8770)
  wash.box(0xc3cbc0,axis,(2.603+right)/2,mid,-depth*.5,right-2.603,h,.14)
  for(const [a,b] of [[wall,1.027],[2.833,3.187],[4.993,5.347],[7.153,depth-wall]]){
    wash.box(bone,axis,partition,mid,-(a+b)/2,.17,h,b-a)
    wood.box(sea,axis,partition,floor+.144,-(a+b)/2,.201,.288,b-a)
  }
  for(const [x,a,b] of [[partition,1.027,2.833],[partition,5.347,7.153],[4.215,1.314,2.845]]){
    for(const u of [a,b])wood.box(sea,axis,x,mid,-u,.212,h,.102)
    wash.box(bone,axis,x,(head+ceiling)*.5,-(a+b)*.5,.161,ceiling-head,b-a)
    wood.box(sea,axis,x,head,-(a+b)*.5,.218,.079,b-a+.199)
  }
  for(const [a,b] of [[wall,1.314],[2.845,4.022]]){
    wood.box(0x709089,axis,4.215,mid,-(a+b)/2,.101,h,b-a)
    for(const y of [.467,2.206])wood.box(sea,axis,4.215,y,-(a+b)/2,.14,.109,b-a)
  }
}

export function interiors(parent:Group){
  const w=new Work()
  for(const room of rooms)passage(w,room)
  partitions(w)
  furnish(w)
  w.finish(parent,'Elephantgade · Forstue og Stuer',point(2,11),58)
}

// The live district already built both terraces. The standalone lighting
// pass needs those same pierced faces and the eaves on the streets beyond.
export function house(parent:Group){
  const w={body:new Work(),trim:new Work()}
  for(const row of [elephant.l,elephant.r])terrace(w,row,new Batch())
  for(const f of [axis,opposite]){
    w.body.get('whitewash').box(0xc8b18e,f,0,2.635,11.77,34,5.27,.11)
  }
  w.body.finish(parent,'Gade',point(0,0))
  w.trim.finish(parent,'Skodder',point(0,0))
  interiors(parent)
}
