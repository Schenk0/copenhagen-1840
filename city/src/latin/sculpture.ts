import {type V} from '../geometry'
import {sides} from '../mason'
import {outline} from '../trinity/carving'
import {type Chapel,ivory} from './craft'
import {altar,pedestal} from './altar'
import {apostles} from './apostles'
import {standing,foot} from './drapery'
import {head} from './portrait'
import {Figure,Studio,cream,white,add,mix} from './studio'
import {choirRise,face,inner,pillar,plinth,tau} from './site'

function christ(studio:Studio){
  const statue=new Figure(studio,altar,pedestal,3.396/1.8,0,.146)
  standing(statue,{
    lean:-.022,turn:0,inclination:.267,hair:'long',beard:.215,lead:1,wrap:1,sash:.453,
    right:[[-.369,1.176,.079],[-.562,1.057,.211]],
    left:[[.372,1.176,.083],[.565,1.057,.208]],
  },true)
}

function wing(f:Figure,s:number){
  function feather(u:number,v:number,t=0):V{
    const x=.178+u*.323
    const a=.96+.13*u+.193*Math.sin(Math.PI*u)
    const b=.168*(1-u)
    const h=a+(b-a)*v
    const edge=.011*Math.cos(u*22.2)+t
    return [s*(x+.152*v*v*(1-u)-.072*Math.sin(v*Math.PI)+.086*v),h,-.104-.061*u-.302*v+.067*Math.sin(Math.PI*v)+edge]
  }
  f.patch(cream,18,8,feather)
  for(const [a,b,n] of [[.132,.979,12],[0,.417,11],[.012,.259,9]]){
    for(let i=0;i<n;i++){
      const u=(i+.5)/n
      const pt=(t:number)=>feather(u+.061*t*(1-u),a+(b-a)*t,.021+a*.027)
      const w=.036-.019*a
      f.curve(i%2?white:cream,[
        [...pt(.06),w*.659],[...pt(.181),w],[...pt(.523),w*.828],
        [...pt(.894),w*.449],[...pt(1),.002],
      ],5)
    }
  }
}

