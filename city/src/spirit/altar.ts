import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,type P} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {texture} from '../surfaces'
import {outline,sphere,tongue,turnings} from '../trinity/carving'
import {type Chapel,brass,cream,gilt,ivory} from '../latin/craft'
import {standing} from '../latin/drapery'
import {lettering} from '../latin/inscriptions'
import {composite} from '../latin/petriAltar'
import {head} from '../latin/portrait'
import {Figure,Studio} from '../latin/studio'
import ascension from '../../assets/spirit/altar.jpg'
import luther from '../../assets/spirit/luther.jpg'
import {dove} from './doors'
import {altar,choir,choirFloor,side,tau} from './site'

const f=side(altar,0,0,1)
const pale=0xab9987,noir=0x43332a,mottled=0x8c7663,white=0xe6d6c1
const plinth=2.743

function canvas(w:Chapel,b:Batch,src:string,name:string){
  const m=b.mesh(w.body.group,new MeshStandardMaterial({
    side:DoubleSide,map:texture(src,true),roughness:.579,vertexColors:true,
  }))
  if(m)m.name=name
}

// Map the painted canvas alone out of Rasmussen’s public domain
// photograph. The marbled retable and its figures are built in relief.
function krock(w:Chapel){
  const image=new Batch()
  const outline:P[]=[[0,.885],[.049,.885],[.049,.912],[.121,.919],[.213,.955],
    [.293,.957],[.374,.983],[.449,.996],[.5,1]]
  const arch=[...outline,...outline.slice(0,-1).reverse().map(([x,y]):P=>[1-x,y])]
  const uv=(a:number,h:number):P=>[(473.5+334*a+5.9*h*(.5-a))/1280,1-(1045-529*h)/1983]
  const p=(a:number,h:number,z=.324)=>f.pos((.5-a)*3.056,plinth+4.825*h,z)
  for(let i=1;i<arch.length;i++){
    const [a,y]=arch[i-1],[u,v]=arch[i]
    if(a!==u){
      image.tri(0xc9a783,p(a,0),p(a,y),p(u,v),uv(a,0),uv(a,y),uv(u,v))
      image.tri(0xc9a783,p(a,0),p(u,v),p(u,0),uv(a,0),uv(u,v),uv(u,0))
    }
    for(const [d,z,r,c] of [[0,.341,.036,brass],[.017,.349,.067,noir],[.027,.371,.038,mottled]]){
      rod(w.trim.stone,c,p(a,y+d,z),p(u,v+d,z),r)
    }
  }
  for(const s of sides){
    w.body.get('honed').box(noir,f,s*1.589,5.128,.221,.162,4.611,.382)
    w.trim.iron.box(brass,f,s*1.516,4.918,.359,.038,4.471,.061)
  }
  canvas(w,image,ascension,'Hendrik Krock · Himmelfarten')
}

function muller(w:Chapel){
  const g=side(39.274,choir-.123,-1,0)
  const width=3.051,height=width*1161/960,y=4.041
  const p=g.pos,b=new Batch()
  b.quad(0xdac6af,p(-width/2,y,0),p(-width/2,y+height,0),p(width/2,y+height,0),p(width/2,y,0),-1,1)
  w.body.wood.box(0x503822,g,0,y+height*.5,-.076,width-.102,height-.117,.112)
  for(const s of sides){
    w.trim.wood.box(0x4c3824,g,s*(width*.5-.071),y+height*.5,.037,.081,height-.171,.086)
    w.trim.iron.box(brass,g,s*(width*.5-.122),y+height*.5,.033,.024,height-.178,.062)
  }
  canvas(w,b,luther,'Adam Müller · Luther i Worms')
}

function allegories(w:Chapel){
  const carving=new Studio()
  for(const s of sides){
    const x=s*2.424
    const a=new Figure(carving,f,plinth+.099,1.103,x,.618,.052*s)
    standing(a,{
      lean:.056*s,lead:-s,wrap:s,turn:.331*s,hair:'long',beard:0,inclination:s>0?-.032:.211,
      sash:.52,cloth:'fall',right:[[-.259,1.168,.041],s>0?[-.236,1.251,.171]:[-.127,1.074,.304]],
      left:[[.279,1.089,.113],s<0?[.213,1.148,.237]:[.177,.963,.226]],
    })
    if(s>0){
      a.bar(cream,[-.352,.536,.223],[-.143,1.921,.187],.03)
      a.bar(cream,[-.476,1.612,.196],[.097,1.538,.196],.034)
      const q=plinth+1.995
      turnings(w.trim.stone,ivory,f,x-.028,.619,[[q-.042,.148],[q,.154],[q+.106,.169]],10)
      for(let j=0;j<8;j++){
        const a=tau*j/8
        sphere(w.trim.stone,ivory,f,x-.028+.157*Math.sin(a),q+.112,.619+.157*Math.cos(a),.037)
      }
    }else{
      const cover=(q:number,v:number)=>a.world([.143*q,1.111+v*.106+q*.035,.223-v*.051])
      const p=cover(-1,-1),q=cover(1,-1),e=cover(1,1),k=cover(-1,1)
      w.trim.stone.quad(cream,p,q,e,k)
      turnings(w.trim.stone,ivory,f,x-.239,.876,[[3.988,.099],[4.027,.088],[4.104,.031],[4.136,.064],[4.211,.102],[4.249,.097]],10)
    }
    sphere(w.body.stone,white,f,x,plinth+.051,.591,.328,14,.079)
  }
  const bust=new Figure(carving,f,8.903,1.991,0,.606)
  head(bust,[0,0,0],{turn:.874,inclination:0,hair:'long',beard:0})
  bust.rings(cream,[[0,-.076,0,.052,.044],[.015,-.168,0,.214,.047],[0,-.222,0,.031,.023]],12)
  carving.finish(w.trim,'Helliggeistes · Tro og Håb',0xd1c3ae)
}

