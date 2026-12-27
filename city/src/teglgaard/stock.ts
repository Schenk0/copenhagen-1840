import {along,random,type Frame,frame} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,panel} from '../nyhavn/lodging/joinery'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,counter,floor,point,room} from './plan'

const oak=0x66371f,fruit=0x864723,ebony=0x39211b,tar=0x273c38,gilt=0xcc9846
const F=floor+counter.top
export const drawers={u:7.109,pitch:.552,h:1.034,n:-4.558}

function desk(work:YardWork){
  const {body,trim}=work
  const {left,right,front,back,top}=counter
  const w=right-left,x=(right+left)*.5,n=-(front+back)*.5
  body.wood.box(oak,axis,x,floor+top*.5,n,w,top-.026,back-front)
  for(const [z,y,d,c] of [[floor+.104,.195,.024,ebony],[floor+.209,.038,.045,fruit],
    [F-.112,.036,.025,ebony],[F-.042,.078,.066,fruit]]){
    body.wood.box(c,axis,x,z,n,w+d*2,y,back-front+d*2)
  }
  for(let i=0;i<7;i++){
    const u=left+w*(i+.5)/7
    panel(work,axis,u,floor+.521,-front,w/7-.146,.473,fruit)
    for(const s of sides)trim.wood.box(oak,axis,u+s*w/14,floor+.522,-front,.065,.601,.061)
  }
  // The receiving end of the counter is capped in a slab of pale stone.
  body.get('honed').box(0xdacdb8,axis,10.939,F-.016,n,2.911,.039,back-front+.093)
  for(let i=0;i<3;i++){
    trim.wood.box(i===2?0xa16436:0x9b5b2b,axis,7.901,F-.019,n+(i-1)*.28,3.126,.04,.279)
  }
  for(const d of [back-.05,front+.05]){
    rod(trim.iron,brass,axis.pos(6.412,F,-d),axis.pos(9.46,F,-d),.006)
  }
}

function sugar(work:YardWork,x:number,n:number,y:number,h:number,open=false){
  const {trim}=work
  const r=h*.236,paper=0x315e89,white=0xf5ebd0
  if(open){
    turnings(trim.get('whitewash'),white,axis,x,n,[[y,r],[y+.892*h,.061*h],
      [y+.961*h,.043*h],[y+h,0]],13)
  }
  const upper=y+h*(open?.539:.938)
  const top=open?.148*h:.067*h
  turnings(trim.wood,paper,axis,x,n,[[y,r+.006],[y+.03,r+.009],[upper,top],
    [upper+(open?.006:.041),open?top-.006:0]],13)
  const k=y+h*.341
  turnings(trim.wood,0xdac198,axis,x,n,[[k-.004,r*.797],[k+.004,r*.797]],15)
  if(open)return
  const v=y+h*.467
  trim.wood.box(0xe4d8b7,axis,x,v,n+r*.701,.082,.069,.009)
  sphere(trim.wood,0x972719,axis,x,v,n+r*.731,.019,8,.021)
}

function caddy(work:YardWork,f:Frame,x:number,y:number,n:number,c:number,h:number,w:number){
  const {trim}=work
  trim.wood.box(c,f,x,y+h*.472,n,w,h*.944,w*.872)
  for(const [v,a,b] of [[.013,1.043,.051],[.904,1,.022],[.986,1.038,.066]]){
    trim.iron.box(gilt,f,x,y+v*h,n,w*a,h*b,w*.872*a)
  }
  sphere(trim.iron,gilt,f,x,y+h+.021,n,.017,7)
  const z=n+w*.439
  trim.iron.box(gilt,f,x,y+.51*h,z,w*.684,h*.586,.009)
  trim.wood.box(c,f,x,y+.51*h,z+.006,w*.628,h*.54,.008)
  trim.iron.box(0xf0cd88,f,x,y+.54*h,z+.013,w*.419,h*.141,.006)
}

