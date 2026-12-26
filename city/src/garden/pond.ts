import {along,dist,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {waterline} from '../landing'
import {sides} from '../mason'
import {rod} from '../moulding'
import {stand} from '../placement'
import {front} from '../rosenborg/site'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {canal,plankSpans,pond} from './site'

function deck({body,trim}:YardWork,[a,b,c,d,w]:typeof plankSpans[number]){
  const f=along([a,b],[c,d]),p=f.pos
  const pine=0x795b3f,oak=0x554435,green=0x535f49
  const r=random(Math.floor(c*80)),length=dist([a,b],[c,d])
  const deck=body.wood
  for(let i=0;i<53;i++){
    const u=length*(i+.5)/53
    deck.box(r()>.3?0x8e795d:0x70553d,f,u,.013,0,length/53-.009,.122,w+r()*.041)
  }
  for(const s of sides){
    const edge=s*(w/2-.078)
    deck.box(0x513f2a,f,length/2,-.174,edge,length+.07,.362,.162)
    deck.box(oak,f,length/2,.132,edge,length,.123,.16)
    for(let i=0;i<=6;i++){
      const u=i*length/6
      deck.box(pine,f,u,-.25,edge,.158,2.77,.164)
      trim.wood.box(green,f,u,.593,edge,.169,1.121,.177)
      trim.wood.box(0xa69878,f,u,1.163,edge,.23,.077,.233)
      if(!i)continue
      const x=u-length/6
      for(const q of sides){
        beam(trim.wood,green,p(x,.285,edge+q*.029),p(u,.948,edge+q*.029),.043,.08,.008)
        beam(trim.wood,green,p(x,.948,edge+q*.029),p(u,.285,edge+q*.029),.043,.08,.008)
        beam(deck,oak,p(u,-1.47,edge),p(u-q*.667,-.27,edge),.107,.159)
      }
    }
    for(const [h,width,y]of [[.241,.131,.091],[1.045,.159,.119],[1.12,.176,.041]])
      deck.box(green,f,length/2,h,edge,length+.183,y,width)
  }
}

export function fishpond(w:YardWork){
  const r=random(8277)
  const {body,trim}=w
  const leaf=trim.get('chips')
  for(let i=0;i<pond.length;i++){
    const a=pond[i],b=pond[(i+1)%4],f=along(a,b),length=dist(a,b)
    const p=f.pos,count=Math.ceil(length/1.94)
    body.stone.box(0x655a45,f,length/2,-.961,0,length+.52,1.799,.438)
    for(let k=0;k<count;k++){
      const u=length*(k+.5)/count
      const c=r()>.5?0x908168:0x9b8b76
      body.stone.box(c,f,u,-.043,0,length/count-.012,.216+r()*.051,.637)
      body.wood.box(0x524732,f,u,-.902,-.202,length/count+.03,.128,.112)
      trim.wood.post(0x504231,f.point(u,-.277),-1.6,-.329+r()*.28,.104,.094,8)
      if(r()>.349)continue
      // The oriented pond outline runs with water on its right.
      for(let j=0;j<21;j++){
        const x=u+(r()-.5)*1.31,z=-.273-.376*r(),y=waterline+.18+r()*.817
        const l=p(x-.018,waterline-.072,z),a=p(x+.018,waterline-.068,z)
        const m=p(x+.137*r(),y,z-.31*r())
        leaf.tri(j%3?0x7d8031:0x556034,l,a,m)
        if(j%8===0)rod(trim.wood,0x6e5137,m,[m[0],y+.131,m[2]],.012,4)
      }
    }
  }
  for(const span of plankSpans)deck(w,span)
  // Two bare-board dipping stages, one with buckets and a gardener's pole.
  for(const [i,u]of [109.37,201.91].entries()){
    const n=canal(u)+5.16,g=front(u,n,180)
    for(let j=0;j<10;j++)body.wood.box(j%3?0x796449:0x8f7353,g,0,.033,.223*j-.046,3.187,.098,.212)
    for(const s of sides){
      const x=s*1.493
      body.wood.post(0x6c573e,g.point(x,1.873),-1.628,.243,.088,.085,7)
      body.wood.box(0x564835,g,x,-.093,1,.152,.191,2.117)
    }
    const put=stand(g)
    put('pail',-.761,-.486,.738)
    put(i?'washTub':'waterPail',-1.21,-.433,1.32)
    onDuty(g.point(.354,-.423),g.point(-.31,1.926),i?7:4,'tend')
    rod(trim.wood,0x765c39,g.pos(.432,.937,-.296),g.pos(.218,-1.198,3.073),.027)
  }
}
