import {frame,type Frame,type V} from '../geometry'
import {standing,type Stance} from '../latin/drapery'
import {cream,Figure,grey,linen,shade,Studio,white} from '../latin/studio'
import {sides,type Work} from '../mason'
import {axis,pt} from './site'

const {PI,sin,cos,SQRT1_2:q}=Math

// Figure positions follow the two elevations. Each has a different stance,
// look, mantle and attribute. The dog lies behind the feet of Troskab.
function fidelity(f:Figure){
  f.oval(linen,[.012,.133,-.194],.317,.128,.159,12)
  f.oval(cream,[.277,.159,-.112],.112,.105,.114,10)
  f.oval(white,[.311,.123,-.029],.074,.042,.098,9)
  f.oval(grey,[.326,.134,.056],.041,.026,.027)
  for(const s of sides){
    f.oval(cream,[.275+s*.084,.103,-.022],.033,.037,.13)
    f.oval(shade,[.273+s*.086,.173,-.159],.038,.085,.044)
    f.oval(grey,[.307+s*.047,.186,-.021],.011,.013,.012)
  }
  f.curve(cream,[[-.298,.162,-.166,.033],[-.37,.084,-.127,.027],[-.339,.065,.021,.017],[-.222,.063,.078,.009]])
  f.patch(linen,20,11,(u,v)=>{
    const a=PI*(u-.5)*1.388
    return [.232*sin(a),1.357+.136*v-.124*cos(a),.018+(.146+.017*sin(17*v))*cos(a)]
  })
}

function virtue(f:Figure){
  for(let i=0;i<15;i++){
    const a=i*PI/7.5
    const l:V=[.047+.105*sin(a),1.724+.013*cos(a*3),.028+.094*cos(a)]
    f.oval(i%2?white:linen,l,.03,.021,.024)
    f.bar(cream,l,[l[0]+.015*cos(a),l[1]+.052,l[2]-.026*sin(a)],.019,.001)
  }
  // Shade the eyes. Fine folds converge on the hand at the hip.
  for(let k=0;k<6;k++){
    const x=.314+k*.004
    f.curve(k%2===0?cream:linen,[[.109,1.441,.072,.022],[.178,1.281-k*.023,.089,.017],
      [x-.1,1.104,.167,.019],[x,.925,.143,.013],[.189,.636-k*.036,.139,.011]])
  }
}

function diligence(f:Figure){
  f.curve(cream,[[.143,.828,-.088,.015],[.251,.929,-.101,.039],[.32,1.129,-.086,.092],
    [.373,1.319,-.029,.124],[.34,1.481,.032,.136],[.343,1.527,.044,.154]],15)
  for(let i=0;i<15;i++)f.oval(i%2?linen:white,
    [.351+sin(i*2.166)*(.091-.002*i),1.537+.033*sin(i)+i*.005,.054+cos(i*2.166)*.084],.049,.057,.044)
  f.bar(shade,[-.264,.081,-.142],[-.346,.923,.057],.043,.034)
  f.bar(cream,[-.332,.962,.112],[-.359,.879,-.116],.046)
  f.bar(linen,[-.39,.082,-.238],[-.269,.162,.237],.044,.076)
  f.triangle(white,[-.384,.088,-.133],[-.267,.154,.237],[-.322,.421,.123])
}

function courage(f:Figure){
  for(let k=0;k<4;k++){
    const x=-.373+k*.039
    f.bar(shade,[x,.031,-.052],[x,1.328,.017],.021)
    f.bar(linen,[x,1.281,.017],[x,1.481-k*.019,.017],.034,.004,7)
  }
  f.patch(cream,13,16,(u,v)=>[
    -.497+u*.284+v*.046,.083+.091*sin(u*3.1)+v*(1.154-.067*u),
    .006+.061*sin(u*PI)+.028*sin(25*u+v*2.217)
  ])
  f.oval(linen,[-.039,1.756,-.021],.127,.104,.133,12)
  for(const s of sides){
    f.oval(cream,[-.041+s*.09,1.817,.034],.044,.048,.03)
    f.oval(grey,[-.042+s*.052,1.782,.103],.016,.009,.009)
    f.oval(white,[-.043+s*.024,1.754,.128],.035,.029,.037)
    for(let i=0;i<6;i++)f.oval(linen,[-.034+s*.102,1.719-i*.044,-.029],.041,.097,.079)
  }
}

