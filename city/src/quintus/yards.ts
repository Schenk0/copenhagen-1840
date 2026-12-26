import {barrow} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {along,frame,type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {rectangle} from '../holmen/yard/plan'
import {windlass} from '../holmen/yard/winch'
import {shrubs} from '../latin/planting'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {carriage} from '../orlog/christian'
import {at,parade,park} from '../orlog/site'
import {stand} from '../placement'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import {spread} from '../wilders/earth'
import {tree} from '../wilders/timber'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {guard} from './battery'
import {meadow,point,spit,stock} from './site'

const tar=0x493728,pine=0x805939,rope=0xa2855a
const heading=(f:Frame)=>Math.atan2(f.dz,f.dx)
function base(f:Frame,x:number,n:number,w:number,d:number){
  prop(rectangle(f,x-w/2,x+w/2,n-d/2,n+d/2))
  groundContact(f.point(x,n),heading(f),w,d,.613)
}

// Temporary sheers tip towards the basin, with two pairs of stays and
// a pair of purchases holding the heavy balk just above the landing.
function sheers(w:YardWork,f:Frame,span:number){
  const b=w.body.wood,p=f.pos
  const head=9.14*span
  for(const s of sides){
    const u=3.303*s
    base(f,u,0,.873,1.678)
    b.box(0x513b2b,f,u,.163,0,.841,.361,1.692)
    rod(b,pine,p(u,.044,.21),p(-.34*s,head+.538,-2.14+s*.184),.211,10)
    rod(b,rope,p(.107*s,head-.117,-1.993),p(s*4.77,.267,5.435),.038)
    rod(b,tar,p(.107*s,head-.391,-1.876),p(s*4.77,.251,5.461),.026)
    b.post(tar,f.point(s*4.77,5.461),-.078,.691,.164)
    base(f,s*4.77,5.461,.296,.296)
    for(const v of sides){
      const offset=s*.247+v*.046
      rod(b,rope,p(offset,head-.766,-2.014),p(offset,4.17,-2.014),.033)
    }
    for(const y of [head-.83,4.098]){
      sphere(w.body.wood,tar,f,s*.247,y,-2.014,.197,9,.292)
      rod(w.trim.iron,0x382e26,p(s*.247,y,-1.846),p(s*.247,y,-2.205),.078)
    }
    rod(b,rope,p(s*.247,3.966,-2.018),p(2.346*s,2.516,-2.065),.043)
    ring(w.trim.wood,rope,at(f,2.346*s,-2.065,Math.PI*.5),0,2.208,0,.337,.044)
  }
  for(let i=0;i<6;i++)rod(w.trim.wood,rope,p(0,head-.65+i*.093,-2.449),p(0,head-.65+i*.093,-1.558),.43,10)
  tree(b,0x946943,f,-5.391,5.662,-2.063,2.208,.327)
  rod(b,rope,p(.138,head-.456,-1.88),p(.103,1.253,3.874),.044)
  windlass(w,f,3.871)
  base(f,0,3.828,3.032,1.358)
  onDuty(f.point(1.433,5.064),f.point(1.29,3.92),3,'tend')
  onDuty(f.point(-1.788,4.802),f.point(-1.29,3.92),3,'watch')
  stand(f)('cask',-2.877,1.964)
  dress(f)('hawser',-2.926,.897,1.964,.217,.913)
  groundContact(f.point(0,-2.061),heading(f),10.85,.371,.244)
}

function beams(w:YardWork,f:Frame,width:number,rows:number){
  const r=random(Math.round(f.x*13.583+f.z))
  const b=w.body.wood
  for(const s of sides)b.box(tar,f,s*width*.346,.142,0,.439,.319,rows*.597)
  for(let j=0;j<rows;j++){
    const n=(j-rows*.5+.5)*.568
    tree(b,j%2?pine:0x9a7046,f,-width/2-r(),width/2+r(),n,.542,.279)
    if(j&&r()>.308)tree(b,0x715235,f,-width/2-r(),width/2+r(),n-.284,.973,.278)
  }
  base(f,0,0,width+.762,.581*rows)
}

function timberGang(w:YardWork,f:Frame){
  const cover=new MarketCloth()
  for(const u of [-4.31,4.31]){
    for(const s of sides){
      const p=1.992*s
      w.body.wood.post(tar,f.point(u,p),-.118,2.822+p*.213,.096)
      base(f,u,p,.198,.198)
    }
    beam(w.body.wood,pine,f.pos(u,2.364,-2.149),f.pos(u,3.24,2.149),.127,.106)
  }
  cover.patch(22,9,8.739,{field:0xd9c298,trim:0x833e28,braid:1},(u,v)=>{
    const y=2.312+v*.973-.413*Math.sin(u*Math.PI)-.092*Math.sin(v*11.+u*12)
    return {p:f.pos((u-.5)*8.739,y,(v-.5)*4.69),grain:[u*8.739,v*4.69],slack:.322,hem:4.69*v}
  })
  cover.mesh(w.body.group)
  const put=stand(f),set=dress(f)
  put('table',-1,0)
  set('board',-1,.814,0)
  set('saw',-1,.863,0,.163)
  put('cask',-2.246,.173)
  put('pail',-3.097,.293)
  put('roundwood',1.588,-.839)
  set('hawser',2.231,.012,.888)
  put('lumber',0,-4.657,.043)
  onDuty(f.point(-1.054,.729),f.point(-1,0),3,'tend')
  onDuty(f.point(-1.619,1.872),f.point(-1,.667),4,'talk')
  onDuty(f.point(1.533,-1.886),f.point(1.303,-.844),3,'stoop')
  spread(w.body.group,'Arbejdsgang',f,-10,-9,11,10,[[0,-2,7,3],[2,1,6,3]])
}

function ordnance(w:YardWork,f:Frame){
  for(const n of [-6.732,-3.366,0,3.366,6.732]){
    carriage(w,at(f,0,n))
    base(f,.06,n,2.676,1.522)
  }
  onDuty(f.point(-1.968,0),f.point(0,0),13,'watch')
  onDuty(f.point(-2.87,.468),f.point(-1.909,0),4,'talk')
  stand(f)('case',-2.562,2.048)
  barrow(f.point(-3.728,-3.183),heading(f)+1.62,'empty')
}

export function nyholm(w:YardWork){
  const edge=along([1879,-818],[1794,-1120])
  sheers(w,at(edge,28.432,4.803),1)
  beams(w,at(edge,48.575,5.747),17,6)
  beams(w,at(edge,37.28,13.479),12,4)
  timberGang(w,at(edge,61.242,11.337))
  spread(w.body.group,'Tømmer',edge,17,1,21,10,[[35,8,19,6],[24,4,8,3]])
  marketCart([1824,-848],-.173,4,'tubs')
  barrow([1839,-850],-.81,'cargo')
  const tail=along([1672,-791],[1879,-818])
  timberGang(w,at(tail,152,8.878))
  for(const x of [72,99,126])beams(w,at(tail,x,6.112),21,5)
  for(const x of [105,167,196,226,257,281]){
    const f=at(edge,x,1.321)
    beams(w,f,x<204?15:8,3)
    const p=f.point(-1,1.841)
    if(x===167||x===257)onDuty(p,f.point(.692,0),3,'stoop')
  }
  guard(w,at(edge,125,16.217,Math.PI*.851))
  marketCart([1814,-872],1.627,1,'bundles')
  errands([[1811,-930],[1810,-867],[1817,-844],[1836,-842],[1848,-838],[1854,-829],
    [1831,-826],[1773,-813],[1754,-812],[1722,-807],[1727,-814],[1760,-819],[1801,-835],[1807,-858],[1806,-912],[1803,-951]],
    [3,4,3,7,3,12,3,4],1.195,[2,6])
  const pillars=shrubs(w.trim,edge,852)
  pillars.row(65,13,74,14,1.031,2.91)
  pillars.row(83,7,91,9,1.244,3.117)
  pillars.finish()
}

export function sixtus(w:YardWork){
  for(const u of [34,58,87,107,130])beams(w,at(point,u,-6),17,6)
  timberGang(w,at(point,132,-17,Math.PI))
  timberGang(w,at(point,74,-15,Math.PI))
  marketCart([1743,-1300],1.211,0,'tubs')
  barrow([1761,-1228],-.633,'cargo')
  guard(w,at(point,16,-14,Math.PI))
  beams(w,frame([1781,-1227],1,0),13,6)
  errands([[1724,-1344],[1736,-1331],[1740,-1303],[1749,-1277],[1752,-1261],[1743,-1266],
    [1727,-1286],[1690,-1292],[1694,-1277],[1709,-1273],[1734,-1280],[1737,-1321],[1721,-1353]],
    [3,4,3,12,3],1.132,[2,4])
}

export function timberIsland(w:YardWork){
  sheers(w,at(stock,215,-4.38,Math.PI),.837)
  timberGang(w,at(stock,232,-18.48,Math.PI))
  for(const u of [68,104,136,177,200,242,270,312])beams(w,at(stock,u,-3.195),u===200?8:18,4)
  ordnance(w,at(park,58,-339,Math.PI))
  barrow(parade(72,288),1.01,'cargo')
  marketCart(parade(81,299),.182,1,'tubs')
  spread(w.body.group,'Ved kanalen',meadow(stock),180,-25,41,13,[[217,-6,32,5],[230,-11,11,12]])
  timberGang(w,at(park,24,-400))
  beams(w,at(park,4,-417),31,5)
  guard(w,at(park,-74,-390))
  errands([[76,175],[76,201],[79,246],[76,309],[81,337],[76,382],[54,415],[34,412],
    [38,398],[65,388],[70,347],[68,278],[69,234],[71,184]]
    .map(([u,d])=>parade(u,d)),[3,12,4,3,3,13,4,3],1.164,[3,7])
}

export function tip(w:YardWork){
  sheers(w,at(spit,48.327,4.317),1.129)
  timberGang(w,at(spit,37.118,19.713))
  marketCart(spit.point(34,5.327),heading(spit)-.151,2,'bundles')
  for(const x of [19,69,87])beams(w,at(spit,x,3.022),14,4)
  for(const u of [35,53,71,94])beams(w,at(spit,u,30.117),13,5)
  ordnance(w,at(spit,81,48,.078))
  timberGang(w,at(park,-184,-219))
  beams(w,at(park,-146,-222),18,5)
  beams(w,at(park,-239,-289,1.571),34,6)
  guard(w,at(park,-202,-242,-1.371))
  spread(w.body.group,'Pynten',spit,15,0,38,12,[[45,6,18,6],[37,14,11,8],[73,7,26,4]])
  const brush=shrubs(w.trim,spit,6112)
  brush.row(15,27,25,24,.834,2.714)
  brush.row(69,16,76,15,1.232,3.338)
  brush.finish()
  errands([[1490,209],[1508,211],[1539,209],[1562,211],[1582,204],[1582,183],
    [1536,184],[1516,177],[1490,116],[1463,76],[1450,72],[1463,105],[1476,139]],
    [3,13,3,3,4,12,3,4],1.131,[2,6])
}

export function frederik(w:YardWork){
  timberGang(w,frame([1638,-519],.38,-.925))
  ordnance(w,frame([1696,-505],.382,-.924))
  timberGang(w,frame([1557,-389],.38,-.925))
  marketCart([1647,-453],.312,3,'tubs')
  beams(w,frame([1651,-383],.38,-.925),16,6)
  beams(w,frame([1648,-628],.38,-.925),21,4)
  barrow([1601,-561],1.266,'cargo')
  errands([[1632,-618],[1678,-588],[1699,-541],[1711,-498],[1693,-480],[1666,-476],
    [1646,-527],[1563,-526],[1594,-567],[1603,-602]],[3,4,3,13,3,3,4],1.177,[0,4])
}
