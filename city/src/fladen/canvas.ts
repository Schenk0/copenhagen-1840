import {barrow} from '../carts'
import {marketCart} from '../farm'
import {type Frame,type V} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {benchTools,block,boards,brass,hands,hemp,iron,light,line,oak,pine,red,tar,truss,yaw} from './kit'
import {channel,dryer} from './site'

const {PI,sin,cos}=Math
const peak=(i:number)=>[7.448,9.832,6.859][i]

// The boltrope takes the load, so the loose stitched cloth bellies
// between a catenary head and two restrained corners at the foot.
function airing(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos,cloth=new MarketCloth()
  for(let j=0;j<3;j++){
    const u=j*13-13,top=peak(j)
    b.post(oak,f.point(u,0),0,top+.496,.211,.119,11)
    b.post(tar,f.point(u,0),-.028,.691,.247,.232,11)
    b.post(red,f.point(u,0),top-.141,top+.221,.149,.143,9)
    b.post(brass,f.point(u,0),top+.456,top+.592,.187,.134,8)
    groundContact(f.point(u,0),yaw(f),.974,.874)
    for(const s of sides){
      const x=u+(1-j)*-1.621
      const n=(j===1?4.11:2.924)*s
      line(b,tar,p(u,top+.056,0),p(x,.356,n),.037,.077)
      b.box(tar,f,x,.264,n,.181,.531,.183)
      w.trim.iron.box(iron,f,x,.339,n,.195,.081,.192)
      // The stay enters head height only near the peg.
      const d=Math.hypot(n,x-u)*.341
      const g=at(f,x,n,Math.atan2(n,u-x))
      block(g,d*.463,0,d,.253,.251)
    }
  }
  for(const [j,l]of [-13,0].entries()){
    const width=12.094,h=peak(j),k=peak(j+1)
    function point(u:number,v:number,offset=0):V{
      const sag=sin(PI*u),slack=sin(PI*v)
      const x=l+.419+u*width+.144*v*sin(u*13)
      const top=h+(k-h)*u-.643*sag
      const bottom=j?2.871+.634*(1-u)-.294*sag:2.682+.385*u-.334*sag
      const y=top*(1-v)+bottom*v
      const billow=sag*(.784*slack+.531*v)+.166*slack
      const fold=.061*sin(48*u+1.414*sin(9*v))+.018*sin(u*138+4*v)
      return p(x,y,billow+fold*(.104+v*sag)+offset)
    }
    const tone=j?0xd9bf92:0xe9dab7
    cloth.patch(61,22,width,{field:tone,trim:0x9e7756,braid:0},(u,v)=>({
      p:point(u,v),grain:[u*width,v*6],slack:.081+.566*v*sin(u*PI),hem:Math.min(v,1-v)*6
    }))
    for(let i=0;i<24;i++){
      const a=i/24,d=(i+1)/24
      for(const v of [0,1])rod(b,hemp,point(a,v),point(d,v),.048,5)
      const eye=point(a,.674)
      if(i%2===0&&i!==0){
        rod(w.trim.wood,tar,eye,[eye[0]-.031,eye[1]-.413,eye[2]-.067],.014,4)
        rod(w.trim.wood,tar,eye,[eye[0]+.021,eye[1]-.356,eye[2]+.057],.014,4)
      }
    }
    for(let i=1;i<20;i++)for(let v=0;v<8;v++){
      const x=i/20,e=.001
      w.trim.wood.quad(0xad8a62,point(x,v/8,.013),point(x+e,v/8,.013),
        point(x+e,(v+1)/8,.013),point(x,(v+1)/8,.013))
    }
    for(const u of [0,1]){
      const x=l+13*u
      rod(b,tar,p(x,u?k:h,0),point(u,0),.044)
      rod(b,hemp,point(u,1),p(x,1.278,0),.033)
      ring(w.trim.iron,iron,f,x,1.242,0,.197,.036,PI*.5)
    }
  }
  cloth.mesh(w.body.group)
}

// Work a long spar over rollers outside the joinery across the channel.
function spar(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos
  for(const x of [-10.2,-4.531,4.531,10.2]){
    truss(w,f,x,1.52,.724)
    rod(w.trim.wood,tar,p(x,.764,-.638),p(x,.764,.631),.093,8)
  }
  const r=(x:number)=>.264-.093*(x+13)/26
  for(let j=0;j<24;j++){
    const a=PI*j/12,d=a+PI/12
    const end=(t:number,x:number)=>p(x,1.088+r(x)*sin(t),r(x)*cos(t))
    b.quad(j<8?light:j<16?pine:oak,end(a,-13),end(d,-13),end(d,13),end(a,13),.081,17)
    for(const s of sides)b.tri(0xc19661,end(a,13*s),end(d,13*s),p(13*s,1.088,0))
  }
  for(const u of [-12.781,-9.41,8.17,12.824]){
    const g=at(f,u,0,PI*.5)
    ring(w.trim.iron,iron,g,0,1.088,0,r(u)+.016,.031,0,14)
  }
  block(f,0,0,26,1.211)
}

