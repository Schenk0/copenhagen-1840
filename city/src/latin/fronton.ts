import {type V} from '../geometry'
import {sides} from '../mason'
import {type Chapel} from './craft'
import {standing} from './drapery'
import {Figure,Studio,add,mix} from './studio'
import {west} from './site'

const floor=12.364,plane=4.872
const clay=0xe6a075,fold=0xd38c62,dark=0x9d613f,shadow=0xab6d4c,lit=0xf5b389
type Pose='listen'|'bow'|'watch'|'reach'|'proud'|'cradle'|'bent'

function baptist(w:Chapel){
  const studio=new Studio()
  const f=new Figure(studio,west,floor+.417,1.119,0,plane)
  standing(f,{lean:.019,turn:-.362,inclination:.034,beard:.464,hair:'part',lead:1,wrap:1,sash:.532,cloth:'fall',
    right:[[-.296,1.184,.031],[-.493,1.434,.009]],left:[[.312,1.154,.019],[.534,1.176,.112]]})
  f.bar(0xffefd6,[.511,.008,.176],[.698,2.025,-.03],.019)
  f.bar(0xffefd6,[.419,1.877,.005],[.873,1.831,.005],.017)
  studio.finish(w.trim,'Johannes prædiker',0xf3b080)
}

function face(f:Figure,o:V,u:number){
  f.oval(lit,o,.096,.134,.109,8)
  const p=add(o,[0,.047,-.034])
  f.oval(shadow,p,.105,.106,.108,8)
  f.oval(clay,add(o,[u*.073,-.018,.081]),.023,.038,.025,5)
  f.oval(fold,add(o,[u*.037,-.092,.031]),.064,.061,.072,6)
}

function robe(f:Figure,a:V,b:V,p:V,pose:Pose){
  const n=pose==='proud'?1.096:.734
  const spread=pose==='cradle'?.351:.223
  f.rings(clay,[
    [b[0],.024,b[2],spread,.193],[b[0],.492*n,b[2],.199,.166],
    [a[0],a[1]-.314,a[2],.161,.142],[a[0],a[1]-.123,a[2],.196,.127],[a[0],a[1],a[2],.111,.09],
  ],14,([x,y,z],a,i)=>{
    const d=.023*Math.sin(6*a+i*.874)
    return [x+d,y,z+d]
  })
  for(let i=0;i<5;i++){
    const u=i/4-.5
    f.curve(i%2?fold:lit,[
      [p[0]-.071*u,p[1],.11,.019],
      [a[0]+u*.24,a[1]-.277,.143,.029],
      [b[0]+u*.41,.429*n,.157,.028],
      [b[0]+u*.48,.023,.163,.018],
    ],5)
  }
}

function witness(studio:Studio,x:number,h:number,pose:Pose,lean=0,cloak=true,depth=plane){
  const f=new Figure(studio,west,floor,h/1.8,-x,depth)
  const s=x<0?1:-1
  const a:V=[lean,1.482,.03],p:V=[lean+s*.042,1.667,.021]
  face(f,p,s)
  const b:V=[-.037*s,.904,0]
  if(cloak)robe(f,a,b,add(a,[-.159*s,-.189,0]),pose)
  f.curve(clay,[[...b,.157],[lean*.5,1.193,.011,.133],[lean,1.343,.021,.19],[...a,.137],[...p,.069]],10)
  for(const d of sides){
    const from:V=[lean+d*.138,1.398,.082]
    const arm:V=[lean+d*.229,1.106,.094]
    let hand:V=[lean+d*.144,.897,.127]
    if(pose==='watch'&&d===s)hand=[lean+d*.054,1.559,.148]
    if(pose==='listen'&&d!==s)hand=[lean+d*.038,1.204,.22]
    if(pose==='reach'&&d===s)hand=[lean+d*.38,1.312,.142]
    if(pose==='proud')hand=[lean+d*.039,1.251,.182]
    if((pose==='bow'||pose==='bent')&&d===s)hand=[lean+d*.328,1.013,.16]
    f.curve(d===s?clay:lit,[[...from,.073],[...arm,.057],[...hand,.039]],7)
    f.oval(lit,hand,.044,.061,.034,6)
    const knee:V=[d*.107+(d===s&&pose==='watch'?.094*s:0),d===s&&pose==='watch'?.791:.476,d===s?.088:0]
    const heel:V=[knee[0]+d*.038,knee[1]>.61?.352:.055,.036]
    f.curve(fold,[[d*.081,.931,0,.118],[...knee,.071],[...mix(knee,heel,.34),.074],[...heel,.047]],7)
    f.oval(clay,add(heel,[s*.042,0,.026]),.097,.047,.061,6)
  }
}

