import {along,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {mould,outline,pointed,sphere,tongue,turnings} from '../trinity/carving'
import {type Chapel,cream,cutArch,gable,grey,pier,plaster,rake} from '../latin/craft'
import {standing} from '../latin/drapery'
import {lettering} from '../latin/inscriptions'
import {leaf} from '../latin/openings'
import {composite} from '../latin/petriAltar'
import {Figure,Studio} from '../latin/studio'
import {ashlar,oil,red,shadow} from './lights'
import {base,outer,porch,porchDoor,side,step,westDoor,western} from './site'

const pale=0xdfc9a7,stone=0xc5ad8c,aged=0xa2886b,shade=0x8c755e
const oak=0x414538

export function dove(w:Chapel,f:Frame,x:number,h:number,n:number,k:number,c:number){
  const b=w.trim.stone
  const p=(u:number,a:number,d:number)=>f.pos(x+u*k,h+a*k,n+d*k)
  sphere(b,c,f,x,h,n+.066*k,.123*k,9,.207*k)
  sphere(b,c,f,x-.019*k,h-.164*k,n+.151*k,.087*k,9)
  b.tri(aged,p(-.061,-.171,.211),p(.049,-.179,.219),p(-.061,-.281,.309))
  for(const s of sides)for(let i=0;i<8;i++){
    const u=.431+.108*Math.sin(i*.429)
    const v=.322-.071*i
    const a=p(s*.069,.013,.047),d=p(s*u,v,.193),e=p(s*(u+.016),v-.083,.194)
    b.tri(c,a,d,e)
    rod(b,c,a,d,.018*k,5)
  }
}

function crown(w:Chapel,f:Frame,h:number,n:number,k:number){
  const b=w.trim.stone
  const p=(x:number,y:number,d=0)=>f.pos(x*k,h+y*k,n+d*k)
  rod(b,pale,p(-.274,0),p(.274,0),.049*k)
  rod(b,pale,p(-.321,.074),p(.321,.074),.036*k)
  for(const s of sides){
    const c=p(s*.264,.076)
    rod(b,pale,c,p(s*.361,.219),.043*k)
    for(const a of [.55,1]){
      const points:P[]=[[.361,.219],[.352,.291],[.285,.358],[.168,.371],[0,.293]]
      tongue(b,pale,f,0,h,n,points.map(([x,y])=>[x*k*s*a,y*k]),.027*k)
    }
  }
  sphere(b,cream,f,0,h+.407*k,n,.061*k,7)
  rod(b,pale,p(0,.448),p(0,.548),.021*k)
  rod(b,pale,p(-.064,.509),p(.064,.509),.018*k)
}

function leafPair(w:Chapel,f:Frame,r:number,d:number){
  const p=f.pos
  const head=pointed(f,0,2.833,r,r)
  for(const s of sides){
    const a=f.point(s*(r-.066),-d+.066),b=f.point(s*(r-.099),-.019)
    const left=s>0?along(a,b):along(b,a)
    leaf(w,left,Math.hypot(a[0]-b[0],a[1]-b[1])*.5,-.047,base,r-.059,2.607,oak,3)
    const u=s*(r+.099)
    w.body.stone.box(stone,f,u,1.574,.086,.291,2.784,.391)
    w.body.stone.box(pale,f,u,2.786,.108,.381,.13,.461)
  }
  mould(w.body.stone,pale,head,[[-.009,.014],[.017,.242],[.084,.296],[.097,.221],[.171,.214],[.241,-.037]],22)
  w.body.wood.box(oak,f,0,2.856,-d*.494,2*r,.126,.173)
  for(let i=0;i<16;i++){
    const a=head(i/8-1,.006,-d*.494),b=head((i+1)/8-1,.006,-d*.494)
    w.body.get('crownGlass').tri(0xb2aba4,p(0,2.832,-d*.494),a,b)
    if(i%2===0)rod(w.trim.wood,oak,p(0,2.832,-d*.494),a,.027,5)
  }
  sphere(w.trim.stone,pale,f,0,2.833+r,.233,.132,10,.218)
}

function westernDoor(w:Chapel){
  const f=side(western,-outer,-1,0),h=4.366
  const {body,trim}=w
  leafPair(w,f,westDoor,1.338)
  for(const s of sides){
    body.stone.box(aged,f,s*1.777,.463,.187,1.134,.932,.967)
    body.stone.box(stone,f,s*1.777,.915,.219,1.224,.162,1.071)
    for(const u of [1.507,2.061])composite(w,f,s*u,.362,1.005,h,.184,stone)
    body.stone.box(pale,f,s*1.796,h+.246,.23,1.198,.534,.966)
    turnings(trim.stone,stone,f,s*2.176,.298,[[h+.757,.134],[h+.811,.174],[h+.891,.078],
      [h+.966,.142],[h+1.123,.191],[h+1.212,.124],[h+1.268,.161],[h+1.381,0]],10)
  }
  body.stone.box(aged,f,0,h+.211,.196,4.421,.441,.601)
  course(body.stone,pale,f,-2.323,2.323,h,[[-.014,-.117],[.008,.651],[.094,.668],[.14,.521],[.393,.554],[.478,.693],[.527,.723],[.622,-.11]])
  gable(body,f,0,h+.663,.473,2.346,.923,stone,.645)
  dove(w,f,0,h+.958,.563,.855,cream)
}

function guards(w:Chapel,f:Frame){
  const studio=new Studio()
  for(const s of sides){
    const a=new Figure(studio,f,5.121,.827,s*1.696,.501,s*.192)
    standing(a,{
      lean:.018*s,lead:s,wrap:s,sash:.423,turn:.327*s,hair:'curls',beard:.611,inclination:.129,cloth:'belt',
      left:[[.279,1.196,.036],[.351,1.228,.179]],right:[[-.288,1.09,.064],[-.131,.949,.261]],
    })
    a.bar(pale,[.404,0,.117],[.339,2.127,.202],.023)
    a.oval(cream,[.34,2.081,.203],.062,.156,.064)
    a.oval(pale,[.013*s,1.72,-.016],.152,.089,.155)
  }
  studio.finish(w.fine,'Helliggeistes · drabanter',0x907659)
}

function cartouche(w:Chapel,f:Frame){
  const {body,trim}=w
  raised(body.stone,stone,f,0,6.177,.179,1.851,2.16,.311,.065)
  outline(trim.stone,aged,f,0,5.784,.511,.591,.657,.081,24)
  outline(trim.stone,pale,f,0,5.779,.562,.493,.588,.043,24)
  lettering(trim.stone,shade,f,0,5.587,.529,'C IV',.313,.842)
  crown(w,f,6.37,.584,1.199)
  for(const s of sides){
    const x=s*.975
    w.body.stone.box(aged,f,x,6.214,.379,.319,1.993,.346)
    sphere(trim.stone,stone,f,x,6.971,.542,.186,9,.233)
    for(let i=0;i<6;i++)sphere(trim.stone,pale,f,x+s*.017*Math.sin(i*1.2),5.664+i*.18,.581,.067,7,.131)
    const points:P[]=[[1.141,6.718],[1.358,6.407],[1.333,6.007],[1.137,5.864],[1.056,5.543],[1.243,5.273],[1.389,5.485],[1.291,5.631]]
    tongue(trim.stone,stone,f,0,0,.532,points.map(([x,y])=>[x*s,y]),.059)
  }
  body.stone.box(stone,f,0,7.227,.288,2.517,.221,.803)
  raised(body.stone,aged,f,0,7.686,.152,1.876,.812,.276,.083)
  dove(w,f,0,7.731,.476,1.091,pale)
  const arch=pointed(f,0,7.982,.881,.369)
  mould(body.stone,stone,arch,[[0,.346],[0,.544],[.112,.551],[.186,.383],[.201,-.01]],16)
  sphere(body.stone,pale,f,0,8.666,.224,.17,11)
  outline(trim.stone,stone,f,0,9.289,.296,.363,.497,.072)
  lettering(trim.stone,aged,f,0,9.162,.317,'C VI',.225,.583)
  crown(w,f,9.716,.301,.987)
  guards(w,f)
}

function mainDoor(w:Chapel){
  const {body,trim}=w
  const f=side(porch,step,-1,0),p=f.pos
  const b=body.get('render')
  const h=6.136,d=.947,wide=3.391
  cutArch(b,oil,f,0,base,porchDoor,2.833,h,0,-d)
  const deep=-step-outer
  for(const s of sides){
    pier(b,oil,f,Math.min(s*porchDoor,s*wide),Math.max(s*porchDoor,s*wide),-.153,h,-d*.5,d)
    b.box(oil,f,s*(wide-.334),h*.5,-deep*.5,.673,h,deep+.094)
    body.get('whitewash').box(plaster,f,s*(wide-.734),h*.5,-deep*.5,.141,h,deep+.114)
    body.stone.box(aged,f,s*1.693,.774,.236,.782,1.143,1.016)
    trim.stone.box(grey,f,s*1.693,.237,.217,.913,.284,1.064)
    trim.stone.box(pale,f,s*1.693,1.36,.213,.901,.187,1.103)
    composite(w,f,s*1.693,.419,1.449,4.411,.263,stone)
    body.stone.box(pale,f,s*1.696,4.783,.366,.914,.677,.989)
    const g:P[]=[[0,10.451],[.834,10.391],[1.019,9.831],[1.322,9.207],[1.924,9.118],
      [2.302,8.78],[2.233,8.237],[2.467,7.557],[2.874,7.187],[3.335,6.818],[wide,h]]
    for(let i=1;i<g.length;i++){
      const [x,y]=g[i-1],[u,v]=g[i]
      b.quad(oil,p(x*s,h-.023,.014),p(x*s,y,.014),p(u*s,v,.014),p(u*s,h-.023,.014))
      b.quad(shadow,p(x*s,y,.014),p(x*s,y,-.374),p(u*s,v,-.374),p(u*s,v,.014))
      rake(body.stone,stone,f,[x*s,y],[u*s,v],[[-.141,-.416],[-.113,.202],[.054,.211],[.123,.134],[.121,-.424]])
    }
    for(const [x,y,r] of [[.98,9.927,.133],[2.064,8.623,.241],[2.326,7.395,.16],[3.016,6.627,.242]]){
      outline(trim.stone,aged,f,s*x,y,.219,r,r,.078)
      sphere(trim.stone,stone,f,s*x,y,.224,r*.57,8)
    }
    const edge=wide*s
    body.roof.quad(red,p(edge,h+.037,.026),p(edge,h+.037,-deep),p(0,9.158,-deep),p(0,9.158,-.238),1.978,1.91)
    course(body.stone,ashlar,f,s<0?-wide-.086:2.324,s<0?-2.324:wide+.086,h,[[-.163,.031],[-.078,.174],[.082,.182],[.163,-.31]])
  }
  body.get('whitewash').box(plaster,f,0,h-.049,-deep*.5,2*wide-.051,.132,deep)
  body.stone.box(stone,f,0,4.742,.194,3.98,.668,.652)
  course(body.stone,pale,f,-2.137,2.137,4.482,[[-.071,-.119],[.006,.671],[.147,.676],[.176,.529],[.398,.538],[.509,.744],[.628,.746],[.683,.067]])
  lettering(trim.iron,shade,f,0,4.702,.557,'1620',.182,1.033)
  leafPair(w,f,porchDoor,d)
  cartouche(w,f)
}

export function portals(w:Chapel){
  westernDoor(w)
  mainDoor(w)
}
