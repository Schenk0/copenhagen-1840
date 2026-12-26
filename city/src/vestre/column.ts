import {type Group} from 'three'
import {along,frame,random} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {Studio} from '../latin/studio'
import {sides,Work} from '../mason'
import {turnings,sphere} from '../trinity/carving'
import {groundContact} from '../traffic'
import {axis as f,centre,pt} from './site'
import {medal,seat,virtues} from './virtues'

const {PI,cos,sin}=Math
const marble=0xe6e1d5,step=0xb88b79,brass=0xb58a52,bronze=0x594934,iron=0x343b37

function railing(w:Work,trim:Work){
  const at=(i:number,r:number)=>pt(r*cos(i*PI/32),r*sin(i*PI/32))
  w.stone.post(0x9b8f82,centre,-.04,.09,6.169,6.153,64)
  for(let i=0;i<64;i++){
    const [x,z]=at(i,6.067),b=at(i+1,6.067),g=along([x,z],b)
    w.stone.box(i%3?0xa9a299:0x9a8d83,g,.295,.144,0,.588,.192,.251)
    for(const y of [.309,.976,1.103])w.iron.box(iron,g,.298,y,0,.607,.042,.049)
    for(const u of [0,.148,.297,.446]){
      const foot=g.point(u,0)
      const main=u===0&&i%4===0
      w.iron.post(iron,foot,.219,1.112,main?.058:.016,main?.047:.016,6)
      const h=main?1.208:1.142
      trim.iron.post(iron,foot,1.106,h,main?.062:.026,main?.066:.032,6)
      if(main)sphere(trim.iron,bronze,g,0,h+.062,0,.075)
      else trim.iron.post(iron,foot,h,h+.099,.031,0,4)
    }
  }
}

function slab(w:Work,x:number,y:number,h:number,c:number){
  w.stone.box(c,f,0,y+.5*h,0,2*x,h,2*x)
}

function die(w:Work,trim:Work){
  for(const [x,y,h] of [[3.46,.079,.173],[3.108,.252,.213],[2.637,.465,.198]]){
    slab(w,x,y,h,step)
    const cut=trim.stone
    for(const s of sides)for(let i=-2;i<=2;i++){
      const n=(i+.117*sin(y*i*9))*x*.347
      cut.box(0x694e42,f,n,y+h*.5,s*x,.016,h,.014)
      cut.box(0x694e42,f,s*x,y+h*.5,n,.014,h,.016)
    }
  }
  for(const [x,y,h] of [[2.088,.663,.423],[1.69,1.086,.164],[1.56,1.25,1.644],
    [1.618,2.894,.146],[1.795,3.04,.166],[1.688,3.206,.148],[1.132,3.354,.279],[.971,3.633,.155]])
    slab(w,x,y,h,y<1.09?0xb8a69a:marble)
  for(const x of sides)for(const z of sides){
    turnings(w.stone,marble,f,x*seat,z*seat,[
      [.731,.721],[1.12,.721],[1.148,.666],[1.232,.662],[1.238,.614],[1.263,.568],
      [2.229,.567],[2.242,.562],[2.254,.568],[2.855,.568],[2.92,.594],
      [2.934,.626],[3.007,.627],[3.094,.711],[3.191,.738],[3.216,.738],
      [3.216,.598],[3.331,.588],[3.331,.467],[3.527,.444],[3.548,.393],[3.548,0]
    ],28)
  }
  const relief=new Studio()
  for(const s of sides){
    const g=frame(centre,-f.dz*s,f.dx*s)
    const left=g.pos
    const radius=.553
    for(let i=0;i<44;i++){
      const a=i*PI/22,b=(i+1)*PI/22
      const ring=(x:number,r:number,n:number)=>left(r*cos(x),2.081+r*sin(x),n)
      w.stone.tri(0xc0ad95,left(0,2.081,1.591),ring(a,radius,1.591),ring(b,radius,1.591))
      w.stone.quad(0xd0c3ab,ring(a,radius,1.621),ring(b,radius,1.621),
        ring(b,radius+.071,1.561),ring(a,radius+.071,1.561))
    }
    medal(relief,g,s===1)
    const k=frame(centre,s*f.dx,s*f.dz)
    w.stone.box(0xcfbfae,k,0,2.065,1.578,1.267,1.206,.056)
    w.stone.box(0xece7df,k,0,2.065,1.604,1.176,1.119,.053)
    const plaque=s>0?['GRUNDSTENEN','BLEV LAGT AF','FREDERIK','KONGENS SØN','FOLKETS VEN']:
      ['FOR CHRISTIAN','DEN SYVENDE','DE DANSKES OG','NORSKES KONGE','AF EENIGE OG','TAKNEMMELIGE BORGERE']
    plaque.forEach((v,i)=>lettering(trim.iron,bronze,k,0,2.384-i*.146,1.637,v,.064,1.047))
  }
  relief.finish(trim,'Trældom afskaffes · Retfærdighedens Genius')
}

// The old sandstone came in unequal courses. Keep a fine, shaded joint
// under each bed while tapering the four faces to a low pyramidal cap.
function shaft(w:Work,trim:Work){
  const low=3.788,top=17.739
  const rng=random(537177)
  const width=(y:number)=>.731-(y-low)*.0172
  for(let y=low;y<top;){
    const t=Math.min(top,y+.36+rng()*.264)
    const tint=[0xa77865,0xac7d65,0xb0836e,0xab7b67][Math.floor(rng()*4)]
    for(const s of sides){
      for(const g of [frame(centre,f.dx*s,f.dz*s),frame(centre,-f.dz*s,f.dx*s)]){
        const p=(u:number,h:number,d=0)=>g.pos(u*width(h),h,width(h)-d)
        w.stone.quad(tint,p(-1,y),p(-1,t-.011),p(1,t-.011),p(1,y))
        w.stone.quad(0x805842,p(-1,t-.011),p(-1,t),p(1,t),p(1,t-.011))
        if(t===top)w.stone.tri(0xac806d,p(-1,t),g.pos(0,17.998,0),p(1,t))
      }
    }
    y=t
  }
  for(const s of sides){
    const g=frame(centre,-f.dz*s,f.dx*s)
    const lines=s<0?['KONGEN','KIENDTE','AT','BORGERFRIHED','BESTEMT','VED','RETFÆRDIG LOV','GIVER',
      'KIÆRLIGHED TIL','FÆDRELAND','MOD TIL DETS VÆRN','LYST TIL KUNDSKAB','ATTRAA TIL FLID','HAAB OM HELD']:
      ['KONGEN','BØD','STAVNSBAANDET','SKAL OPHØRE','LANDBOLOVENE','GIVES','ORDEN OG KRAFT','AT',
        'DEN FRIE BONDE','KAN VORDE','KIÆK OG OPLYST','FLITTIG OG GOD','HÆDERLIG BORGER','LYKKELIG']
    lines.forEach((v,i)=>{
      const h=10.869-i*.344
      lettering(trim.iron,i%3?brass:0x99774b,g,0,h,width(h)+.011,v,.116,2*width(h)-.097)
    })
  }
}

export function monument(parent:Group){
  const w=new Work('honed'),trim=new Work('honed')
  railing(w,trim)
  die(w,trim)
  shaft(w,trim)
  virtues(w)
  groundContact(centre,Math.atan2(f.dz,f.dx),8.733,8.733,.857)
  w.finish(parent,'Frihedsstøtten',centre,745)
  trim.finish(parent,'Frihedsstøtten · indskrifter og gitter',centre,87)
}