function sitting(studio:Studio,x:number,h:number,cradle=false){
  const f=new Figure(studio,west,floor,h/1.147,-x,plane)
  const s=x<0?1:-1
  const p:V=[.145*s,1.019,.037],a:V=[.018*s,.874,.039],b:V=[-.108*s,.381,0]
  face(f,p,s)
  robe(f,a,b,a,'cradle')
  for(const d of sides){
    const knee:V=[s*.239,.397,.104*d]
    const foot:V=[s*(.299+d*.046),.014,d*.111]
    f.curve(d===s?clay:shadow,[[...b,.134],[...knee,.118],[...foot,.081]],8)
    f.curve(fold,[[.031*s,.811,.136*d,.079],[.147*s,.64,.206*d,.063],[.26*s,.448,.169*d,.04]],7)
  }
  if(cradle){
    const o:V=[s*.202,.874,.114]
    f.oval(lit,add(o,[0,.081,0]),.084,.092,.087,6)
    f.oval(clay,add(o,[0,-.126,0]),.087,.138,.093,6)
  }
}

function recumbent(studio:Studio,s:number){
  const f=new Figure(studio,west,floor,1,-s*5.451,plane)
  face(f,[-s*.321,.577,0],-s)
  f.curve(clay,[[-.379*s,.467,0,.122],[-.209*s,.307,.037,.172],[.103*s,.194,.013,.147],[.286*s,.131,.033,.118]],9)
  f.curve(lit,[[-.382*s,.439,.017,.065],[-.568*s,.21,.048,.057],[-.527*s,.057,.063,.029]])
  for(const d of sides){
    f.curve(d===s?fold:clay,[[.041*s,.224,.069*d,.147],[.427*s,.099+.108*(d+1),.084*d,.091],[.947*s,.046,.11*d,.047]],7)
  }
}

// The terracotta version was installed in November 1838, against a dark
// field. The order follows the National Museum inventory, figures 123 and 124.
export function fronton(w:Chapel){
  const studio=new Studio()
  const f=new Figure(studio,west,floor,1,0,plane)
  f.rings(shadow,[[0,0,0,.553,.286],[-.034,.292,0,.389,.24],[0,.432,0,.312,.219],[0,.436,0,0,0]],9)
  baptist(w)
  witness(studio,-1.047,1.678,'watch',.041)
  witness(studio,-1.941,1.746,'listen',.02)
  witness(studio,-2.337,1.697,'reach',.133,false)
  sitting(studio,-3.276,1.056,true)
  sitting(studio,-4.271,1.081)
  recumbent(studio,-1)
  witness(studio,1.009,1.412,'listen',.06,false)
  witness(studio,1.936,1.732,'proud',-.038)
  witness(studio,2.638,1.542,'reach',.053,false)
  const dog=new Figure(studio,west,floor,.74,-3.231,plane)
  dog.curve(dark,[[-.281,.31,0,.049],[0,.341,0,.104],[.16,.301,.02,.094],[.279,.524,0,.074]],7)
  dog.oval(clay,[.337,.537,.047],.122,.094,.084)
  for(const s of sides)for(const d of sides)dog.bar(fold,[s*.124,.309,d*.059],[s*.188,.02,d*.069],.038,.021)
  witness(studio,3.719,.986,'bent',-.304,false)
  witness(studio,3.489,.856,'bow',-.246,true,plane+.101)
  sitting(studio,4.413,.911,true)
  recumbent(studio,1)
  studio.finish(w.trim,'Johannesgruppen')
}
