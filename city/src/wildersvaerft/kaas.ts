import {barrow} from '../carts'
import {resident} from '../crowd'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {benchTools,block,boards,hands,hemp,iron,line,oak,pine,tar,yaw} from '../fladen/kit'
import {face,path} from '../frelsers/site'
import {hull} from '../gammelholm/boatyard'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import {Lettering} from '../nyhavn/lettering'
import {tally} from '../nyhavn/merchant'
import {at} from '../orlog/site'
import {rectangle} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {overheadGate,prop} from '../world'
import {haulingBed} from './bed'
import {launch,lighter} from './plan'

const {PI,sin}=Math

// A temporary fly over the after end. The lower edge follows the
// weather side. Keep the port side high enough to bring in timber.
function cover(w:YardWork){
  const f=launch,p=f.pos,b=w.body.wood,cloth=new MarketCloth()
  const left=-8.923,right=-.381,length=right-left,ridge=6.131
  for(const s of sides){
    const n=s*3.438,eave=s>0?4.627:3.481
    const l=left-.276,r=right+.283
    beam(b,tar,p(l,eave,n),p(r,eave,n),.236,.249)
    for(const x of [left,right]){
      b.box(tar,f,x,.133,n,.416,.286,1.321)
      beam(b,oak,p(x,.193,n),p(x,eave,n),.236,.241,.014,f)
      block(f,x,n,.431,1.33)
      beam(b,pine,p(x,eave-.935,n),p(x+(x===left?1:-1)*1.163,eave,n),.155,.162)
      beam(b,pine,p(x,eave,n),p(x,ridge,0),.179,.197)
      w.trim.iron.box(iron,f,x,.667,n,.254,.112,.257)
    }
    const width=r-l
    cloth.patch(29,13,width,{field:s>0?0xd4bb92:0xc2a57a,trim:0x9b593d,braid:0},(u,v)=>{
      const x=l+width*u
      const belly=sin(PI*v)*sin(PI*u)
      const dip=.248*belly+.032*sin(51*u)*sin(PI*v)
      return {p:p(x,ridge+.157+v*(eave-ridge)-dip,(n+.162*s)*v),
        grain:[width*u,4.117*v],slack:.395*belly,hem:(1-v)*4.117}
    })
    // Tie the turned hems to the rail. The return hangs unevenly.
    cloth.patch(33,4,width,{field:0xc2a57a,trim:0x93492d,braid:1},(u,v)=>{
      const drag=.484+.183*sin(u*PI)+.086*sin(u*6*PI)
      return {p:p(l+u*width,eave+.157-drag*v,n+s*(.162+.098*v*sin(u*27))),
        grain:[width*u,v*drag],slack:v*.617,hem:(1-v)*drag}
    })
    for(let i=0;i<6;i++){
      const x=l+width*(i+.22)/5.44
      rod(w.trim.wood,hemp,p(x,eave+.247,n-.061*s),p(x,eave-.157,n+.211*s),.024,5)
    }
  }
  beam(b,oak,p(left-.457,ridge,0),p(right+.457,ridge,0),.231,.266)
  cloth.mesh(w.body.group)
  const signs=new Lettering(w)
  const tag=at(f,-4.611,3.535)
  for(const d of sides)line(w.trim.iron,iron,tag.pos(d*1.351,4.58,-.16),tag.pos(d*1.351,3.69,.062),.026,0,1)
  signs.board('J. KAAS',tag,0,3.47,3.191,.527,true)
  signs.finish()
  overheadGate(rectangle(f,(left+right)/2,0,length+.52,7.212),2.77)
}