function cases(work:YardWork){
  const {body,trim}=work
  const {u,pitch,n,h}=drawers
  const width=pitch*14,x=u+pitch*6.5,end=room.back
  const randomise=random(8415)
  body.wood.box(ebony,axis,x,floor+1.414,-end+.066,width,2.818,.096)
  body.wood.box(oak,axis,x,floor+.505,-end+.284,width,.996,.503)
  for(const v of [F+.03,F+.648,F+1.296,F+1.873]){
    body.wood.box(fruit,axis,x,v,-end+.291,width+.088,.056,.526)
    trim.wood.box(0x995831,axis,x,v,-end+.557,width+.108,.035,.038)
  }
  for(const k of [0,4,8,11,14]){
    body.wood.box(oak,axis,u+pitch*(k-.5),floor+1.431,-end+.262,.075,2.851,.538)
    trim.wood.box(fruit,axis,u+pitch*(k-.5),floor+1.431,-end+.552,.047,2.848,.058)
  }
  course(body.wood,oak,axis,x-width*.5,x+width*.5,F+1.935,[
    [-.094,-4.75],[-.091,-4.421],[-.057,-4.409],[-.018,-4.343],[.043,-4.323],[.043,-4.869]
  ])
  const paints=[0x772927,0x324d48,0xb07439,0x3c4658,0x756341]
  for(let i=0;i<14;i++){
    const at=u+i*pitch
    for(let j=0;j<3;j++){
      const y=h-.258*j
      raised(trim.wood,randomise()<.5?fruit:0x794329,axis,at,y,n+.103,pitch-.059,.239,.05,.024)
      trim.iron.box(brass,axis,at,y+.019,n+.161,.194,.073,.018)
      trim.wood.box(0xf1d694,axis,at,y+.021,n+.172,.174,.059,.006)
      trim.iron.box(0xc3964b,axis,at,y-.042,n+.183,.094,.033,.052)
    }
    const tone=paints[Math.floor(i/3)]
    const dy=(i%3)*.039
    caddy(work,axis,at,F+.68,-4.729,tone,.443+dy,.371)
    if(i>10){
      sugar(work,at-.057,-4.716,F+.061,.487+randomise()*.05,i===12)
    }else{
      for(const s of sides){
        const at2=at+s*.117,r=.078+randomise()*.014,t=F+.058
        const glow=0xb6b593,a=0x454a29,l=t+.214+randomise()*.091
        turnings(trim.iron,i%3===0?0x59401c:a,axis,at2,-4.69,[
          [t,r*.94],[t+.026,r],[l,r],[l+.054,.033],[l+.133,.03],[l+.143,.035],[l+.163,0]
        ],9)
        turnings(trim.wood,i%2?0xd4bf91:glow,axis,at2,-4.69,[[t+.07,r+.001],[t+.192,r+.001]],9)
        trim.wood.post(umber,point(at2,4.69),l+.154,l+.19,.021)
      }
    }
    if(i>=4&&i<=7){
      const f=F+1.328
      turnings(trim.get('honed'),0xe7dcbc,axis,at,-4.719,[
        [f,.108],[f+.021,.135],[f+.344,.155],[f+.391,.122],[f+.419,.131],
        [f+.426,.148],[f+.441,.148],[f+.472,.031],[f+.492,.022],[f+.496,0]
      ],14)
      for(const [z,r] of [[.031,.137],[.302,.154],[.331,.155],[.432,.15]]){
        turnings(trim.get('honed'),0x414c69,axis,at,-4.719,[[f+z,r],[f+z+.012,r+.001]],14)
      }
    }else{
      for(const s of sides)caddy(work,axis,at+s*.117,F+1.327,-4.71,paints[(i+2)%5],.318+dy,.199)
    }
  }

  const side=along(point(6.256,room.front),point(6.256,room.back))
  body.wood.box(0x574437,side,2.29,floor+1.277,.157,4.453,2.553,.381)
  for(let j=0;j<5;j++){
    const y=floor+.246+.496*j
    body.wood.box(oak,side,2.286,y,.423,4.48,.064,.256)
    for(let i=0;i<10;i++){
      const x=.282+.443*i
      if(randomise()<.133)continue
      caddy(work,side,x,y+.034,.381,paints[j],.337+randomise()*.081,.327)
    }
  }
}

const umber=0x734728
export function cupboards(work:YardWork){
  desk(work)
  cases(work)
  const {body}=work
  const sill=floor+.69
  body.wood.box(tar,axis,9.038,floor+.333,-.563,4.483,.674,.391)
  body.wood.box(umber,axis,9.038,sill-.022,-.563,4.537,.049,.427)
  for(const [x,h] of [[7.017,.537],[7.383,.817],[7.799,.715],[8.48,.52],[8.852,.752],[9.246,.629],[10.025,.537]]){
    sugar(work,x,-.549,sill,h,x===8.852)
  }
  for(const [x,z,height,open] of [[8.319,2.943,.729,0],[8.689,2.932,.629,1],[9.157,3.079,.545,0]]){
    sugar(work,x,-z,F+.002,height,!!open)
  }
  // Twine tied around small, folded papers awaiting collection.
  for(const [x,d,a,k] of [[9.789,2.711,.141,1],[9.557,2.849,-.156,1.184],[11.52,2.873,.527,.846]]){
    const q=frame(point(x,d),Math.cos(a),Math.sin(a))
    const paper=work.trim.get('whitewash'),h=.131*k,w=.193*k
    paper.box(0xdac29b,q,0,F+h*.47,0,w,h*.914,.158)
    paper.box(0xcba97f,q,0,F+h*.972,-.013,w,.015,.083)
    for(const s of sides){
      paper.box(0xe4ccab,q,w*.499*s,F+h*.46,0,.013,.047,.157)
      rod(work.trim.wood,0x775331,q.pos(0,F,.079*s),q.pos(0,F+h,.079*s),.003,4)
    }
    rod(work.trim.wood,0x775331,q.pos(0,F+h,.08),q.pos(0,F+h,-.08),.003,4)
    rod(work.trim.wood,0x775331,q.pos(w*.5,F+h,0),q.pos(-w*.5,F+h,0),.003,4)
  }
  caddy(work,axis,11.89,F+.007,-2.889,0xb44a2b,.414,.326)
  caddy(work,axis,12.201,F+.007,-3.024,0x2d4d5a,.337,.221)
}