function retable(w:Chapel){
  const {body,trim}=w,m=body.get('honed'),t=trim.stone
  m.box(mottled,f,0,1.698,-.167,6.212,2.073,1.421)
  m.box(noir,f,0,5.248,-.224,6.294,5.077,1.027)
  raised(m,cream,f,0,2.148,.551,2.471,.773,.128,.053)
  for(const s of sides){
    const x=s*2.382
    m.box(noir,f,x,1.759,.263,1.821,1.821,.947)
    raised(m,mottled,f,x,1.791,.724,1.457,1.577,.091,.052)
    raised(m,pale,f,x,1.746,.814,1.279,1.396,.042,.022)
    composite(w,f,s*1.841,.664,plinth+.018,7.166,.216,noir)
    composite(w,f,s*2.988,.474,plinth+.051,7.129,.224,mottled)
    for(const [u,z] of [[s*1.841,.664],[s*2.988,.474]]){
      t.box(cream,f,u,6.994,z,.563,.236,.584)
      t.box(white,f,u,7.116,z,.684,.081,.68)
      t.box(cream,f,u,plinth+.113,z,.602,.219,.617)
      for(const q of sides)sphere(t,ivory,f,u+q*.232,6.983,z+.269,.081,8)
    }
    const a=s>0?1.193:-3.513,b=s>0?3.513:-1.193
    m.box(white,f,x,7.326,.391,2.117,.326,1.134)
    course(m,noir,f,a,b,7.318,[[-.217,.147],[-.171,1.007],[-.136,1.053],[-.071,.914],[.174,.927],[.233,1.084],[.344,1.102],[.453,-.148]])
    m.box(mottled,f,x,7.746,.317,1.751,.287,.937)
    const scroll:P[]=[[.691,9.276],[1.23,9.377],[1.64,8.884],[1.858,8.586],[2.25,8.379],[2.731,8.381],[2.972,8.139],[2.876,7.916],[2.647,7.96]]
    tongue(t,noir,f,0,0,.519,scroll.map(([x,y])=>[s*x,y]),.139)
    outline(t,cream,f,s*1.219,8.621,.624,.244,.496,.047)
    lettering(trim.iron,gilt,f,s*.771,7.927,.673,s>0?'C VI':'F V',.218,.609)
  }
  course(m,noir,f,-3.371,3.371,plinth,[[-.197,.153],[-.137,.912],[-.042,.931],[.017,1.002],[.066,.946],[.092,.096]])
  m.box(mottled,f,0,8.232,-.079,3.234,1.861,.981)
  raised(t,cream,f,0,8.803,.388,1.386,1.613,.175,.057)
  outline(t,ivory,f,0,8.821,.618,.606,.696,.079,24)
  outline(t,brass,f,0,8.821,.625,.548,.627,.027,24)
  lettering(trim.iron,gilt,f,0,8.012,.657,'F IV',.158,.427)
  turnings(t,cream,f,0,.316,[[9.473,.293],[9.637,.354],[9.686,.322],[9.918,.421],[10.025,.271],[10.146,.053]],12)
  const halo=10.724
  for(let j=0;j<36;j++){
    const a=j*tau/36,l=1.096+.683*(j%2)
    const p=(r:number,v:number,z:number)=>f.pos(r*Math.sin(a+v),halo+r*Math.cos(a+v),z)
    for(const s of sides)trim.iron.tri(s>0?brass:gilt,p(.22,s*.181,.468),p(.49,0,.552),p(l,0,.403))
  }
  outline(t,gilt,f,0,halo,.531,.331,.331,.062,18)
  dove(w,f,0,halo,.656,1.346,ivory)
  krock(w)
  allegories(w)
}

function table(w:Chapel){
  const {body,trim}=w
  const top=choirFloor+1.119
  body.wood.box(0x623921,f,0,choirFloor+.536,1.253,2.643,1.092,1.716)
  body.wood.box(0x84392a,f,0,choirFloor+.533,2.137,2.71,1.091,.077)
  body.get('whitewash').box(ivory,f,0,top,1.273,2.802,.097,1.889)
  for(const s of sides){
    const u=s*.971
    turnings(trim.iron,brass,f,u,1.871,[[top+.022,.174],[top+.103,.146],[top+.131,.081],[top+.233,.042],
      [top+.299,.094],[top+.374,.033],[top+.473,.069],[top+.604,.047],[top+.662,.138],[top+.744,.148]],12)
    trim.stone.post(cream,f.point(u,1.871),top+.732,top+1.351,.044,.042,10)
    trim.iron.box(brass,f,s*1.273,top-.533,2.188,.033,.929,.036)
  }
  trim.iron.box(gilt,f,0,top-.519,2.193,.064,.709,.043)
  trim.iron.box(gilt,f,0,top-.326,2.193,.413,.059,.046)
}

export function reredos(w:Chapel){
  retable(w)
  table(w)
  muller(w)
}
