import {along,type Frame} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {band,barrel,black,bright,bronze,graduate,lens,sight,silver,spyglass,tau} from './optics'
import {axis,bench,floor,point,pos} from './plan'
import {cherry,ebony,lining,mahogany,shelf,sill} from './room'
import {brass} from './street'

// A sextant standing on its limb. Silver scale, moving index and
// magnifier in front, handle at the back, shades between the mirrors.
function sextant(work:Work,f:Frame,y:number,k:number){
  const {wood,iron}=work
  const p=(u:number,h:number,n:number)=>f.pos(u*k,y+(1.116+h)*k,n*k)
  const arc=(a:number,r:number,n:number)=>p(Math.sin(a)*r,-Math.cos(a)*r,n)
  wood.box(mahogany,f,0,y+.045*k,0,1.145*k,.09*k,.491*k)
  wood.box(lining,f,0,y+.096*k,0,1.086*k,.014*k,.456*k)
  for(const s of sides){
    rod(wood,ebony,p(s*.395,-1.03,-.163),p(0,-.139,-.086),.036*k)
    rod(iron,brass,p(0,0,0),arc(s*.521,.946,0),.044*k,5)
    rod(iron,bronze,p(s*.223,-1.02,-.074),p(s*.223,-.934,.054),.019*k)
  }
  rod(wood,ebony,p(0,-.175,-.124),p(0,-.754,-.124),.061*k,8)
  rod(iron,brass,p(-.336,-.59,.002),p(.336,-.59,.002),.035*k,5)
  rod(iron,brass,p(0,-.59,0),p(0,-.954,0),.029*k,5)
  band(iron,brass,arc,-.669,.669,.912,1.018,.037,.074,24)
  band(iron,silver,arc,-.651,.651,.944,.995,.04,0,24)
  graduate(iron,arc,-.65,.65,.95,.991,.044,80)
  for(const a of [-.669,.669])iron.quad(bronze,arc(a,.912,.037),arc(a,1.018,.037),arc(a,1.018,-.037),arc(a,.912,-.037))

  const index=-.223
  rod(iron,bright,p(0,.086,.051),arc(index,1.034,.051),.041*k,5)
  rod(iron,bronze,p(0,-.093,.097),arc(index,.886,.097),.009*k)
  band(iron,bright,arc,index-.104,index+.103,.907,1.035,.09,.04,5)
  band(iron,silver,arc,index-.082,index+.08,.948,.991,.094,0,5)
  graduate(iron,arc,index-.079,index+.08,.955,.988,.099,12)
  const pivot=sight(p(0,0,.041),p(0,0,.19))
  barrel(iron,pivot,[[0,.106*k,0],[.052*k,.109*k,bronze],[.057*k,.098*k,bright],[.057*k,0,brass]])
  const glass=sight(p(-.351,-.826,.058),p(-.351,-.826,.226))
  rod(iron,bronze,p(-.127,-.51,.086),p(-.351,-.826,.128),.014*k)
  barrel(iron,glass,[[0,.076*k,0],[.094*k,.076*k,brass],[.101*k,.059*k,bright]])
  lens(iron,glass,.101*k,.059*k)
  spyglass(work,p(-.391,-.218,.169),p(-.033,-.218,.169),.062*k)
  rod(iron,bronze,p(-.145,-.232,.013),p(-.145,-.218,.159),.023*k)
  for(const [x,h,c] of [[.009,.013,0x679aa7],[.306,-.286,0x8db0af]]){
    iron.box(brass,f,x*k,y+(1.116+h)*k,.129*k,.134*k,.183*k,.055*k)
    iron.box(c,f,x*k,y+(1.116+h)*k,.161*k,.106*k,.157*k,.013*k)
    rod(iron,bronze,p(x,h,.017),p(x,h,.123),.026*k)
  }
  for(const [i,c] of [0x9c422f,0x306851,0xe29d3c].entries()){
    const x=.185+i*.089,h=-.017-i*.037
    rod(iron,brass,p(.143,-.214,.062),p(x,h,.124),.014*k)
    iron.box(brass,f,x*k,y+(1.116+h)*k,.135*k,.085*k,.136*k,.023*k)
    iron.box(c,f,x*k,y+(1.116+h)*k,.15*k,.069*k,.111*k,.011*k)
  }
}

