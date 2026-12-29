import type {Frame} from '../geometry'
import type {Work} from '../mason'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import {counter,floor,shelves} from './plan'
import {cream,Wares,facing,ochre,slab,slate,tub,umber} from './soap'

const {sin,cos,PI}=Math
const brass=0xe6b35a,bronze=0xb17b3a,gold=0xf5cc75,iron=0x433832
const maple=0xaf7342,oak=0x825131,walnut=0x5c3422,flax=0xf0dcad

// The two dishes hang on three wires apiece. The slight list of the
// beam moves the suspension points without tipping either dish.
function balance({wood,iron:metal}:Work,g:Frame,y:number,wares:Wares){
  const p=g.pos
  turnings(wood,walnut,g,0,0,[[y,.111],[y+.008,.118],[y+.024,.115],
    [y+.031,.103],[y+.033,.077],[y+.047,.064],[y+.047,0]],20)
  turnings(metal,bronze,g,0,0,[[y+.01,.119],[y+.017,.118]],20)
  turnings(metal,brass,g,0,0,[[y+.045,.054],[y+.053,.056],[y+.059,.043],
    [y+.073,.032],[y+.088,.03],[y+.099,.021]],16)
  turnings(metal,iron,g,0,0,[[y+.099,.021],[y+.133,.017],[y+.304,.012],
    [y+.33,.022],[y+.355,.018],[y+.374,.013]],12)
  for(const [h,r] of [[.101,.022],[.131,.019],[.328,.023],[.373,.017]]){
    turnings(metal,brass,g,0,0,[[y+h-.004,r],[y+h,r+.003],[y+h+.006,r]],12)
  }
  const pivot=y+.447
  for(const s of [-1,1]){
    const z=s*.022
    beam(metal,bronze,p(0,y+.367,0),p(0,y+.401,z),.016,.022,.003)
    beam(metal,brass,p(0,y+.399,z),p(0,pivot+.018,z),.012,.025,.002,g)
    rod(metal,brass,p(0,pivot,z),p(0,pivot,z*1.52),.013,10)
    rod(metal,gold,p(0,pivot,z*1.51),p(0,pivot,z*1.69),.006,8)
    rod(metal,bronze,p(0,pivot+.01,z),p(s*.032,pivot+.038,0),.004,5)
  }
  ring(metal,brass,g,0,pivot+.069,0,.044,.004,0,18)
  rod(metal,brass,p(0,pivot,0),p(.006,pivot+.1,0),.003,5)
  for(const s of [-1,1]){
    const x=s*.251,tip=pivot+s*.009
    beam(metal,brass,p(0,pivot,0),p(s*.084,pivot-.013,0),.018,.021,.004)
    beam(metal,brass,p(s*.083,pivot-.013,0),p(x,tip,0),.014,.011,.002)
    rod(metal,gold,p(0,pivot+.012,0),p(x,tip+.004,0),.003,5)
    ring(metal,bronze,g,x,tip-.009,0,.012,.003,0,10)
    const h=tip-.351,r=.119
    wares.turn(g,x,0,[[h,0,bronze],[h,.053,bronze],[h+.014,.098,bronze],
      [h+.034,r,brass],[h+.038,r+.002,gold],[h+.041,r-.001,gold],
      [h+.019,.096,brass],[h+.006,.051,brass],[h+.006,0,brass]],32)
    for(let i=0;i<3;i++){
      const a=i*PI*2/3+s*.21
      const u=x+r*cos(a),z=r*sin(a)
      rod(metal,bronze,p(x,tip-.018,0),p(u,h+.039,z),.0019,4)
      metal.post(brass,g.point(u,z),h+.033,h+.047,.004,.004,6)
    }
  }
  // Graduated weights resting in a small beech block in front of the foot.
  slab(wood,g,0,y,-.19,.309,.024,.105,maple,0)
  for(const [x,r] of [[-.102,.041],[-.016,.032],[.052,.024],[.111,.018]]){
    const level=y+.024
    wood.post(0x39251b,g.point(x,-.19),level-.002,level+.001,r+.004,r+.004,12)
    wares.turn(g,x,-.19,[[level,r,bronze],[level+r*.16,r,gold],[level+r*.19,r*.92,brass],
      [level+r,r*.91,brass],[level+r*1.17,r*.35,gold],[level+r*1.33,r*.29,bronze],
      [level+r*1.54,r*.425,brass],[level+r*1.77,r*.298,gold],[level+r*1.79,0,gold]],12)
  }
}

// A loaf and its cuts on a scarred board under the front window.
function cutting({wood,iron:metal}:Work,g:Frame,y:number){
  const p=g.pos
  slab(wood,g,0,y,0,.552,.039,.434,0x956039,0,.015)
  const top=y+.039
  for(let i=0;i<17;i++){
    const x=.074+.155*sin(i*2.841),h=top+.0007
    wood.tri(i%3?0x764421:0xb88153,p(x,h,-.188),p(x+.002,h,-.167),p(x+.033*sin(i),h,.07))
  }
  slab(wood,g,-.138,top,.064,.209,.103,.188,flax,-.027)
  slab(wood,g,.029,top,.056,.093,.101,.187,flax,.046)
  slab(wood,g,.171,top,.065,.132,.075,.194,ochre,.021)
  slab(wood,g,.158,top+.075,.068,.142,.054,.127,cream,-.118)
  // Worn blade and a grip pinned through its tang.
  const h=top+.014
  metal.quad(0x777a76,p(-.206,top+.004,-.159),p(-.18,top+.006,-.091),p(.047,h,-.098),p(.038,h,-.162))
  metal.quad(0xc5c4b8,p(-.206,top+.004,-.159),p(-.204,top,-.169),p(.037,h-.005,-.169),p(.038,h,-.162))
  beam(metal,0x514b42,p(-.181,top+.006,-.09),p(.058,h,-.096),.007,.005,.001)
  beam(wood,walnut,p(.032,h,-.126),p(.204,h,-.132),.043,.028,.007)
  for(const x of [.067,.17])metal.post(brass,g.point(x,-.13),h+.012,h+.016,.005)
  for(let i=0;i<7;i++){
    const x=-.212+.404*(i/6),n=-.052+.009*sin(2.5*i)
    wood.tri(i%3?flax:ochre,p(x-.004,top,n),p(x+.013,top+.004,n-.006),p(x+.007,top+.001,n+.007))
  }
}