function font(w:Chapel,studio:Studio){
  const frame=face(58.218,0,0,1)
  const base=plinth+choirRise
  const stone=w.body.get('honed')
  stone.box(0xb49883,frame,0,base+.113,-.054,1.109,.226,1.404)
  stone.box(ivory,frame,0,base+.277,-.051,1.031,.109,1.286)
  const f=new Figure(studio,frame,base+.332,1.117)
  f.rings(white,[
    [.041,.014,-.132,.197,.256],[.059,.104,-.098,.177,.24],
    [.04,.277,-.066,.184,.174],[.014,.429,-.028,.187,.167],
    [.01,.576,-.033,.209,.154],[.019,.711,-.034,.166,.113],
    [.016,.785,-.014,.154,.102],[.008,.865,-.014,.176,.129],
    [.009,.948,.002,.196,.134],[.014,1.016,-.016,.181,.084],
    [.011,1.052,-.007,.064,.043],
  ],48,([x,y,z],a,i)=>{
    const l=.017*Math.cos(8*a-y*4.68)+.01*Math.sin(13*a)
    const k=Math.exp(-((i-3)**2/5+(a-.186)**2/.898))
    return [x+l*Math.sin(a)-.064*k,y+.054*k,z+l*Math.cos(a)+.082*k]
  })
  f.patch(white,32,12,(u,v)=>{
    const a=3.331*(u-.5),pleat=.009*Math.cos(57.32*u-.913*v)
    const w=.166+.031*v+.017*Math.sin(Math.PI*v)+pleat
    const h=.675+(.266+.069*u)*v-.026*Math.cos((u-.5)*Math.PI*2)
    return [.013+w*Math.sin(a),h,.008+(.154+.015*v+pleat)*Math.cos(a)]
  })
  f.patch(cream,28,5,(u,v)=>{
    const a=u*tau
    const r=.191+.009*Math.cos(v*18)
    return [.014+r*Math.sin(a),.674+v*.046-.014*Math.sin(a),.014+(r-.012)*Math.cos(a)]
  },true)
  f.curve(white,[[.014,1.038,-.01,.066],[.014,1.128,.01,.057],[0,1.181,.026,.067]],11)
  head(f,[.004,1.196,.021],{turn:-.128,inclination:-.058,beard:0,hair:'part'},.976)
  foot(f,[-.159,.008,.248],-1)
  f.curve(white,[[.092,.179,-.076,.131],[.147,.123,-.289,.085],[.137,.071,-.414,.066]],9)
  f.rings(cream,[
    [-.142,.096,.264,.141,.129],[-.141,.129,.261,.155,.137],
    [-.141,.326,.298,.137,.124],[-.138,.469,.308,.133,.119],
    [-.124,.548,.304,.12,.108],[-.119,.587,.302,.093,.092],[-.109,.623,.308,0,0],
  ],32,([x,y,z],a,i)=>[x+.012*Math.sin(7*a),y+(i<2?.039*Math.sin(3*a):0),z+.014*Math.sin(9*a)])
  const fold=(u:number,v:number):V=>{
    const d=Math.sin(23*u+v*1.413)
    const z=.386*(1-u**1.8)+.026*d-.061*v
    return [-.259+.362*u+.023*d+.124*v*u,.524-v*(.419+u*.129)-.102*u*u,z]
  }
  f.patch(cream,25,11,fold)
  f.patch(white,19,17,(u,v)=>{
    const q=.582*u-.157
    const h=1-v
    const z=.486-.366*u+.035*Math.sin(u*19.532+v*3.149)
    return [-.168+q*.618,.011+(.563+.103*Math.sin(6*u))*h,z-.087*v]
  })
  for(const s of sides){
    wing(f,s)
    f.curve(white,[[.134*s,.991,-.011,.089],[.194*s,.958,.025,.077],[.223*s,.837,.109,.063],
      [.253*s,.729,.203,.053],[.229*s,.693,.274,.051],[.207*s,.643,.397,.036],[.181*s,.653,.533,.048]],10)
    for(let j=0;j<4;j++)f.curve(white,[
      [.212*s,.643+j*.013,.483,.015],[.157*s,.639+j*.014,.583,.013],[.111*s,.649+j*.016,.596,.008],
    ],5)
    f.curve(cream,[[s*.064,1.042,-.03,.024],[s*.139,.976,.089,.028],[s*.182,.897,.144,.036],[s*.198,.709,.096,.027],[s*.049,.645,.19,.021]],8)
  }
  const bowl=(u:number,v:number):V=>{
    const a=(u-.5)*Math.PI*1.24
    const r=(.49+.014*Math.cos(u*28*Math.PI))*v
    return [r*.758*Math.sin(a),.578+.135*v*v+.019*u+.008*Math.cos(28*Math.PI*u)*v,.244+r*Math.cos(a)]
  }
  f.patch(white,84,12,bowl)
  for(let i=0;i<=28;i++)f.curve(cream,Array.from({length:6},(_,j)=>[...add(bowl(i/28,j/5),[0,-.013,0]),.011+j*.0017]),6)
  f.curve(white,Array.from({length:55},(_,j)=>[...bowl(j/54,1),.013]),6)
}

function angels(w:Chapel,studio:Studio){
  for(const s of sides){
    for(let i=1;i<=6;i++){
      const frame=face(pillar(i),s*inner,-s,0)
      const h=6.639,r=.695
      outline(w.body.stone,0xd1c1ad,frame,0,h,.04,r,r,.055,28)
      outline(w.trim.stone,ivory,frame,0,h,.063,r-.083,r-.083,.021,28)
      const f=new Figure(studio,frame,h,1,0,.07)
      f.patch(cream,24,1,(u,v)=>[v*.673*Math.cos(u*tau),v*.673*Math.sin(u*tau),-.031],true)
      head(f,[0,.047,.095],{turn:0,inclination:.056,beard:0,hair:'curls'},1.434)
      for(const d of sides)for(let k=0;k<6;k++){
        const a:V=[d*.048,.051-.026*k,.081]
        const b:V=[d*(.485-.041*k),.308-.089*k,.021]
        const m=add(mix(a,b,.571),[0,-.034,.03])
        f.curve(white,[[...a,.052],[...m,.044],[...b,.003]],5)
      }
    }
  }
}

export function marble(w:Chapel){
  const studio=new Studio()
  christ(studio)
  font(w,studio)
  apostles(studio)
  angels(w,studio)
  studio.finish(w.trim,'Thorvaldsen · Vor Frue')
}
