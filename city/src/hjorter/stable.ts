import {along,random,type Batch,type Frame,type V} from '../geometry'
import {straw} from '../gutter'
import {sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {stand} from '../placement'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {partitions,stableDepth as d,stableWidth as w,stall as f} from './plan'

const {PI,sin,cos}=Math
const oak=0x775134,tar=0x513a2b,pine=0xa7784e,wash=0xdac8a5,iron=0x403931
const hemp=0xb08a58,tile=0x8d4a31,leather=0x593322,brass=0xb38443
const p=f.pos,centre=(partitions[1]+partitions[2])/2

function shell({body,trim}:YardWork){
  const wood=body.wood,wall=body.get('whitewash')
  body.get('graniteSetts').quad(0x95836b,p(0,.012,.09),p(0,.012,-d),p(w,.012,-d),p(w,.012,.09),2.019,w*.468)
  wall.box(wash,f,w/2,2.073,-d+.105,w,4.163,.21)
  wood.box(tar,f,w/2,2.904,-d*.5,w,.11,d)
  const roof=body.roof
  for(const s of sides){
    const x=s>0?w-.102:.102
    wall.box(wash,f,x,2.061,-d*.5,.204,4.178,d)
    body.stone.box(0x8d8072,f,x,.135,-d*.5,.233,.267,d)
    const u=s>0?w:0
    wall.tri(wash,p(u,4.084,.014),p(u,5.998,-d*.5),p(u,4.084,-d-.014))
    for(const n of [-.046,-d*.5,-d+.128]){
      wood.box(tar,f,x,n===-d*.5?2.959:2.08,n,.241,n===-d*.5?5.951:4.161,.145)
    }
    const l=s<0?-.218:centre+1.123,r=s<0?centre-1.123:w+.218
    roof.quad(tile,p(l,4.078,.298),p(l,6.037,-d*.5),p(r,6.037,-d*.5),p(r,4.078,.298),1.473,(r-l)*.48)
    wood.box(tar,f,(l+r)/2,4.059,.197,r-l,.112,.233)
  }
  roof.quad(tile,p(-.218,4.078,-d-.298),p(-.218,6.037,-d*.5),p(w+.218,6.037,-d*.5),
    p(w+.218,4.078,-d-.298),1.473,w*.48)
  rod(wood,tile,p(-.21,6.037,-d*.5),p(w+.21,6.037,-d*.5),.087,8)
  for(const [i,x] of partitions.entries()){
    body.stone.box(0x94836c,f,x,.121,-.023,.222,.242,.239)
    beam(wood,oak,p(x,.217,-.019),p(x,4.12,-.019),.181,.178,.017,f)
    beam(wood,tar,p(x,.009,-d+.209),p(x,3.015,-d+.209),.136,.135,.009,f)
    wood.box(oak,f,x,2.764,-d*.5,.167,.177,d-.062)
    for(const s of sides){
      if(i+s<0||i+s>3)continue
      beam(wood,oak,p(x,2.079,-.027),p(x+.752*s,2.785,-.027),.111,.131)
      for(const [a,b] of [[.095,2.188],[.654,2.689]]){
        rod(trim.wood,0x563822,p(x+s*a,b,.019),p(x+s*a,b,.081),.017,6)
      }
    }
    beam(wood,tar,p(x,2.078,-.041),p(x,2.749,-.763),.088,.123)
    if(i>0&&i<3){
      const high=1.167
      wood.box(tar,f,x,.584,-d*.5,.072,1.091,d-.19)
      for(let j=0;j<6;j++){
        trim.wood.box(j%2?0x93633d:0x895b3e,f,x,.137+.171*j,-2.085,.087,.164,3.986)
      }
      beam(wood,oak,p(x,high,.014),p(x,high,-4.132),.137,.14)
      for(const n of [-1.794,-3.547])wood.box(tar,f,x,.588,n,.117,1.13,.098)
      for(let j=0;j<14;j++){
        const n=-1.751-j*.133
        rod(trim.iron,iron,p(x,1.204,n),p(x,1.686,n),.013,5)
      }
      wood.box(oak,f,x,1.705,-2.658,.098,.101,1.873)
      ring(trim.iron,iron,f,x,1.155,.145,.081,.013)
      rod(trim.iron,iron,p(x,1.223,.047),p(x,1.223,.179),.023)
    }
    trim.iron.box(iron,f,x,.349,-.018,.194,.084,.195)
  }
  for(const n of [-.131,-.844,-1.543,-2.268,-3.022,-3.702]){
    wood.box(oak,f,w/2,2.785,n,w,.135,.148)
  }
  wood.box(tar,f,w/2,2.813,.018,w,.19,.218)
  wood.box(oak,f,w/2,3.021,.001,w,.147,.179)
  for(let i=0;i<3;i++){
    const u=(partitions[i]+partitions[i+1])*.5
    rod(trim.iron,iron,p(u,2.83,-2.616),p(u,2.603,-2.616),.011)
    dress(f)('lantern',u,2.183,-2.616,.281,.824)
  }
}

// A loose mound behind each tilted crib. Short stalks emerge from
// the slats and catch the light even in the shade of the feed loft.
function hay(bits:Batch,x:number,y:number,n:number,width:number,seed:number){
  const roll=random(seed),size=19,tones=[0xa37e3c,0x87602d,0xc3a162,0x725229,0x998245,0xc0ad68]
  const ring=(w:number,h:number,r:number)=>Array.from({length:size},(_,i)=>{
    const a=2*PI*i/size
    return p(x+cos(a)*w*width,y+h+roll()*.086,n+r*sin(a))
  })
  const low=ring(.39,0,.137),mid=ring(.497,.301,.172),top=ring(.434,.634,.161)
  const tint=()=>tones[Math.floor(roll()*tones.length)]
  for(let i=0;i<size;i++){
    const j=(i+1)%size
    bits.quad(tint(),low[i],mid[i],mid[j],low[j])
    bits.quad(tint(),mid[i],top[i],top[j],mid[j])
    bits.tri(tint(),top[i],top[j],p(x,y+.711,n))
  }
  for(let i=0;i<138;i++){
    const u=x+width*(roll()-.5),h=y+.136+roll()*.488,v=n+.142+roll()*.037
    const l=roll()*.311-.13
    bits.tri(tint(),p(u,h,v),p(u+.012,h-.013,v),p(u+l,h+.176+roll()*.133,v+roll()*.129))
  }
}

function crib({body,trim}:YardWork,x:number,width:number){
  const b=body.wood,t=trim.wood
  const trough=-3.817
  b.box(tar,f,x,.629,trough,width,.118,.538)
  for(const s of sides){
    b.box(oak,f,x,.787,trough+s*.246,width,.281,.053)
    b.box(oak,f,x+s*(width*.5-.035),.782,trough,.066,.288,.497)
    b.box(oak,f,x+s*(width*.5-.14),.306,trough+.129,.083,.614,.097)
  }
  for(const [h,n] of [[1.077,-3.836],[1.806,-3.549]])b.box(oak,f,x,h,n,width,.087,.104)
  const slats=Math.round(width/.135)
  for(let i=0;i<=slats;i++){
    const u=x+width*(i/slats-.5)*.961
    beam(t,i%3?pine:oak,p(u,1.066,-3.847),p(u,1.817,-3.55),.037,.066,0)
  }
  hay(trim.get('chips'),x,1.107,-3.821,width*.93,Math.floor(x*318))
}

function loft({body,trim}:YardWork){
  const wood=body.wood,lime=body.get('whitewash'),x=centre,half=1.123
  const door=.671,sill=3.116,top=4.687
  wall(lime,wash,f,0,x-half,3.048,4.328,-.036)
  wall(lime,wash,f,x+half,w,3.048,4.328,-.036)
  wall(lime,wash,f,x-half,x-door,3.075,4.918,.067)
  wall(lime,wash,f,x+door,x+half,3.075,4.918,.067)
  wall(lime,wash,f,x-door,x+door,top,4.918,.067)
  lime.tri(wash,p(x-half,4.918,.067),p(x,6.081,.067),p(x+half,4.918,.067))
  wood.box(tar,f,x,3.831,-1.53,2.232,1.827,.112)
  wood.box(oak,f,x,sill-.067,.056,2*half,.135,.268)
  wood.box(oak,f,x,top+.011,.047,1.588,.158,.268)
  for(const s of sides){
    const u=x+half*s
    lime.quad(wash,p(u,3.985,.067),p(u,4.917,.067),p(u,4.917,-.811),p(u,3.985,-.811))
    body.roof.quad(tile,p(x,6.092,.295),p(x,6.092,-2.203),p(u,4.97,-.819),p(u,4.97,.295),1.214,.774)
    body.roof.tri(tile,p(u,4.952,-.769),p(u,6.035,-d*.5),p(x,6.092,-2.203),[0,0],[.688,1],[1,1])
    beam(wood,tar,p(x,6.068,.183),p(u+s*.089,4.827,.183),.142,.125)
    wood.box(oak,f,x+s*(door+.066),3.892,.055,.12,1.624,.202)
    const flap=x+s*(door+.438)
    for(let i=-2;i<=2;i++)trim.wood.box(i%2?0x614735:tar,f,flap+i*.126,3.899,.205,.122,1.49,.061)
    for(const v of [3.286,4.486])trim.iron.box(iron,f,flap,v,.243,.759,.044,.023)
    const vent=x+2.227*s
    wood.box(0x30271e,f,vent,3.539,-.003,.843,.699,.073)
    for(let i=-2;i<=2;i++)wood.box(oak,f,vent,3.514+.119*i,.066,.853,.069,.105)
    for(const q of sides)wood.box(tar,f,vent+.446*q,3.54,.038,.071,.731,.148)
  }
  // Loft pulley and a pair of lines belayed clear of the horse's head.
  beam(wood,tar,p(x,5.271,-1.047),p(x,5.271,1.233),.182,.204)
  beam(wood,oak,p(x,4.852,.08),p(x,5.244,.961),.095,.098)
  const pulley=along(f.point(x,1.112),f.point(x,.612))
  ring(trim.iron,iron,pulley,0,5.086,0,.114,.021)
  rod(trim.iron,iron,p(x-.073,5.081,1.112),p(x+.073,5.081,1.112),.031)
  for(const n of [.996,1.222])rod(trim.wood,hemp,p(x,5.094,n),p(x-.474,3.581,.312),.014)
  rod(trim.wood,hemp,p(x-.474,3.581,.312),p(x-.563,3.38,.079),.016)
  wood.box(tar,f,x-.574,3.37,.06,.053,.281,.076)
  hay(trim.get('chips'),x+.227,sill,-.351,.763,271)
  dress(f)('sack',x-.341,sill,-.239,.472)
}

function rug({trim}:YardWork){
  const cloth=new Textiles(),x=partitions[1]
  function covered(u:number,v:number):V{
    const a=(v-.5)*PI
    const fold=.013*sin(23*u+v*.853)
    return p(x+(.112+fold)*Math.tanh(4*a),1.252-.467*Math.pow(Math.abs(2*v-1),1.27)+.013*sin(9*u),
      -.316-.941*u+.031*sin(8*v))
  }
  const ends=[0,.062,.105,.129,.474,.526,.871,.895,.938,1]
  for(let j=1;j<ends.length;j++){
    const a=ends[j-1],b=ends[j]
    const tone=j===2||j===8?0xcdbca3:j===3||j===7?0x85352a:0x475358
    cloth.patch(tone,13,Math.max(1,Math.ceil((b-a)*23)),[1,b-a],(u,v)=>covered(u,a+v*(b-a)))
  }
  cloth.finish(trim.group)
}

// A padded collar, two hames and the loose reins hang from a wooden peg.
function harness({trim}:YardWork,g:Frame,x:number,h:number,scale:number){
  const a=(u:number,y:number,n:number)=>g.pos(x+u*scale,h+y*scale,n*scale)
  rod(trim.wood,pine,a(0,.357,-.03),a(0,.379,.223),.034)
  const oval=(t:number,d:number,n:number)=>a(sin(t)*(.246-.068*cos(t)+d),cos(t)*(.394+d),n)
  for(let i=0;i<18;i++){
    const t=i*PI/9,v=(i+1)*PI/9
    rod(trim.wood,leather,oval(t,0,.102),oval(v,0,.102),.076*scale,7)
    rod(trim.iron,brass,oval(t,-.017,.167),oval(v,-.017,.167),.014*scale,5)
  }
  for(const s of sides){
    rod(trim.wood,tar,a(.211*s,-.282,.137),a(.298*s,-.062,.172),.022)
    rod(trim.wood,tar,a(.298*s,-.062,.172),a(.139*s,.441,.149),.022)
    ring(trim.iron,brass,g,x+s*.287*scale,h-.086*scale,.188*scale,.042*scale,.007,0,9)
    const strap=(i:number,d:number)=>{
      const t=PI*i/12
      return a(s*(.29-.066*sin(t)+.072*cos(t)+d),.123-.914*sin(t),.163+.042*cos(t))
    }
    for(let j=0;j<12;j++)trim.wood.quad(leather,strap(j,0),strap(j+1,0),strap(j+1,.032),strap(j,.032))
  }
}

export function stable(work:YardWork){
  shell(work)
  loft(work)
  crib(work,1.193,1.781)
  crib(work,3.792,2.427)
  rug(work)
  const {body,trim}=work,put=dress(f),set=stand(f)
  const back=along(f.point(0,-4.084),f.point(w,-4.084))
  harness(work,back,6.031,1.899,1.073)
  harness(work,back,6.976,1.873,.844)
  const wall=along(f.point(.214,0),f.point(.214,-d))
  harness(work,wall,.907,1.666,.961)
  const rackY=.829
  body.wood.box(tar,f,6.516,rackY-.041,-3.702,1.877,.082,.702)
  for(const s of sides)body.wood.box(oak,f,6.516+s*.793,.397,-3.567,.106,.791,.133)
  put('hawser',6.078,rackY,-3.669,-.078,.548)
  put('pail',6.756,rackY,-3.759,.818,.864)
  put('bundle',7.165,rackY,-3.681,.277,.779)
  put('sack',6.21,.014,-3.621,.341)
  put('case',6.941,.014,-3.646,.117)
  set('waterPail',5.816,-.646,-.281)
  set('stool',7.098,-2.139,.173)
  set('broom',7.441,-1.034,1.427)
  set('tub',.647,-2.737,.292)
  set('sack',1.731,-3.073,.219)
  set('sack',1.286,-3.154,-.245,.874)
  // Two ash tines and a long shaft, leaned against the kickboard.
  const a=p(7.347,.394,-1.653)
  rod(trim.wood,pine,a,p(7.491,1.929,-1.816),.023,8)
  for(const s of sides){
    const b=p(7.304,.302,-1.653+s*.127)
    rod(trim.iron,iron,a,b,.018)
    rod(trim.iron,iron,b,p(7.232,.013,-1.653+s*.128),.012)
  }
  const roll=random(269271),bits=trim.get('chips')
  for(let i=0;i<36;i++){
    const x=i<25?2.559+roll()*2.514:.411+roll()*1.402
    straw(bits,f,x,.341-roll()*3.811,.477,roll)
  }
}