function stack(b:Work,g:Frame,y:number,rows:number,colour:number){
  for(let j=0;j<rows;j++){
    const height=y+.069*j,t=sin(y*11+j*4.3)
    if(j===0||rows===4&&j===1){
      slab(b.wood,g,.016*t,height,0,.382,.069,.203,colour-0x0c0907,.061*t)
    }else{
      slab(b.wood,g,-.089+.017*t,height,.011*t,.173,.069,.194,colour,.097*t)
      if(j<rows-1||rows%2){
        slab(b.wood,g,.119+.014*t,height,-.026*t,.151,.069,.187,colour-0x090604,-.168*t)
      }
    }
  }
}

function rack(b:Work,wares:Wares){
  const [low,middle,eye,top]=shelves.boards.map(h=>h+floor)
  const mid=(shelves.l+shelves.r-.027)*.5
  const at=(n:number,u=0)=>facing(mid+u,n,sin(n*9.3)*.249)
  // Jeppesen p. 49 quotes an 1819 advertisement for green soap in
  // ottinger and fjerdinger. Reconstruct roughly eighth and quarter casks.
  for(const [i,n] of [-5.392,-4.982,-4.556].entries()){
    tub(b,at(n),low,.184,.416-.012*(i%2),[oak,maple,0x935e38][i])
  }
  stack(b,at(-3.894),low,4,ochre)
  for(const [i,n] of [-3.304,-2.962,-2.613].entries()){
    tub(b,at(n),low,.15,.317+.008*i,[maple,0x966942,oak][i])
  }
  tub(b,at(-1.978),low,.184,.414,oak)
  tub(b,at(-1.538),low,.128,.239,maple,'pail')
  tub(b,at(-1.24),low,.117,.226,0x94603b,'pail')

  wares.crock(b,at(-5.418),middle,.13,.299,umber,ochre,'tied')
  wares.crock(b,at(-5.091,-.037),middle,.112,.362,0xa65828,0x592f19,'jug')
  stack(b,at(-4.544),middle,3,cream)
  tub(b,at(-3.871),middle,.153,.338,maple)
  tub(b,at(-3.502),middle,.151,.323,0x93623a)
  tub(b,at(-3.138,-.017),middle,.121,.219,oak,'pail')
  wares.crock(b,at(-2.413),middle,.123,.331,slate,cream,'jug')
  wares.crock(b,at(-2.096,-.058),middle,.098,.178,umber,ochre)
  for(let i=0;i<3;i++){
    wares.crock(b,at(-1.492+i*.005,-.017),middle+.054*i,.159,.124,cream,slate,'bowl')
  }

  tub(b,at(-5.391),eye,.122,.248,oak,'pail')
  tub(b,at(-5.021,-.024),eye,.139,.262,maple,'pail')
  wares.crock(b,at(-4.626),eye,.137,.291,0xf0d4ac,slate)
  wares.crock(b,at(-4.259,-.021),eye,.119,.356,slate,cream,'jug')
  stack(b,at(-3.743),eye,4,ochre)
  wares.crock(b,at(-3.176),eye,.127,.256,0xae6033,slate,'tied')
  wares.crock(b,at(-2.878,-.061),eye,.096,.213,0xae6033,ochre,'tied')
  tub(b,at(-2.193),eye,.136,.265,0xb87840)
  wares.crock(b,at(-1.737,-.013),eye,.113,.322,0x627d64,cream,'jug')
  wares.crock(b,at(-1.423,-.077),eye,.097,.241,0x9d522c,cream,'jug')
  wares.crock(b,at(-1.173,.006),eye,.077,.148,slate,cream)

  for(const [i,n] of [-5.39,-5.052,-4.718,-2.795,-2.421].entries()){
    tub(b,at(n),top,.141,.294+.016*cos(i*2.37),i%2?maple:0x98603b)
  }
  wares.crock(b,at(-4.113),top,.146,.315,umber,cream,'tied')
  wares.crock(b,at(-3.721),top,.141,.327,0x617960,cream,'tied')
  wares.crock(b,at(-3.361),top,.112,.266,cream,slate)
  stack(b,at(-1.893),top,3,ochre)
  wares.crock(b,at(-1.299),top,.145,.29,umber,cream)
}

export function soapGoods(b:Work){
  const wares=new Wares()
  rack(b,wares)
  tub(b,facing(4.063,-6.166,-.163),floor,.307,.545,0x986339)
  tub(b,facing(4.734,-6.23,.311),floor,.251,.437,oak)
  // Keep the entire stretch in front of the seller free for her transfer.
  const y=counter.top
  cutting(b,facing(3.616,-1.34,.067),y)
  balance(b,facing(3.638,-3.563,-.064),y,wares)
  wares.crock(b,facing(3.707,-4.099),y,.101,.195,0xebd2a3,slate)
  tub(b,facing(3.574,-4.483,-.194),y,.218,.268,maple,'open')
  wares.crock(b,facing(3.689,-4.859),y,.123,.285,umber,ochre,'tied')
  wares.finish(b)
}
