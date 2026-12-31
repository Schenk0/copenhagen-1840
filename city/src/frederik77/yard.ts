import type {Group} from 'three'
import {finishDomestic,leafy,occupy,plot} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {along,dist,type P,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {axis,court} from '../kastellet/banks'
import {project} from '../kastellet/buildings'
import {stores} from '../kastellet/plan'
import {shifted,sides,type Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {beam} from '../timbers'
import {buildWing,type Exterior,type YardWork} from '../wing'

const oak=0x6a4832,pine=0xa58055,old=0x594534,red=0x914333
const p=axis.pos

function fence({body,trim}:YardWork,a:P,b:P,high:number,closed=false){
  const f=along(court(...a),court(...b)),length=dist(a,b)
  const count=Math.ceil(length/2.39),step=length/count
  const rnd=random(Math.round(31*length+43*a[0]))
  for(let i=0;i<=count;i++){
    const x=i*step
    body.wood.box(old,f,x,high*.5,0,.138,high+.164,.14)
    if(i===count)continue
    for(const y of [.27,.88])body.wood.box(oak,f,x+step/2,y*high,.053,step,.104,.096)
    if(closed){
      const size=step/10
      body.wood.box(0x483828,f,x+step/2,high/2,0,step,high-.09,.033)
      for(let j=0;j<10;j++){
        const h=high-.053+rnd()*.086,u=x+size*(j+.5)
        trim.wood.box(rnd()<.42?red:oak,f,u,h/2,.006,size-.008,h,.071)
      }
      beam(trim.wood,old,f.pos(x,.852*high,-.092),f.pos(x+step,.133*high,-.092),.093,.131)
    }else{
      for(let j=0;j<10;j++){
        const u=x+step*(.05+j*.1),h=high-.046+rnd()*.089
        trim.wood.box(rnd()<.2?pine:oak,f,u,h/2,.116,.095,h,.051)
      }
    }
  }
  occupy(f,length*.5,0,length,.259)
}

// Work the two sides of the lane independently. The barracks and the
// passage through the old materials yard stay accessible from both ends.
function allotments(work:YardWork){
  const {trim}=work
  const rnd=random(170571)
  for(const [x,n,w,d,kind] of [
    [-26.92,-69.47,6.016,6.843,0],[-26.92,-60.72,6.016,5.86,5],
    [-26.92,-54.46,6.016,5.73,1],[-26.33,-49.49,5.637,2.38,6],
    [-15.04,-72.19,4.976,5.66,1],[-15.04,-63.54,4.976,3.376,5],
    [-15.58,-56.76,5.476,5.46,0],[-15.58,-50.73,5.476,4.719,6],
    [-15.35,66.76,5.526,6.852,1],[-15.35,58.33,5.526,5.19,5],
    [-15.35,50.75,5.526,7.817,0],[-15.35,41.41,5.526,4.93,6],
    [-25.33,42.57,5.336,6.536,0],[-25.33,50.231,5.336,3.986,1]
  ])plot(trim,shifted(axis,x,n),w,d,kind,Math.floor(15392*rnd()))
  for(const [x,n,v] of [[-27.06,-76.64,-68.278],[-27.06,-66.8,-49.73],
    [-20.467,-77.12,-61.34],[-20.467,-59.86,-50.372],
    [-9.946,-78.028,-68.97],[-9.946,-67.16,-57.2],[-9.946,-55.852,-49.89],
    [-15.84,-77.937,-68.97],[-15.84,-67.19,-57.64],[-15.84,-56.12,-50.76],
    [-15.644,35.88,51.25],[-15.644,52.87,67.859],[-9.71,42.39,58.85],
    [-25.839,35.48,50.371],[-19.964,35.48,50.371]]){
    fence(work,[x,n],[x,v],.955+rnd()*.159)
    // Keep the greenery irregular, with some pale sunlit growing tips.
    const side=x<-22||x>-18&&x<-14?1:-1
    for(let i=n+.252;i<v;i+=.563+rnd()*.431){
      if(rnd()<.287)continue
      const u=x+side*(.142+.092*rnd())
      leafy(trim,axis,u,i,.041,.684+rnd()*.426,.555+rnd()*.564,0xb6c383)
    }
  }
  finishDomestic(trim)
}

function linen(w:Work,x:number,n:number,len:number,high:number){
  const ht=(t:number)=>high-.907*t*(1-t)-.087*t
  const put=dress(axis),count=Math.round(len/1.3)
  for(const d of [0,1]){
    w.wood.post(oak,court(x+d*len,n),0,ht(d)+.081,.083,.061,6)
    occupy(axis,x+d*len,n,.162,.162)
  }
  for(let i=0;i<count;i++){
    const a=i/count,b=(i+1)/count
    rod(w.wood,pine,p(x+a*len,ht(a),n),p(x+b*len,ht(b),n),.014,5)
    const sheet=i%3!==1
    const width=len/count*(sheet?.913:.689)
    const tone=[0xfff9ea,0xacc5ca,0xf3edda,0xe6e1d3,0xe1d0bb][i%5]
    const u=x+(a+b)*len/2,y=(ht(a)+ht(b))/2
    put(sheet?'sheet':'towel',u,y,n,0,[width/(sheet?1.172:.769),sheet?1.278:1.04,1.176],
      0,Math.atan((ht(b)-ht(a))*count/len),tone)
    for(const s of sides)w.wood.box(pine,axis,u+s*width*.441,ht((u-x+s*width*.441)/len)-.011,n,.048,.128,.071)
  }
}

function yard(work:YardWork){
  const {body,trim}=work
  const front:Exterior={family:'render',colour:0xb26b40,bays:7,rows:[[1.293,2.663]],
    door:[1,5],shutter:[0,6],wood:0x435047,cap:0xd9c298,sash:0xd5c694}
  buildWing(work,stores,{front,back:front,end:{...front,bays:2,door:[],shutter:[]},
    entry:{spring:2.931,rise:.87,colour:0x36443d},
    roof:{high:4.162,rise:2.69,tile:0xa25436,stacks:[.161],dormers:[3.29,12.35]}},6353)
  for(const s of sides){
    const x=-19.11+s*7.82
    fence(work,[x,-37.586],[x,s>0?-23.91:-26.12],1.913,true)
  }
  fence(work,[-11.29,-23.91],[-20.71,-23.91],1.913,true)
  const rnd=random(22531)
  // Seasoning timber and laths are raised clear of the damp ground.
  for(const [x,n,len,h] of [[-25.93,-33.5,6.694,9],[-24.376,-32.569,4.637,4],[-12.331,-28.33,7.732,6]]){
    for(const s of sides)body.wood.box(old,axis,x,.127,n+s*len*.348,1.426,.251,.227)
    for(let i=0;i<h;i++){
      const y=.279+i*.187
      for(const s of sides)trim.wood.box(oak,axis,x,y,n+s*len*.327,1.356,.054,.107)
      for(let j=-1;j<=1;j++){
        trim.wood.box(rnd()<.463?pine:0x8c653f,axis,x+j*.421,y+.095,n+.238*rnd(),.404,.13,len-.504*rnd())
      }
    }
    occupy(axis,x,n,1.354,len)
  }
  const put=stand(axis)
  put('cask',-15.58,-25.23,-.32)
  put('cask',-16.58,-25.1,.69,.97)
  put('tub',-15.22,-26.34)
  put('cask',-24.593,-28.87)
  onDuty(court(-23.248,-31.85),court(-24.13,-31.93),3,'stoop')
  onDuty(court(-22.73,-30.68),court(-23.26,-31.82),13,'talk')
  onDuty(court(-14.67,-26.85),court(-15.27,-26.41),11)
}

export function quarter(parent:Group){
  project(parent,'Den gamle Materialgård',court(-19.1,-40.64),yard,315)
  project(parent,'Soldaterhaver',court(-18,-5),work=>{
    allotments(work)
    linen(work.trim,-31.76,-78.71,7.62,3.561)
    linen(work.trim,-15.28,-56.07,9.948,3.482)
    linen(work.trim,-31.17,34.209,8.016,3.494)
  },176)
  onDuty(court(-24.76,-76.89),court(-24.28,-75.9),8,'stoop')
  onDuty(court(-16.52,-64.75),court(-15.33,-64.14),5,'watch')
  onDuty(court(-7.59,64.68),court(-10.85,64.81),8)
  const lane=(...points:P[])=>points.map(a=>court(...a))
  promenade(lane([-8.1,-78],[-7.23,-53],[-7.49,-21],[-10.86,-15],[-21.74,-14.53],[-28.84,-20.47],
    [-29.78,-35.52],[-29.48,-55],[-29.32,-72.46],[-28.31,-76.99],[-26.82,-81.15],
    [-22.87,-84.23],[-14.91,-85.29],[-9.94,-83.53]),137,[
    {at:3,clothes:[12,12]},{at:31,clothes:[7]},{at:60,clothes:[3]},{at:82,clothes:[13]},
    {at:111,clothes:[8,5]},{at:135,clothes:[12]}])
}