function staging(w:YardWork){
  const b=w.body.wood,f=launch,p=f.pos,deck=1.187
  // Shore end stays open. The carpenter works down over the top strake.
  for(const x of [.846,2.994,5.632]){
    const n=x>5?2.16:2.72
    for(const s of sides)beam(b,oak,p(x,.028,n+s*.563),p(x,deck-.121,n+s*.481),.14,.161)
    b.box(oak,f,x,deck-.184,n,.216,.193,1.249)
  }
  for(let i=0;i<5;i++){
    const z=2.164+i*.251
    beam(b,i%2?pine:0xae8054,p(.538,deck-.056,z),p(3,deck-.056,z),.244,.113)
    beam(b,i%2?pine:0xae8054,p(3,deck-.056,z),p(5.961,deck-.056,z-.611),.244,.113)
  }
  block(f,1.762,2.683,2.582,1.363)
  block(at(f,4.51,2.397,.201),0,0,3.003,1.373)
  block(f,5.048,3.489,.901,1.13)
  for(const d of sides)beam(b,oak,p(5.042+d*.346,.042,4.006),p(5.042+d*.346,1.398,2.815),.089,.091)
  for(let i=0;i<4;i++){
    const v=i*.215+.141
    b.box(pine,f,5.041,.051+1.356*v,4.006-1.191*v,.767,.094,.133)
  }
  const {put,set,man}=hands(f)
  put('pail',.919,deck,2.769,.526)
  put('saw',3.331,deck,2.542,.327)
  resident(f.point(2.093,2.441),Math.atan2(-f.dz,f.dx),4,'tend',deck)
  man(2.486,4.073,2.084,2.442,5,'watch')
  set('hawser',6.475,2.266,.091,.872)
}

export function kaas(w:YardWork){
  for(const [f,l,b,framed]of [[launch,16.3,4.11,true],[lighter,11.44,3.174,false]] as const){
    hull(w,{f,x:0,n:0,l,b,framed})
    prop(rectangle(f,0,0,l+.196,b+.324))
  }
  haulingBed(w,launch,17.989,3.866)
  haulingBed(w,lighter,13.119,2.883)
  cover(w)
  staging(w)
  benchTools(w,at(launch,-5.653,3.719,.042),0)
  const {set,man,put}=hands(lighter)
  set('cask',-4.556,2.425,-.217)
  put('pail',-4.527,.874,2.468)
  set('washTub',-3.624,2.341,.091)
  man(-2.586,2.477,-3.47,2.12,3,'stoop')
  man(.441,2.266,.114,1.318,4,'tend')
  const alley=face(437.241,193.351,451.34,194.843)
  boards(w,alley,13.607,2.511,5)
  boards(w,at(alley,-1.521,-3.216,-.034),10.618,1.827,3)
  const end=hands(alley)
  end.set('roundwood',-.619,2.767,-.058,1.08)
  end.set('deals',4.313,2.612,.127)
  end.man(2.147,1.988,2.981,2.412,3,'watch')
  const book=face(385.999,211.018,392.92,210.085)
  tally(book)
  const hand=hands(book)
  hand.set('case',-1.829,-.342,.121)
  hand.put('bundle',-1.893,.358,-.362,.196)
  hand.set('chest',-2.648,-.418,-.171)
  hand.set('hawser',-2.155,.72,.034,.839)
  barrow(book.point(3.783,.666),yaw(book)+.196,'cargo')
  hand.man(2.763,-.793,3.413,.612,4,'tend')
  const cart=face(409.445,214.344,398.421,216.72)
  marketCart(cart.point(0,0),yaw(cart),2,'tubs')
  const carter=hands(cart)
  carter.man(3.422,1.074,3.792,.249,4,'watch')
  carter.man(-2.238,-.235,-.948,.041)
  carter.set('pail',-2.306,1.098,.361)
  carter.set('tub',-3.137,.691,-.53)
  errands(path([381.894,216.784],[388.552,216.346],[395.631,215.381],[409.452,208.618],
    [431.172,203.148],[439.137,201.677],[440.514,199.825],[437.158,198.838],
    [421.462,202.281],[414.628,204.164],[403.443,207.108],[393.371,208.351],[383.416,208.536],
    [380.634,212.213]),[3,4,8,2,4,3],1.158,[0,4])
}
