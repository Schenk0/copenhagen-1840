import {type Batch,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {writingDesk} from '../ledger'
import {shifted} from '../mason'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {tradeCue} from './tradesCalls'
import {animate,bone,brass,component,iron,oak,shelves,type Shop,umber,unit} from './tradesFixtures'

const {PI,sin,cos}=Math

function dial(b:Batch,f:Frame,x:number,h:number,n:number,r:number){
  const at=(a:number,size:number,height=0)=>f.pos(x-r*size*sin(a),h+r*size*cos(a),n+height)
  const roman=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']
  for(let i=0;i<36;i++){
    const a=PI*i/18,z=a+PI/18
    b.quad(brass,at(a,1,-.068),at(a,1),at(z,1),at(z,1,-.068))
    b.quad(0xd2ab67,at(a,1),at(a,.913,.018),at(z,.913,.018),at(z,1))
    b.tri(0xf4e7ca,at(a,.913),at(z,.913),at(a,0))
    if(i%3)continue
    const label=roman[i/3]
    for(let k=0;k<label.length;k++){
      const t=a+(k-(label.length-1)/2)*.088
      const stroke=(foot:number,head:number)=>b.quad(iron,
        at(t+foot-.014,.66,.003),at(t+foot+.014,.66,.003),
        at(t+head+.014,.84,.003),at(t+head-.014,.84,.003))
      if(label[k]==='I')stroke(0,0)
      else{
        const foot=label[k]==='V'?0:.036
        stroke(foot,-.036)
        stroke(-foot,.036)
      }
    }
  }
  // The frame's first axis runs to the viewer's left. Both hands
  // follow the longcase clocks and read 08.45 on entering the yard.
  for(const [a,end]of [[PI*8.75/6,.588],[PI*1.5,.865]]){
    const c=0x2d2a27
    b.tri(c,at(a-PI/2,.044,.009),at(a,end,.009),at(a+PI/2,.044,.009))
    b.tri(c,at(a-PI/2,.044,.009),at(a,-.187,.009),at(a+PI/2,.044,.009))
  }
  sphere(b,brass,f,x,h,n+.021,.028,5)
}

const pendulum=component(b=>{
  rod(b,brass,[0,0,0],[0,-.674,0],.014,6)
  sphere(b,0xe2b45f,unit,0,-.652,0,.106,9,.102)
  rod(b,iron,[0,-.73,0],[0,-.799,0],.019,5)
})

export function clockmaker(shop:Shop){
  const {work,paint,phase,s,x,n,side,f,rnd,set,put,table,actor}=shop
  const p=f.pos
  const y=table(x,n,2.38,.839,.796)
  const u=x-.641*s
  work.wood.box(umber,f,u,y+.059,n,.838,.118,.518)
  for(const dir of [-1,1]){
    const v=u+.311*dir
    turnings(work.wood,paint,f,v,n,[[y+.099,.068],[y+.21,.068],[y+.243,.042],[1.861,.041],[1.927,.073]],7)
    work.iron.box(brass,f,v,1.854,n,.107,.041,.108)
    sphere(work.iron,brass,f,v,2.521,n,.059,6,.092)
    rod(work.iron,iron,p(v,2.397,n),p(v,2.494,n),.027,6)
  }
  work.wood.box(paint,f,u,2.121,n-.057,.743,.592,.347)
  for(const h of [1.804,2.439])work.wood.box(umber,f,u,h,n-.045,.848,.087,.516)
  work.wood.box(paint,f,u,2.503,n-.047,.899,.058,.539)
  dial(work.get('chips'),f,u,2.116,n+.167,.296)
  animate(shop,u,1.812,n-.044,(root,source)=>{
    const bob=pendulum(root)
    return (time,dt,d2)=>{
      const t=time+phase
      bob.rotation.z=.271*sin(PI*t)
      if(d2<21&&t%1<Math.min(dt,.228))tradeCue(time,source,'buckle',.057,1.314,4.7)
    }
  })
  // A second movement lies open beside the mahogany case.
  const centre=x+.573*s
  put('board',centre,y,n,.052,1.306)
  for(const dir of [-1,1]){
    const v=centre+dir*.112
    const radius=dir>0?.083:.126
    work.iron.post(brass,f.point(v,n),y+.061,y+.091,radius,radius,15)
    work.iron.post(iron,f.point(v,n),y+.091,y+.132,.028,.025,7)
    for(let i=0;i<7;i++){
      const angle=PI*i/3.5
      work.iron.post(0x594637,f.point(v+radius*.64*sin(angle),n+radius*.64*cos(angle)),y+.091,y+.093,radius*.187,radius*.187,6)
    }
  }
  put('bell',x+.987*s,y,n+.143,.17)
  put('coffeeCup',x+.951*s,y,n-.168,.882)
  set('bornholm',side+s*.344,n-.655,-.176*s,.985)
  set('standur',side-.327*s,n-.961,.224*s,.921)
  set('stool',side-s*.072,n+.221,.214)
  put('books',side-s*.072,.441,n+.221,.044)
  actor(x+.311*s,n-.62,x+.276*s,n,5,'browse')
  if(rnd()<.426)actor(x+.827*s,n+.937,x+.133*s,n,2,'watch')
}

function print(landscape:boolean){
  return component(b=>{
    const p=unit.pos,ink=0x54452d
    b.quad(0xf0dfbb,p(-.192,0,0),p(.192,0,0),p(.196,-.266,.011),p(-.194,-.266,.013))
    b.quad(0xd8c59d,p(-.194,-.266,.013),p(.196,-.266,.011),p(.191,-.497,.038),p(-.195,-.512,.041))
    const strip=(left:number,right:number,h:number,y:number,n:number)=>
      b.quad(ink,p(left,y,n),p(left,y+h,n),p(right,y+h,n),p(right,y,n))
    strip(-.132,.132,.022,-.067,.006)
    strip(-.107,.107,.009,-.092,.007)
    if(landscape){
      strip(-.159,.146,.016,-.224,.017)
      b.tri(ink,p(-.066,-.213,.017),p(-.051,-.104,.017),p(-.038,-.213,.017))
      b.tri(ink,p(-.016,-.213,.017),p(.041,-.131,.017),p(.099,-.213,.017))
      for(const x of [-.117,-.071,.009,.092])strip(x,x+.03,.031,-.214,.016)
    }else{
      for(let i=0;i<7;i++)strip(-.146,.146,.007,-.131-i*.017,.016)
    }
    for(let i=0;i<9;i++){
      const y=-.281-i*.021
      const n=.019+i*.0022
      strip(-.159,i===8?-.054:-.016,.008,y,n)
      strip(.009,.151,.008,y,n)
    }
  })
}

const sheets=[print(true),print(false)]
function prints(shop:Shop){
  const {work,f,s,phase,rnd,x,occupy}=shop
  const left=x-1.287,span=2.574,n=-3.288
  const sag=(v:number)=>2.41-.173*sin(PI*v)
  for(const u of [left,left+span]){
    work.wood.box(oak,f,u,1.263,n,.094,2.526,.093)
    work.wood.box(umber,f,u,.21,n,.181,.421,.283)
    occupy(u,n,.149,.209)
  }
  for(let i=0;i<10;i++){
    const q=(j:number)=>f.pos(left+span*j/10,sag(j/10),n)
    rod(work.wood,umber,q(i),q(i+1),.012,4)
  }
  animate(shop,left,0,n,root=>{
    const line=Array.from({length:6},(_,i)=>{
      const v=(i+.5)/6
      const u=span*v
      const paper=sheets[(i+(s>0?0:1))%2](root,u,sag(v))
      paper.rotation.z=-.194*cos(PI*v)+.072*(rnd()-.5)
      work.wood.box(umber,f,left+u,sag(v),n+.026,.027,.093,.041)
      return paper
    })
    return time=>{
      for(let i=0;i<line.length;i++){
        const t=time+phase+i*.291
        line[i].rotation.x=.119+.203*sin(t*2.99)+.076*sin(t*5.22)
      }
    }
  })
}

export function bookbinder(shop:Shop){
  const {work,f,s,x,n,side,rnd,paint,table,put,actor}=shop
  const paper=table(x,n,2.436,.965,.749)
  const w=x+.068*s
  const at=writingDesk(shifted(f,w,n+.284),(name,u,z=0,a=0,k=1)=>put(name,w+u,paper,n+z,a,k))
  // Match the quill's writing and dipping cycle to its two targets.
  onDuty(at,f.point(w-.198,n+.18),2,'write')
  put('volumes',x-.773,paper,n+.157,.049,.935)
  put('stationery',x-.804,paper,n-.135,-.063,.929)
  put('books',x+.834,paper,n+.012,.416,1.091)
  put('books',x+.841,paper+.182,n+.013,-.179)
  const y=table(side,n-.117,1.119,.783,.661),v=n-.117
  for(const d of [-1,1]){
    work.wood.box(oak,f,side+d*.428,y+.418,v,.129,.888,.169)
    work.iron.box(iron,f,side+d*.428,y+.697,v,.146,.034,.186)
  }
  work.wood.box(umber,f,side,y+.82,v,1.078,.151,.197)
  work.wood.box(umber,f,side,y+.089,v,.811,.16,.483)
  work.wood.box(paint,f,side,y+.342,v,.712,.124,.432)
  for(let i=0;i<4;i++)work.get('chips').box(i%2?bone:0xccba93,f,side,y+.181+i*.025,v,.584,.024,.388)
  const c=f.point(side,v)
  work.wood.post(oak,c,y+.363,y+1.175,.081,.079,10)
  for(let i=0;i<6;i++)work.wood.post(umber,c,y+.461+i*.049,y+.481+i*.049,.09,.089,8)
  rod(work.wood,umber,f.pos(side-.451,y+1.063,v-.099),f.pos(side+.463,y+1.063,v+.099),.039,6)
  for(const d of [-1,1])sphere(work.wood,oak,f,side+d*.466,y+1.063,v+d*.099,.066,6)
  const bookcase=side-.166*s
  shelves(shop,bookcase,-3.132,1.154,[.317,.784,1.277,1.746])
  for(const [i,h]of [.317,.784,1.277,1.746].entries()){
    put(i%2?'calf':'volumes',bookcase-s*.218,h,-3.143,.031,rnd()*.187+.792)
    put('books',bookcase+s*.239,h,-3.112,-.174+i*.087)
    if(i!==3)put('books',bookcase+s*.238,h+.169,-3.113,.134)
  }
  prints(shop)
  if(rnd()<.491)actor(side,n+.667,x,n,8,'watch')
}
