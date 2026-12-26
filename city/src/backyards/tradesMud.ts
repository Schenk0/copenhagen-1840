import {rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {tradeCue} from './tradesCalls'
import {animate,component,iron,oak,shelves,type Shop,umber,unit} from './tradesFixtures'

const {cos,sin,PI}=Math

function thrown(clay:number,flared:boolean){
  return component(b=>{
    // The lip returns on the inside. Concentric strokes on the turning
    // board let the eye follow the motion even close to the axis.
    const rim=flared?.157:.093
    turnings(b,clay,unit,0,0,[[.031,.076],[.049,.082],[.108,.118],[.161,.126],[.201,rim],[.215,rim+.006],
      [.219,rim-.007],[.201,rim-.012],[.147,.111],[.087,.082],[.068,0]],13)
    b.post(0x865834,[0,0],-.033,.033,.316,.316,18)
    b.post(0xb68255,[0,0],.033,.036,.241,.241,17)
    b.post(clay,[0,0],.036,.039,.172,.172,14)
    b.post(umber,[0,0],-.619,-.536,.409,.409,17)
    for(const s of [-1,1]){
      b.box(0x92633b,unit,s*.159,-.53,0,.248,.021,.185)
      b.box(0x735033,unit,s*.244,.038,.007,.123,.007,.052)
      b.box(clay,unit,s*.192,.043,s*.116,.073,.014,.036)
    }
  })
}
const forms=[thrown(0xaf6e47,false),thrown(0xc38357,true),thrown(0x916041,true)]

export function potter(shop:Shop){
  const {work,f,s,x,side,n,rnd,phase,put,set,occupy,actor}=shop
  const p=f.pos
  const cord=n-.096,y=.847
  const clay=rnd()>.5?0xc47849:0x9b6944
  const glaze=rnd()>.482?0xaac7cb:0xf1d6a5
  work.stone.post(0x7d6856,f.point(x,cord),0,.158,.394,.337,11)
  work.wood.post(umber,f.point(x,cord),.079,y-.059,.057,.061,9)
  work.wood.box(oak,f,x,.574,cord,1.224,.117,.127)
  for(const d of [-1,1]){
    work.wood.box(umber,f,x+d*.483,.331,cord,.108,.657,.14)
    work.wood.box(iron,f,x+d*.483,.088,cord,.178,.174,.652)
    work.iron.box(iron,f,x+d*.483,.498,cord,.118,.049,.153)
  }
  occupy(x,cord,1.172,.867)
  animate(shop,x,y,cord,(root,source)=>{
    const wheel=forms[Math.floor(rnd()*forms.length)](root)
    return (time,dt,d2)=>{
      const t=time+phase
      wheel.rotation.y=t*4.771+.627*sin(2.07*t)+.262*sin(t*4.14)
      if(d2<47&&t%7.145<Math.min(.174,dt))tradeCue(time,source,'swirl',.078,1.196,6.8)
    }
  })
  actor(x,cord-.634,x+.022*s,cord,rnd()>.533?1:3,'browse')
  set('waterPail',x+s*.912,n+.106,.175)
  set('washTub',x-s*.998,n-.329,.102,.946)
  work.get('chips').post(clay,f.point(x-s*.998,n-.329),.182,.271,.293,.311,12)
  put('ladle',x-s*.962,.274,n-.268,-.576)
  // Narrow boards hold small glazed vessels above the clay work.
  const centre=side-s*.049,v=n-.555
  shelves(shop,centre,v,1.22,[.267,.782,1.276,1.792],.522)
  for(let i=0;i<3;i++){
    const u=centre+(i-1)*.349
    put('plantpot',u,.267,v,.257*i,1.16)
    put('pitcher',u,.782,v,(i-1)*.471,1.153,0,0,glaze)
    put(i===1?'bowl':'saucers',u,1.276,v,.177*i,.992,0,0,glaze)
    put(i%2?'ewer':'pitcher',u,1.792,v,.814*(i-1),1.074,0,0,glaze)
  }
  const rack=x-s*.436
  work.wood.box(oak,f,rack,.173,-3.117,2.053,.091,.475)
  for(const d of [-1,1]){
    work.wood.box(umber,f,rack+d*.799,.065,-3.117,.164,.136,.468)
    rod(work.iron,iron,p(rack+.97*d,.167,-3.283),p(rack+.97*d,.573,-3.283),.029)
  }
  occupy(rack,-3.117,2.067,.498)
  for(let j=0;j<4;j++)put('plantpot',rack+(j-1.5)*.484,.224,-3.127,j,1.428+.127*rnd())
  set('case',side,n+.458,-.151)
  put('bowl',side+.192,.358,n+.458,.067,.859,0,0,glaze)
  put('ewer',side-.197,.358,n+.458,.253,.973)
  if(rnd()<.426)actor(x+s*1.084,n-.554,side,v,9,'watch')
}

const colours=[
  [0x385573,0x697f96,0x26415d,0x8cacc3],
  [0x904537,0xb68754,0x683328,0xc29070],
  [0x354e53,0x738781,0x345169,0x7a9fa1]
]

const eddy=component(b=>{
  for(let i=0;i<12;i++){
    const a=PI*i/6
    const radius=.286+.091*sin(a*3+1)
    const p=(t:number,r:number)=>unit.pos(r*sin(t),.007,r*cos(t))
    b.tri(i%2?0x7f8e98:0x748e9e,p(a,radius),p(a+.411,radius),p(a+.195,radius+.013))
  }
})

export function dyer(shop:Shop){
  const {work,f,s,x,n,side,rnd,phase,table,put,set,actor,occupy}=shop
  const coloursHere=colours[Math.floor(rnd()*colours.length)]
  const [ink,washed,dark,light]=coloursHere
  const p=f.pos
  const left=.328,length=4.439,v=-3.27
  const sag=(u:number)=>2.467-.173*sin(u*PI)
  for(const u of [left,left+length]){
    work.wood.box(umber,f,u,1.296,v,.142,2.592,.152)
    for(const y of [.188,2.326,2.476])work.iron.box(iron,f,u,y,v,.156,.053,.165)
    occupy(u,v,.149,.153)
  }
  for(let i=0;i<16;i++){
    const q=(j:number)=>p(left+length*j/16,sag(j/16),v)
    rod(work.wood,oak,q(i),q(i+1),.019,4)
  }
  for(const [t,name,paint,k]of [[.149,'sheet',light,.978],[.398,'towel',ink,1.053],
    [.613,'towel',washed,1.118],[.848,'sheet',dark,1.013]] as const){
    const u=left+length*t
    put(name,u,sag(t),v,0,[k,1.119+.178*rnd(),1.005],0,-.124*cos(PI*t),paint)
    for(const d of [-1,1]){
      const a=u+d*(name==='sheet'?.483:.331)
      work.wood.box(0xba8d55,f,a,sag((a-left)/length),v+.026,.048,.118,.054)
    }
  }
  // The paddle's working end travels in an arc forward of the worker.
  set('washTub',x,n,.141,1.646)
  work.get('chips').post(dark,f.point(x,n),.516,.572,.531,.563,18)
  animate(shop,x,.572,n,(root,q)=>{
    const surface=eddy(root)
    return (time,dt,d2)=>{
      const t=time+phase
      surface.rotation.y=t*.66+.31*sin(t*1.72)
      if(d2<127&&t%4.344<Math.min(.184,dt))tradeCue(time,q,'swirl',.143,.776+phase*.029,11.2)
    }
  })
  set('washTub',x-1.25*s,n+.168,-.094,1.147)
  work.get('chips').post(ink,f.point(x-1.25*s,n+.168),.243,.361,.397,.389,15)
  put('rugs',x-1.268*s,.35,n+.174,.603,.918,0,0,washed)
  actor(x,n-.894,x+.039,n,rnd()>.515?8:3,'brew')
  const h=table(side,n-.239,1.127,.792,.784)
  put('bolts',side-.223,h,n-.239,.087,.961,0,0,light)
  for(let i=0;i<3;i++)put('rugs',side+.257,h+i*.124,n-.225,rnd()*.138-.069,.905,0,0,coloursHere[i])
  set('nested',side-s*.052,n-1.011,.092,.744)
  set('pail',x+s*.947,n,.258)
  set('wicker',side,n+.457,.048)
  put('rugs',side,.258,n+.45,-.08,.981,0,0,ink)
  if(rnd()<.672)actor(x+s*.937,n-.647,side,n-.165,6,'watch')
}
