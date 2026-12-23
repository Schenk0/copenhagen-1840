import {DoubleSide,Mesh,MeshStandardMaterial} from 'three'
import {type V} from '../geometry'
import type {Chapel} from '../latin/craft'
import {gesture} from '../latin/drapery'
import {head} from '../latin/portrait'
import {cream,Figure,linen,shade,Studio,white} from '../latin/studio'
import {sides} from '../mason'
import {statueBase} from './copper'
import {tau} from './site'
import {radial,well} from './well'

const gilt=0xeabe78

function mother(f:Figure){
  f.curve(white,[[.021,1.386,.01,.101],[.031,1.527,.004,.064],[.028,1.603,.018,.058]],10)
  head(f,[.033,1.664,.019],{turn:.326,inclination:.157,hair:'curls',beard:0})
  f.oval(linen,[.003,1.756,-.068],.108,.087,.089,12)
  for(const s of sides){
    for(let i=0;i<5;i++){
      const u=i/5
      f.oval(linen,[.026+s*.104,1.652+.095*u,-.05+.096*u],.04,.046,.039,8)
    }
  }
  for(let i=0;i<6;i++)f.oval(white,[.036+.071*Math.sin(i*tau/6),1.794,.021+.068*Math.cos(i*tau/6)],.027,.049,.024,7)
  // The mantle gathers under the small figure on the left arm.
  f.rings(white,[
    [.022,.097,-.018,.212,.176],[.017,.142,-.001,.232,.199],[.011,.287,-.01,.227,.186],
    [.008,.579,.005,.206,.161],[-.016,.724,.015,.176,.144],[-.03,.878,.027,.169,.151],
    [-.021,1.043,.044,.157,.147],[-.009,1.176,.021,.142,.118],
    [.018,1.266,.019,.157,.127],[.031,1.37,.01,.186,.121],
    [.037,1.425,.012,.193,.109],[.029,1.467,.002,.166,.087],[.022,1.494,.001,.084,.064],
    [.024,1.492,.003,.055,.048],
  ],40,([x,y,z],a)=>{
    const flutter=(.011+.006*Math.cos(2*y))*Math.sin(11*a+y*1.516)+.008*Math.sin(6*a-y*4.4)
    return [x+flutter*Math.sin(a),y+.009*Math.sin(a*7.12),z+flutter*Math.cos(a)]
  })
  for(let j=0;j<6;j++){
    const y=.717+.037*j
    f.curve(j%2?linen:cream,[
      [-.188,y+.012,-.067,.006],[-.181,y-.015,.079,.014],[-.134,y-.046,.176,.017],
      [-.015,y-.061,.211,.024],[.137,y+.033,.198,.018],[.186,y+.138,.109,.016],
      [.188,y+.241,-.056,.009],
    ],7)
  }
  f.curve(cream,[[.149,1.465,.011,.036],[.061,1.359,.132,.022],[-.101,1.201,.117,.027],[-.153,1.074,.039,.013]])
  for(const s of sides){
    const x=s*.112
    f.oval(white,[x,.039,.101+s*.071],.059,.037,.142)
    f.bar(cream,[x,.047,.061+s*.049],[x,.219,.009],.037,.043)
  }
  const elbow:V=[-.235,1.193,.042],wrist:V=[-.317,.923,.134]
  f.curve(white,[[-.064,1.395,.009,.071],[-.144,1.39,.012,.077],[-.186,1.33,.012,.063],
    [...elbow,.046],[-.277,1.128,.074,.052],[-.308,1.007,.118,.038],[...wrist,.031]],12)
  gesture(f,elbow,wrist,-1)
  const left:V=[.298,1.188,.044],palm:V=[.211,1.245,.235]
  f.curve(white,[[.106,1.418,.003,.077],[.208,1.398,-.013,.071],[.266,1.328,.009,.067],
    [...left,.053],[.291,1.178,.137,.061],[.256,1.211,.209,.048],[...palm,.037]],11)
  gesture(f,left,palm,1)
}

