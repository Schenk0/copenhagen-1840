import type {Group} from 'three'
import {type V,type Batch,frame,random} from '../geometry'
import {sides} from '../mason'
import {MarketCloth} from '../marketCloth'
import {dress} from '../models'
import {rod} from '../moulding'
import {Docks,beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {Works} from '../rasphus/building'
import {windlass} from '../holmen/yard/winch'
import {resident} from '../crowd'
import {finish,hemp,iron,oak,soot,spar} from './joinery'
import {hull,merchant,ribs,type Vessel} from './hull'

const {sin,PI}=Math

function rope(b:Batch,c:number,a:V,d:V,r:number,slack:number){
  let last=a
  for(let i=1;i<=12;i++){
    const s=i/12
    const end:V=[a[0]+s*(d[0]-a[0]),a[1]+s*(d[1]-a[1])-slack*4*s*(1-s),a[2]+s*(d[2]-a[2])]
    rod(b,c,last,end,r,5)
    last=end
  }
}

// A long pair of skids falls from the head of the stocks to the water.
// Shorter transverse beds cradle the keel. The upper supports bear on
// the bilges and terminate under the wales, clear of the scaffolding.
function ways(w:Works,b:Batch,v:Vessel){
  const {f,deck,length,finished,stern,at}=v
  const p=f.pos
  const head=finished?21.353:17.441,end=finished?-13.887:-12.844
  const edge=finished?6.28:5.76
  const rng=random(finished?6661:699)
  const tones=[0x554331,0x76513c,0x725542,0x593e31,0x805136]
  const timber=()=>tones[Math.floor(tones.length*rng())]
  groundContact(f.point((head+end)*.5,0),Math.atan2(f.dz,f.dx),head-end,edge*2,.854)
  for(const s of [-1,-.38,0,.38,1]){
    const n=s*1.387
    beam(b,0x48352a,p(head,deck(head)-.117,n),p(end,deck(end)-.117,n),.278,.278)
    beam(b,0x574034,p(end,deck(end)-.117,n),p(end-8.28,-1.416,n),.278,.278)
    for(const a of [-1.005,-4.438,-6.576]){
      const u=end+a
      if(Math.abs(s)<.6)continue
      beam(b,0x4c3a2d,p(u,-1.744,n),p(u,deck(end)-.234+a*.163,n),.241,.271,.023,f)
    }
  }
  for(const s of sides){
    for(const k of [.296,.673,.929]){
      const n=k*edge*s
      beam(b,timber(),p(-.607,deck(-.607)-.172,n),p(head,deck(head)-.172,n),.328,.304)
    }
  }
  for(let i=0;i<38;i++){
    const u=end+.331+i*(head-end-.461)/37
    const width=u<-.186?1.586:edge-.077*rng()
    const y=deck(u)
    beam(b,timber(),p(u,y,-width),p(u,y,width),.384,.222,.019)
    if(u>=stern-.491&&u<=stern+length+.34)w.main.wood.box(0x71442b,f,u,y+.174,0,.351,.158,1.129)
    if(u<.387)continue
    for(const s of sides){
      const n=width*.934*s
      if(i%3===0)for(const d of [n,n*.33]){
        beam(b,soot,p(u,-.142,d),p(u,y-.074,d),.276,.311,.007,f)
        w.trim.iron.box(iron,f,u,y+.128,d,.059,.046,.069)
      }
    }
  }
  for(const s of sides){
    const n=s*(edge-.387)
    for(let i=0;i<=10;i++){
      const u=stern+1.534+i*(length-2.418)/10
      const t=(u-stern)/length
      const heel=p(u,.113,n)
      const foot=p(u+.479,deck(u)+.093,n*.538)
      beam(b,timber(),heel,at(t,.579,s,.067),.199,.22)
      beam(b,timber(),foot,at(t,.251,s,.048),.212,.189)
      beam(b,0x593f2b,p(u-.618,.089,n),p(u+.618,.089,n),.381,.187)
      const r=p(u,.293,n+.066*s)
      w.main.wood.box(soot,f,u,.267,n,.284,.215,.364)
      w.trim.iron.box(iron,f,u,.34,n,.313,.068,.392)
      if(!i||i===10)continue
      rod(w.trim.iron,iron,r,p(u,.483,n+.054*s),.026,5)
    }
  }
  const winding=frame(f.point(head-.573,0),f.dz,-f.dx)
  const y=deck(head)+.096
  w.main.wood.box(soot,f,head-.561,y-.117,0,1.411,.22,4.924)
  windlass({body:w.main,trim:w.trim},winding,0,y)
  rope(w.joinery.wood,hemp,p(head-.58,y+1.296,.096),at(1,.41,0),.043,.148)
}

function viewingStage(w:Works,b:Batch,v:Vessel,s:number){
  const {f,stern,length,finished,sample,at}=v
  const p=f.pos,first=stern+length*.229,last=stern+length*.789
  const height=finished?3.264:2.543,n=s*(v.beam*.5+.815)
  const cols=finished?6:5
  const step=(last-first)/cols
  for(const k of [-1,0,1]){
    const x=n+.366*k
    beam(b,k?0x93643d:0x9c7049,p(first-.573,height-.06,x),p(last+.604,height-.06,x),.354,.121)
  }
  for(let i=0;i<=cols;i++){
    const u=first+i*step
    const rim=n+.382*s
    beam(b,oak,p(u,height-.191,n-.722),p(u,height-.191,n+.724),.178,.162)
    beam(b,soot,p(u,.031,rim),p(u,height+.941,rim),.164,.162,.013,f)
    if(i>0){
      rope(w.joinery.wood,hemp,p(u-step,height+.867,rim),p(u,height+.867,rim),.024,.164)
      beam(b,oak,p(u-step,.107,rim),p(u,height-.298,rim),.111,.123)
    }
    beam(b,oak,p(u,.513,rim),p(u,height-.173,n-.479*s),.129,.161)
  }
  const climb=height*.347
  for(const d of sides)beam(b,0x845d39,p(last+.851+climb,.09,n+.244*d),p(last+.151,height+.854,n+.244*d),.088,.119)
  for(let i=0;i<height/.318;i++){
    const y=.173+.312*i
    const u=last+.851+climb-(.7+climb)*(y-.09)/(height+.764)
    beam(w.joinery.wood,spar,p(u,y,n-.266),p(u,y,n+.266),.061,.072)
  }
  const u=first+step*(finished?3.723:3.2)
  const t=(u-stern)/length
  const worker=f.point(u,n-.092*s)
  const angle=Math.atan2(-f.dz*s,f.dx*s)
  const put=dress(f)
  if(finished){
    resident(worker,angle,3,'stoop',height+.002)
    put('pail',u-.168*s,height+.011,n-.366*s,.118,.867)
    put('pot',u+.814,height+.012,n-.198*s,.36,1.213)
    const high=sample(t,.719).y
    beam(b,0x694835,p(u-.282,height+.24,n-.232*s),at(t,.719,s,.164),.038,.052,0)
    w.joinery.wood.box(0x453222,f,u,high,n-.641*s,.11,.217,.13)
  }else{
    resident(worker,angle+.242,4,'watch',height+.002)
    put('axe',u+.518,height+.069,n-.132*s,.611,.843)
  }
}

// A pair of sheer legs over the merchantman. The guys end on the
// timbers of the ways. The moving block is still holding a deck beam.
function sheers(w:Works,b:Batch){
  const {f,at,deck}=merchant
  const foot=1.483,station=4.592,peak=16.479
  const p=f.pos
  for(const s of sides){
    beam(b,0x855b36,p(foot+s*.216,deck(foot)+.058,6.367*s),p(station+.431+s*.159,peak+1.43,-.591*s),.359,.38,.052)
    beam(b,oak,p(foot-1.833,deck(foot-1.833),s*5.766),p(foot+.844,3.519,s*4.782),.183,.164)
    const top=p(station+s*.173,peak+.592,-.299*s)
    rope(w.main.wood,soot,top,p(-12.194,.643,s*4.986),.036,.216)
    rope(w.main.wood,soot,top,p(20.445,1.471,s*5.326),.034,.34)
    for(const u of [-12.194,20.445]){
      const x=u<0?4.986:5.326
      beam(b,0x4f3927,p(u,-.097,x*s),p(u,deck(u)+.721,x*s),.277,.286,.018,f)
    }
  }
  for(let j=0;j<7;j++)ring(w.joinery.wood,hemp,f,station,peak-.209+j*.073,0,.403,.043,PI*.5,16)
  const moving=9.643,anchor=peak-.39
  for(const y of [moving,anchor]){
    w.main.wood.box(oak,f,station,y,0,.397,.583,.462)
    w.joinery.iron.box(iron,f,station,y,.016,.42,.134,.513)
    ring(w.joinery.iron,iron,f,station,y-.389,0,.119,.034)
  }
  const {u,y}=merchant.sample(.559,.914)
  for(const s of sides){
    for(const a of sides)rod(w.main.wood,hemp,p(station+.112*a,moving+.117,.184*s),p(station+.112*a,anchor,.184*s),.027,6)
    rope(w.main.wood,hemp,p(station,moving-.467,0),p(u,y+.216,s*2.661),.047,.098)
  }
  beam(b,0x916a45,at(.559,.914,-.913),at(.559,.914,.913),.292,.382)
}

function canvas(w:Works){
  const {f,length,stern,sample}=merchant
  const cloth=new MarketCloth(),width=6.431
  const top=(t:number,s:number)=>sample((t-stern)/length,s)
  const shade={field:0xd9c298,trim:0x995137,braid:0}
  const a=-4.312
  for(const s of sides){
    const u=a+(s+1)*width*.5
    const {y,n}=top(u,1)
    beam(w.main.wood,spar,f.pos(u,y-.282,n),f.pos(u,y+2.041,n),.097,.12,.011,f)
    beam(w.main.wood,spar,f.pos(u,2.833,5.451),f.pos(u,y+.918,5.451),.109,.115,.011,f)
  }
  cloth.patch(58,16,width,shade,(u,v)=>{
    const x=a+width*u
    const {y,n}=top(x,1)
    const crease=sin(23*u)+.31*sin(46*u+.341*v)
    return {p:f.pos(x,y+1.931-v*1.185-.133*sin(v*PI)-.316*sin(u*PI)+.032*crease,
      n-.019+(5.617-n)*v),grain:[u*width,v*2.114],slack:.166*v,hem:2.1*(1-v)}
  })
  cloth.patch(58,8,width,shade,(u,v)=>{
    const x=a+width*u
    const {y}=top(x,1)
    const crease=sin(23*u)+.31*sin(46*u+.341)
    return {p:f.pos(x,y+.746-.316*sin(u*PI)+.032*crease-v*(.513+.049*crease),5.598+.039*v*crease),
      grain:[u*width,2.114+v*.513],slack:.763*v,hem:.513*(1-v)}
  })
  cloth.mesh(w.main.group)
}

export function builders(parent:Group){
  for(const v of [merchant,ribs]){
    const w=new Works(),way=new Docks(),b=way.pine
    ways(w,b,v)
    hull(w,b,v)
    viewingStage(w,b,v,v.finished?1:-1)
    if(v.finished){
      sheers(w,b)
      canvas(w)
    }
    way.finish(w.main.group)
    finish(parent,w,v.finished?'Briggen':'Spanterne',v.f.point(2.732,0))
  }
}