const poses:Stance[]=[
  {lean:-.028,turn:-.391,inclination:.08,beard:0,hair:'part',lead:1,wrap:-1,sash:.716,cloth:'fall',
    right:[[-.321,1.17,.071],[.015,1.352,.226]],left:[[.246,1.142,.022],[.295,.845,.084]]},
  {lean:.041,turn:.217,inclination:.054,beard:0,hair:'curls',lead:-1,wrap:1,sash:.897,
    right:[[-.464,1.482,.071],[-.143,1.731,.131]],left:[[.332,1.211,.057],[.301,.977,.144]]},
  {lean:.024,turn:-.113,inclination:.081,beard:0,hair:'curls',lead:1,wrap:1,sash:.421,cloth:'raised',
    right:[[-.289,1.161,.021],[-.332,.977,.073]],left:[[.346,1.166,-.044],[.281,1.38,.144]]},
  {lean:-.036,turn:.158,inclination:.021,beard:0,hair:'part',lead:-1,wrap:-1,sash:.236,
    right:[[-.37,1.134,.038],[-.312,1.302,.083]],left:[[.221,1.163,.056],[.225,.906,.132]]}
]

export const seat=1.383
export function virtues(work:Work){
  const studio=new Studio()
  const attributes=[fidelity,virtue,diligence,courage]
  for(const [j,[a,b]] of [[-1,-1],[1,1],[1,-1],[-1,1]].entries()){
    const g=frame(pt(a*seat,b*seat),q*(axis.dx*b-axis.dz*a),q*(axis.dz*b+axis.dx*a))
    const f=new Figure(studio,g,3.546,1.193)
    standing(f,poses[j])
    attributes[j](f)
  }
  studio.finish(work,'Frihedsstøtten · de fire dyder',0xe8e5db)
}

// The two medallions read in silhouette from just outside the iron fence.
// A seated figure confronts a standing one, and Justice balances a level.
export function medal(studio:Studio,g:Frame,justice:boolean){
  const f=new Figure(studio,g,2.081,1,0,1.564)
  function limb(...p:V[]){
    f.curve(white,p.map(([x,y,z])=>[x,y,z,.026]),7)
  }
  f.bar(shade,[-.261,-.361,.038],[.233,-.361,.038],.028)
  f.bar(cream,[.122,-.327,.029],[.122,.061,.029],.063)
  f.oval(linen,[.101,.062,.047],.101,.176,.057,10)
  f.oval(white,[.064,.265,.074],.068,.086,.061,10)
  f.oval(shade,[.082,.321,.071],.073,.052,.059)
  f.oval(cream,[-.009,-.092,.079],.171,.076,.057)
  limb([.058,-.084,.111],[-.091,-.122,.105],[-.127,-.328,.102],[-.196,-.336,.106])
  for(let i=0;i<5;i++)f.bar(cream,[.163,-.064,.084],[i*.047-.036,-.311,.077],.022)
  if(justice){
    for(let i=0;i<7;i++)f.bar(cream,[.183,.044,.056],[.359-.019*i,.14+.041*i,.042],.03,.009)
    limb([.15,.151,.078],[.146,-.017,.114],[.052,-.066,.136])
    f.bar(white,[-.239,-.019,.152],[.111,-.019,.152],.022)
    limb([-.263,.332,.048],[-.245,-.336,.047])
  }else{
    limb([.061,.166,.114],[-.037,.156,.118],[-.131,.223,.126])
    f.bar(cream,[-.197,.253,.131],[-.087,.17,.13],.013)
    f.oval(white,[-.224,.229,.096],.046,.06,.053)
    f.oval(linen,[-.242,.073,.068],.059,.129,.054)
    limb([-.234,.141,.129],[-.148,.021,.098],[-.05,.11,.11])
    limb([-.243,-.028,.088],[-.249,-.166,.099],[-.307,-.294,.099])
    limb([-.213,-.026,.091],[-.175,-.159,.062],[-.212,-.312,.067])
  }
}
