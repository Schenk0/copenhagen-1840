import {marketCart} from './farm'
import {type P,frame} from './geometry'
import {type Model,dress} from './models'
import {resident} from './crowd'
import {prop} from './world'
import {publicPumps} from './waterwork'

const {cos,sin,atan2,PI}=Math

/** A trader faces a customer. Positive depth goes from the stool towards
 * the customer. Keep that axis for both the goods and the reach of a hand. */
export function stand(p:P,angle:number){
  const f=frame(p,cos(angle),-sin(angle))
  const at=dress(f)
  function obstacle(x:number,z:number,r:number,d=r){
    prop(Array.from({length:8},(_,i)=>f.point(x+r*sin(PI*i/4),-z+d*cos(PI*i/4))))
  }
  function sit(outfit:number,flowers=false){
    at('trestle',0,0,0,0,[.724,1,.781])
    resident(p,angle,outfit,flowers?'flowers':'sell')
    obstacle(0,.176,.307,.422)
  }
  function person(x:number,z:number,outfit:number,a=PI,talk=true){
    resident(f.point(x,-z),angle+a,outfit,talk?'talk':'wait')
  }
  function item(name:Model,x:number,z:number,turn=0,k=1,h=0){
    at(name,x,h,-z,turn,k)
  }
  function display(name:Model,x:number,z:number,turn=0,k=1,raised=false){
    if(raised)item('stand',x,z,turn,k)
    item(name,x,z,turn,k,raised?k*.482:0)
    obstacle(x,z,k*(raised?.227:.238))
  }
  return {f,at,obstacle,sit,person,item,display}
}

// The gathering around the pumps is staged from the 1844 Henriques view.
export function produce(){
  marketDay()
  const pump=publicPumps()
  resident(pump.p,pump.angle,17,'pump')
  {
    const {sit,person,item,display}=stand([75.03,-37.153],1.572)
    sit(16,true)
    display('roseTray',-.114,1.182,-.419,1.073,true)
    display('wicker',-.71,.528,.513,.808)
    display('eggs',.649,1.083,-.318,.846)
    person(.49,2.117,7,3.54)
    item('radishes',.697,.546,.32,.827)
  }
  {
    const {sit,person,display,item}=stand([76.8,-39.94],-.488)
    sit(15)
    display('daisies',.106,1.039,.266,1.053,true)
    display('roots',.717,.722,1.488,1.156)
    person(-1.064,1.581,10,2.546)
    item('wicker',-.629,.117,.436)
    item('leeks',.759,.188,.166,.829)
  }
  {
    const {sit,person,item,display}=stand([74.07,-40.53],1.676)
    sit(14)
    display('eggs',.108,.943,.392)
    item('wicker',.658,.321,.643)
    item('pail',-.259,-.539,-1.364)
    person(1.196,.624,18,-1.899)
  }
  {
    const {sit,item,display}=stand([82.26,-39.4],2.368)
    sit(14)
    display('daisies',-.162,1.065,-.151,.818,true)
    item('trestle',-.947,.166,-.441)
    item('waterPail',-.46,-.512,1.11)
    item('wicker',.719,.319,.386)
  }
  {
    const {sit,person,item,display}=stand([86.03,-43.529],-1.602)
    sit(3)
    display('potatoes',.224,1.091,-.474,1.156)
    item('roots',.811,.467,1.354)
    item('wicker',-.515,.082,.376)
    person(.834,1.964,11,-2.841)
  }
  {
    const {person,item}=stand([86.98,-42.063],-.673)
    person(0,0,9,0)
    item('waterPail',-.413,.116,1.888)
    item('pail',.411,.142,-1.04)
  }
  {
    const {person,item}=stand([99.03,-23.15],-.031)
    person(-.382,0,18,0)
    person(-1.031,1.073,17,2.786)
    item('waterPail',.032,.053,.91)
    item('pail',-1.356,.749,-.51)
  }
  resident([82.18,-44.862],atan2(1.28,-.35),5,'watch')
}

