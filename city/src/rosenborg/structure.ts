import type {Frame} from '../geometry'
import {shifted,wall} from '../mason'
import {rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {axis,depth,faces,front,half,length,projection,spire,stair,tower,twins,width} from './site'
import {belt,eave,elevation,gate,levels,lightwell,red,ridge,stone} from './face'
import {type Castle,copper,facet,folded,oxide,tin} from './lead'
import {dormer,gable,statue} from './crest'

function stack(w:Castle,f:Frame,x:number,n:number,y:number,h:number,breadth=.733){
  const b=w.body.get('red')
  b.box(red,f,x,y+h/2,n,breadth,h,breadth*.834)
  b.box(0x9e4735,f,x,y+h-.074,n,breadth+.085,.144,breadth*.834+.106)
  w.body.stone.box(0x785643,f,x,y+h,n,breadth+.159,.091,breadth*.834+.163)
  w.detail.stone.box(0x453533,f,x,y+h+.053,n,breadth*.734,.037,breadth*.66)
}

function southAndNorth(w:Castle,s:number){
  const end=front(s*half,0,90*s)
  elevation(w,end,width,eave,{bays:[]})
  gable(w,shifted(end,0,.148))
  // The bay windows originally hung on brackets. The 1758 work
  // brought their cheeks right down to the sandstone base.
  for(const z of faces){
    const x=z*2.761
    const f=shifted(end,x,1.188)
    elevation(w,f,2.218,eave,{bays:[0],quoin:false,lights:1.482})
    for(const q of faces){
      const t=front(s*(half+.596),-s*(x+q*1.108),q===s?180:0)
      elevation(w,t,1.194,eave,{bays:[0],quoin:false,lights:.597})
      w.body.stone.box(stone,f,q*1.068,eave*.5,.014,.134,eave,.095)
    }
    const p=f.pos
    const cap=p(0,eave+1.642,-1.147)
    for(const sign of faces){
      const a=p(sign*1.243,eave+.029,.127)
      const b=p(sign*1.243,eave+.029,-1.201)
      w.body.get('sheet').tri(tin,a,b,cap,[0,0],[1.328,0],[1.283,2.14])
      rod(w.body.iron,oxide,a,cap,.039)
    }
    w.body.get('sheet').tri(tin,p(-1.248,eave+.03,.127),cap,p(1.248,eave+.03,.127),[0,0],[1.245,2.114],[2.487,0])
    turnings(w.body.iron,tin,f,0,-1.145,[[15.67,.147],[16.086,.072],[16.527,.009]],7)
  }
}

function turret(w:Castle,s:number){
  const x=s*twins,z=depth+projection,t=22.091
  elevation(w,front(x,z),tower,t,{bays:[0],hatless:true})
  const back=front(x,z-tower,180)
  wall(w.body.get('red'),red,back,-tower/2,tower/2,16.583,t)
  belt(w,back,tower,t,true)
  for(const sign of faces){
    const side=front(x+sign*tower/2,z-projection*.5,sign*90)
    elevation(w,side,projection,t,{bays:[0],quoin:false,hatless:true})
    // The part above the high roof continues into the roof slope.
    const short=shifted(side,sign*tower*.5,0)
    wall(w.body.get('red'),red,short,-(tower-projection)/2,(tower-projection)/2,14.103,t)
    for(const y of [16.337,17.114,18.234,20.481,21.253,t])belt(w,short,tower-projection,y,y===t||y===18.234)
    stack(w,axis,x+sign*1.974,z-.912,t,3.966,.534)
  }
  const pier=front(x,depth+1.135)
  w.body.get('red').box(red,pier,0,10.05,0,tower-.393,20.1,projection-.031)
}

function westTower(w:Castle){
  const z=-8.417,r=spire/2,crest=26.688,base=front(0,z),rear=front(0,z-r,180)
  elevation(w,rear,spire,crest,{bays:[0]})
  for(const s of faces){
    const g=front(s*r,z,90*s)
    elevation(w,g,spire,crest,{bays:[.422*s]})
    const foot=front(0,z+3.335)
    w.body.get('red').box(red,foot,s*1.578,19.722,-.131,3.242,13.909,.214)
    const drain=front(s*3.082,z-.746)
    for(let i=0;i<6;i++)w.detail.iron.box(oxide,drain,s*.22,2.976+i*3.417,2.332,.138,.231,.136)
    const side=facet(base,2.764,2*s)
    statue(w,side,0,26.917,.894,1.716)
  }
  const tower=3.186,rim=tower*(Math.SQRT2-1)
  folded(w,base,tin,[[26.486,r+.153,r+.153],[26.689,r+.103,r+.103],[26.991,tower,rim]])
  for(let i=0;i<8;i++){
    const f=facet(base,tower,i)
    wall(w.body.get('red'),red,f,-rim,rim,26.947,30.751)
    if(i%2===0)lightwell(w,shifted(f,0,.206),0,27.59,425+i,1.29,1.831)
    belt(w,f,rim*2,27.156,true)
    belt(w,f,rim*2,30.671,true)
    for(const s of faces){
      const u=s*(rim-.077)
      w.body.stone.box(stone,f,u,28.859,.019,.138,3.391,.065)
      for(let j=0;j<5;j++)w.detail.stone.box(0xb69674,f,u-s*.084,27.33+j*.734,.006,.247,.318,.041)
    }
  }

  const entrance=front(4.413,-6.365,90)
  const little=front(-3.856,-6.862)
  for(let i=0;i<8;i++){
    const face=facet(little,1.599,i)
    elevation(w,face,1.334,14.583,{bays:i%2?[0]:[],quoin:false,lights:.578,vent:false})
  }
  folded(w,little,0x64645b,[[14.514,1.789,.741],[14.775,1.774,.735],[15.944,.791,.327],[16.465,.074,.032]])
  w.body.get('red').box(red,entrance,0,7.236,.426,2.53,14.565,1.668)
  for(const i of [1,2])lightwell(w,shifted(entrance,0,1.435),0,levels[i],387+i,.978)
  gate(w,shifted(entrance,0,1.297),0,1.424)
  w.body.get('sheet').box(tin,entrance,0,14.568,.362,2.883,.169,2.067)
}

function stairTower(w:Castle){
  const f=front(0,stair)
  for(let i=0;i<8;i++){
    const g=facet(f,2.358,i)
    const at=i%2===0?[3.258,7.547,11.774,14.456]:[5.371,9.546,13.744]
    const span=1.958
    const c=w.body.get('red')
    let base=1.06
    wall(w.body.stone,0x967964,g,-.985,.985,-.114,base,.049)
    belt(w,g,span,base,true)
    for(const [j,y]of at.entries()){
      if(y>14.12)continue
      const h=j>1?1.426:1.238
      wall(c,red,g,-.979,.979,base,y)
      wall(c,red,g,-.979,-.424,y,y+h)
      wall(c,red,g,.424,.979,y,y+h)
      lightwell(w,g,0,y,i*37+j+41,.848,h)
      base=y+h
    }
    wall(c,red,g,-.979,.979,base,15.793)
    for(const y of [2.83,5.057,7.139,9.113,11.367,13.423,15.67])belt(w,g,span,y,y===5.057||y===11.367||y>15)
    for(const s of faces){
      for(let j=0;j<36;j++){
        const d=j%2?.129:.229
        w.detail.stone.box(stone,g,(.981-d*.5)*s,1.269+j*.404,.009,d,.388,.043)
      }
    }
    if(i===0)gate(w,shifted(g,0,.117),0,1.316)
  }
  const neck=front(0,6.369)
  w.body.get('red').box(red,neck,0,7.527,0,3.52,15.181,2.511)
  w.body.get('sheet').box(tin,neck,0,15.144,0,3.737,.223,2.767)
  for(const s of faces){
    const end=front(s*1.774,6.147,s*90)
    for(let i=1;i<=2;i++)lightwell(w,shifted(end,0,.169),0,levels[i],173+s*35+i,1.348)
  }
}

export function structure(w:Castle){
  const garden=front(0,depth),court=front(0,-depth,180)
  elevation(w,garden,length,eave,{bays:[-19.822,-7.521,-4.081,4.081,7.521,19.822]})
  elevation(w,court,length,eave,{bays:[-20.15,-16.889,-13.628,-10.367,-7.106,7.106,10.367,13.628,16.889,20.15]})
  for(const s of faces){
    const p=axis.pos
    w.body.get('sheet').quad(copper,p(-half,eave,depth*s),p(-half,ridge,0),p(half,ridge,0),p(half,eave,depth*s),length,9.022)
    rod(w.detail.iron,oxide,p(-half,eave,depth*s),p(half,eave,depth*s),.113)
    southAndNorth(w,s)
    turret(w,s)
    dormer(w,shifted(court,s*13.628,.118))
    stack(w,axis,s*7.195,0,18,5.375)
    stack(w,axis,s*22.192,0,18,5.302)
  }
  rod(w.body.iron,oxide,axis.pos(-half,ridge,0),axis.pos(half,ridge,0),.126)
  westTower(w)
  stairTower(w)
}