function needles(w:YardWork,f:Frame){
  const {set,man,put}=hands(f)
  for(const x of [-2.114,0,2.114])truss(w,f,x,1.517,.752)
  w.body.wood.box(pine,f,0,.776,0,5.274,.077,1.226)
  block(f,0,0,5.317,1.361)
  const cloth=new MarketCloth()
  cloth.patch(23,15,3.911,{field:0xe3cd9d,trim:0xbdb089,braid:1},(u,v)=>{
    const over=Math.max(0,v-.64)
    const n=-.608+Math.min(.64,v)*1.937+over*.221
    const y=.854+sin(u*33)*.029-over*1.94
    return {p:f.pos((u-.5)*3.911,y,n),grain:[u*3.911,v*1.94],slack:.79*over,hem:1.946*(1-v)}
  })
  cloth.mesh(w.trim.group)
  put('hawser',-1.966,.827,-.024,.421,.693)
  set('hamper',-3.226,.016)
  set('case',3.261,-.119)
  put('bundle',3.199,.356,-.087,.312)
  man(.616,-.95,.461,-.151)
  man(-1.417,.93,-1.391,.12,4,'watch')
}

export function sails(w:YardWork){
  const f=channel,{man,set,put,carry}=hands(f),g=(x:number,n:number,a=0)=>at(f,x,n,a)
  airing(w,dryer)
  needles(w,g(-28.116,6.361,.138))
  needles(w,g(-14.154,-16.619,.133))
  man(-24.173,-4.241,-22.126,-6.733,3,'watch')
  man(-10.733,-4.649,-8.591,-8.93)
  man(-11.821,-4.078,-10.714,-4.611,5,'talk')
  set('hawser',-10.822,-6.69,.314,1.231)
  set('ladder',-21.951,-6.444,.318)
  set('hawser',-20.561,-5.512,.417)
  set('cask',-33.44,-4.301)
  set('case',-34.584,-4.404)
  put('bundle',-34.584,.351,-4.4,.431)
  barrow(f.point(-36.412,9.745),yaw(f)-.386,'cloth')
  marketCart(f.point(-33.792,-16.829),yaw(f)+.089,2,'wicker')
  man(-34.815,-15.359,-32.432,-17.213)
  boards(w,g(-18.51,15.863,.091),16.503,2.176,4)
  set('cask',-11.811,13.61)
  set('cask',-12.65,13.493)
  set('tub',-10.166,12.974)
  set('waterPail',-11.657,12.825)
  set('ladder',-37.151,-13.251)
  carry([[-34.427,1.446],[-19.42,2.784],[-10.731,2.544],[-5.293,-2.681],[-6.415,-12.493],
    [-13.154,-13.53],[-29.561,-12.061],[-38.739,-9.747],[-40.182,-2.495]],
    [3,4,3,7,5,3],.981,[2])
  carry([[-44.186,22.731],[-26.843,20.425],[-11.514,19.718],[-7.841,12.097],
    [-17.618,9.987],[-27.822,10.633],[-37.926,14.492]], [3,5,7,4],1.037,[0])

  spar(w,g(34.643,-9.176,.062))
  boards(w,g(31.537,10.732,-.041),15.946,2.151,6)
  boards(w,g(33.27,14.078,-.041),17.22,2.461,8)
  benchTools(w,g(40.349,-20.264),1)
  set('deals',35.328,-24.841)
  set('lumber',32.373,-22.311)
  set('cask',33.935,-16.551)
  set('cask',34.851,-16.49)
  man(29.776,-8.038,30.793,-8.852)
  man(32.891,-10.191,32.086,-9.046,4,'watch')
  man(43.316,-8.572,43.53,-9.912,5,'talk')
  barrow(f.point(29.757,-4.931),yaw(f)-.036,'cargo')
  marketCart(f.point(38.477,4.639),yaw(f)+.132,0,'tubs')
  man(39.826,6.047,39.441,4.805,4,'watch')
  carry([[26.414,-1.982],[34.762,-.133],[45.597,-1.764],[51.921,-8.331],[50.226,-16.133],
    [39.426,-14.32],[27.929,-14.873],[23.386,-12.737],[48.291,-12.509],[48.852,-5.553]], [3,4,3,5],1.181,[0,3])
}