function dividing(work:Work){
  const {iron,wood}=work,y=floor+bench.top,x=13.346,d=3.827
  const p=(u:number,h:number,n:number)=>pos(x+u,y+h,d+n)
  const wheel=(a:number,r:number,n:number)=>p(r*Math.cos(a),n,r*Math.sin(a))
  wood.box(mahogany,axis,x,y+.027,-d,.81,.054,.89)
  wood.box(cherry,axis,x,y+.064,-d,.764,.022,.863)
  const c=point(x,d)
  iron.post(black,c,y+.075,y+.141,.122,.058,16)
  // Two Danish feet across. Pick out a sample of the divisions so
  // the scale reads at walking distance without 2,160 subpixel cuts.
  band(iron,brass,wheel,0,tau,.227,.314,.181,.039,42)
  band(iron,bright,wheel,0,tau,.302,.314,.183,0,42)
  band(iron,bronze,wheel,0,tau,.241,.247,.184,0,42)
  graduate(iron,wheel,0,tau,.254,.302,.185,144)
  for(let i=0;i<8;i++){
    const a=i*tau/8
    rod(iron,brass,wheel(a,.042,.151),wheel(a,.235,.151),.021,5)
    const end=wheel(a,.234,.184)
    iron.post(black,[end[0],end[2]],end[1],end[1]+.006,.007,.006,6)
  }
  iron.post(bronze,c,y+.132,y+.202,.065,.052,16)
  iron.post(bright,c,y+.202,y+.223,.044,.041,12)
  iron.post(black,c,y+.223,y+.282,.018,.017)
  for(const s of sides)iron.box(bronze,axis,x-.329,y+.127,-d+s*.112,.063,.101,.031)
  rod(iron,brass,p(-.329,.162,-.18),p(-.329,.162,.204),.012,8)
  for(let j=-5;j<=5;j++){
    const n=j*.014
    rod(iron,j%2?bright:bronze,p(-.329,.162,n),p(-.329,.162,n+.014),j%2?.022:.018,8)
  }
  rod(iron,bronze,p(-.329,.162,.204),p(-.271,.226,.204),.012)
  rod(wood,ebony,p(-.271,.226,.204),p(-.271,.226,.285),.018,7)
  const arm=along(point(x,d),point(x+.446,d-.72))
  iron.box(brass,arm,.114,y+.244,0,.398,.028,.046)
  iron.box(bronze,arm,.255,y+.252,0,.086,.048,.077)
  iron.post(silver,arm.point(.265,0),y+.187,y+.306,.003,.013,7)
  rod(iron,bright,arm.pos(.228,y+.227,.008),arm.pos(.274,y+.341,.009),.008)
}

function transit(work:Work){
  const {iron,wood}=work,x=8.139,d=3.201
  const f=along(point(x,d),point(x+.396,d+1)),p=f.pos
  const circle=(a:number,r:number,n:number)=>p(r*Math.cos(a),shelf+.746+r*Math.sin(a),n)
  wood.box(ebony,f,0,shelf+.038,0,.803,.076,.624)
  for(const s of sides)for(const t of sides){
    const c=f.point(s*.221,t*.157)
    iron.post(bronze,c,shelf+.076,shelf+.183,.033,.015,8)
    iron.post(bright,c,shelf+.095,shelf+.111,.048,.048,10)
  }
  turnings(iron,brass,f,0,0,[[shelf+.161,.306],[shelf+.193,.303],[shelf+.2,.243],
    [shelf+.251,.235],[shelf+.271,.161],[shelf+.278,0]],20)
  for(const s of sides){
    for(const t of sides)rod(iron,bronze,p(t*.174,shelf+.227,s*.173),p(0,shelf+.749,s*.163),.028,6)
    iron.box(brass,f,0,shelf+.731,s*.161,.166,.064,.05)
  }
  band(iron,brass,circle,0,tau,.331,.408,.157,.051,44)
  band(iron,silver,circle,0,tau,.352,.398,.16,0,44)
  graduate(iron,circle,0,tau,.356,.396,.164,120)
  for(let i=0;i<8;i++){
    const a=i*tau/8+.181
    rod(iron,brass,circle(a,.042,.13),circle(a,.344,.13),.016,6)
  }
  // The telescope swings with the altitude circle. The axle and
  // sight pierce the two standards on opposite sides of its trunnion.
  spyglass(work,circle(.434,-.57,.013),circle(.434,.612,.013),.061)
  const hub=sight(circle(0,0,-.204),circle(0,0,.25))
  barrel(iron,hub,[[0,0,black],[0,.053,bronze],[.424,.053,brass],[.429,.088,bright],
    [.438,.092,brass],[.448,.064,bronze],[.448,.028,bright],[.459,0,black]],16)
  rod(iron,bronze,circle(0,0,.217),circle(2.27,.39,.189),.017,6)
  const reading=sight(circle(2.27,.374,.181),circle(2.27,.374,.222))
  barrel(iron,reading,[[0,.064,0],[.044,.064,bronze],[.048,.052,bright]])
  lens(iron,reading,.048,.052)
}

export function instruments(work:Work){
  sextant(work,along(point(13.366,1.761),point(13.056,.761)),floor+bench.top,.536)
  sextant(work,along(point(8.829,.747),point(9.829,.718)),sill+.012,.636)
  dividing(work)
  transit(work)
}