function marketDay(){
  marketCart([82.91,-49.67],1.273,1,'greens')
  marketCart([66.78,-83.117],-1.812,0,'bundles')
  marketCart([89.88,-69.116],-1.923,4,'wicker')
  marketCart([71.03,-104.476],-1.882,3,'greens')
  marketCart([55.66,-121.4],-2.614,2,'wicker')
  marketCart([68.103,-56.782],-1.706,2,'bundles')
  marketCart([112.03,-34.378],-2.948,3,'tubs')
  {
    const {sit,person,display,item}=stand([81.441,-48.663],-1.177)
    sit(16)
    display('greens',-.128,1.203,.35,1.03)
    display('asparagus',.724,1.011,.68)
    item('radishes',-.863,.759,1.276)
    item('roots',.72,.441,.222)
    item('cabbage',-.545,1.492,-.154)
    item('cabbage',-.833,1.287,.735)
    person(-.413,2.104,7,3.051)
    person(2.267,.45,3,2.683)
    person(.591,2.796,17,3.766)
  }
  {
    const {person,item,display}=stand([91.081,-42.011],-1.853)
    person(0,0,8,0)
    person(-.239,2.195,2,2.918)
    display('potatoes',-.286,1.095,.774,1.084)
    display('eggs',.511,.693,.141,1.009,true)
    item('wicker',-.881,.428,1.134)
    item('roots',-1.003,1.166,.216)
    item('pail',.87,-.044,.472)
  }
  {
    const {sit,person,item,display}=stand([76.87,-54.8],1.948)
    sit(15)
    display('asparagus',-.284,.997,-.191,1.046,true)
    display('potatoes',.588,.852,-.628)
    item('leeks',1.198,.732,.533)
    item('radishes',-.923,.467,.076)
    item('stand',-.734,-.255,-.519)
    person(.338,1.997,6,3.233)
    person(1.411,1.622,8,3.691)
  }
  {
    const {sit,item,display,person}=stand([68.51,-53.701],1.092)
    sit(14)
    display('eggs',.308,.885,.741,1.01,true)
    display('roots',-.591,.717,.264,1.166)
    item('basket',.978,.138,.336)
    item('trestle',-.837,-.387,-.416)
    item('wicker',.13,-.722,-.189,1.213)
    person(-.467,1.878,9,2.751)
  }
  {
    const {sit,display,person,item}=stand([73.646,-67.139],1.765)
    sit(16)
    display('greens',.392,1.143,-.338)
    display('roots',-.348,.928,.123,1.137,true)
    display('wicker',-.98,.662,-.792)
    item('leeks',.941,.719,-.073)
    person(1.467,.319,18,-1.363)
    person(.218,2.173,11,3.223)
  }
  {
    const {person,item,display}=stand([88.24,-68.646],-1.632)
    person(0,0,17,0)
    person(.47,2.151,7,3.376)
    display('stand',-.444,.892,1.143)
    item('wicker',-.447,.904,1.141,1.05,.483)
    display('sack',.397,1.021,-.327)
    display('daisies',1.197,.829,.426,.857,true)
    item('pail',1.326,.151)
  }
  {
    const {sit,person,item,display}=stand([68.379,-81.9],1.203)
    sit(15)
    display('eggs',-.394,.904,.185,.948,true)
    display('roseTray',.508,1.069,-.547,.973,true)
    item('radishes',.36,.588,-.507)
    display('wicker',1.07,.712,.889)
    display('sack',-1.061,.618,1.127,.916)
    person(-.126,2.247,9,2.751)
    person(-1.712,.136,3,.688)
    person(-1.184,2.024,6,2.721)
  }
  {
    const {sit,person,item,display}=stand([63.56,-91.201],1.493)
    sit(14)
    display('potatoes',.256,1.169,.184)
    display('greens',-.523,1.201,-.354)
    display('asparagus',.973,.74,-.591)
    item('sack',.813,-.418,-.134)
    item('pail',-.476,-.35)
    person(.487,2.189,17,3.081)
  }
  {
    const {person,item,display}=stand([71.218,-102.395],.351)
    person(-1.282,.318,18,.441)
    person(-.606,2.234,8,3.277)
    display('greens',-.991,1.177,1.277,1.06)
    display('potatoes',-.101,1.075,-.436,.968)
    item('leeks',.621,1.017,.732,.948)
    item('basket',.362,.692,.124)
  }
  {
    const {sit,display,person,item}=stand([57.718,-120.461],.832)
    sit(16,true)
    display('roseTray',-.067,1.165,.214,.848,true)
    display('eggs',-.797,.696,.818)
    item('basket',.849,.442,-.128,1.217)
    person(.327,1.932,5,3.17)
  }
  {
    const {sit,display,person,item}=stand([57.744,-103.23],-1.771)
    sit(3)
    display('greens',-.216,1.154,1.296,1.014)
    display('wicker',.753,.535,.512,.96)
    item('sack',-.714,.269,-.617)
    person(.47,2.174,7,3.543)
  }
}