function infant(f:Figure){
  head(f,[.227,1.528,.147],{turn:-.83,inclination:-.227,hair:'curls',beard:0},.611)
  f.curve(cream,[[.224,1.416,.139,.04],[.225,1.508,.138,.034]])
  f.rings(linen,[
    [.258,1.149,.141,.032,.049],[.252,1.177,.137,.079,.081],[.251,1.238,.142,.096,.092],
    [.237,1.316,.157,.086,.081],[.231,1.407,.153,.072,.062],[.218,1.442,.131,.056,.049],
    [.224,1.449,.134,.033,.031],
  ],14)
  f.curve(white,[[.169,1.42,.189,.026],[.113,1.413,.156,.029],[.071,1.448,.117,.023],[.02,1.45,.085,.018]])
  f.oval(white,[.011,1.458,.089],.025,.022,.021)
  f.curve(cream,[[.27,1.407,.139,.026],[.336,1.364,.152,.025],[.319,1.438,.177,.019]])
  f.oval(white,[.308,1.459,.188],.025,.031,.023)
  f.curve(white,[[.171,1.234,.163,.043],[.115,1.183,.189,.033],[.094,1.101,.161,.025]])
  f.oval(white,[.078,1.092,.157],.033,.022,.027)
}

function child(f:Figure){
  head(f,[-.249,.778,.218],{turn:.541,inclination:-.217,hair:'curls',beard:0},.788)
  f.curve(cream,[[-.237,.627,.207,.052],[-.251,.748,.209,.037]])
  f.rings(white,[
    [-.192,.256,.218,.125,.11],[-.185,.29,.221,.121,.108],[-.191,.401,.233,.094,.084],
    [-.205,.486,.231,.086,.081],[-.211,.579,.219,.097,.083],
    [-.236,.641,.211,.119,.076],[-.241,.697,.218,.048,.045],
  ],19,([x,y,z],a)=>{
    const d=.007*Math.sin(a*6+y*8)
    return [x+d*Math.sin(a),y,z+d*Math.cos(a)]
  })
  for(const s of sides){
    const x=-.197+s*.063
    f.curve(cream,[[x,.369,.223,.053],[x,.244,.234,.046],[x,.166,.244,.05],[x+.017*s,.056,.26,.026]],10)
    f.oval(white,[x+.016*s,.028,.287],.037,.029,.064)
  }
  f.curve(white,[[-.304,.632,.247,.043],[-.276,.569,.305,.043],[-.212,.544,.341,.036],[-.099,.599,.319,.023]])
  f.curve(cream,[[-.153,.641,.205,.046],[-.068,.593,.281,.036],[-.003,.632,.281,.032],[.037,.708,.239,.023]])
  f.oval(white,[.036,.716,.227],.029,.041,.028)
  f.oval(white,[-.088,.606,.312],.033,.026,.027)
}

// Three curled dolphins support the group. Their nozzles still run
// on an ordinary morning, without the balls suspended on special days.
function dolphin(f:Figure){
  f.curve(cream,[[.031,.076,.429,.027],[.017,.11,.364,.084],[0,.141,.273,.076],
    [0,.24,.221,.047],[0,.334,.243,.033],[.007,.373,.277,.024]],10)
  for(const s of sides){
    f.oval(white,[s*.049,.161,.382],.012,.013,.013,6)
    f.oval(shade,[s*.048,.163,.392],.007,.007,.007,6)
    f.curve(linen,[[0,.346,.247,.023],[s*.049,.379,.244,.031],[s*.081,.471,.263,.004]])
    f.curve(linen,[[s*.033,.141,.298,.028],[s*.119,.194,.287,.043],[s*.092,.264,.296,.003]])
  }
  f.oval(shade,[.017,.083,.433],.028,.018,.022)
}

export function group(w:Chapel){
  const studio=new Studio()
  const f=new Figure(studio,radial(.078,0),statueBase,.691)
  mother(f)
  infant(f)
  child(f)
  for(let i=0;i<3;i++)dolphin(new Figure(studio,radial(.078+tau*i/3,0),statueBase,.696))
  w.trim.iron.post(gilt,well.point(0,0),statueBase-.041,statueBase+.019,.267,.234,24)
  studio.finish(w.trim,'Caritas · Statius Otto',gilt)
  const bronze=new MeshStandardMaterial({
    metalness:.713,roughness:.381,vertexColors:true,side:DoubleSide,envMapIntensity:1.518,
  })
  bronze.userData.outdoors=true
  for(const mesh of w.trim.group.children)if(mesh instanceof Mesh&&mesh.name.startsWith('Caritas · ')){
    mesh.material=bronze
  }
}
