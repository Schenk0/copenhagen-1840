import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {face,path,pt} from '../frelsers/site'
import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {Works} from '../rasphus/building'
import {groundContact} from '../traffic'
import {prop} from '../world'
import {finish,hemp,iron,oak,spar} from './joinery'
import {conradi,wilder} from './site'

const {PI,atan2,cos,sin}=Math
const heading=(f:Frame)=>atan2(f.dz,f.dx)
const staves=[0x754a32,0x96693f,0x805939,0x795338,0x845d39,0x967249]
const linen=[0xab9475,0xb5a98e,0x9c876c,0x967258,0x9d8b72]

function cargoFoot(f:Frame,width:number,depth:number){
  prop(rectangle(f,0,0,width,depth))
  groundContact(f.point(0,0),heading(f),width,depth,.863)
}

// Coopered barrels with a bilge broad enough for rolling. Lying lengths
// of deal keep the heads of a second layer off the projecting chimes.
function trainOil(w:Works,f:Frame,cols:number,rows:number,tiers=1){
  const rand=random(f.z*843.31)
  const width=cols*.908,depth=rows*.907
  cargoFoot(f,width,depth)
  const u=w.main.wood,m=w.joinery.iron
  for(let k=0;k<tiers;k++){
    const y=k*1.092
    if(k){
      for(const s of sides)for(let i=0;i<rows;i++){
        const d=(i+.5)*.907-depth*.5+.192*s
        u.box(spar,f,0,y-.042,d,width,.087,.154)
      }
    }
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      if(k>0&&i===cols-1&&j===0)continue
      const x=(i+.5)*.908-width*.5+.022*(rand()-.5)
      const n=(j+.5)*.907-depth*.5+.026*(rand()-.5)
      const a=f.point(x,n),r=.344+.027*rand(),mid=.431+.014*rand()
      const c=staves[Math.floor(staves.length*rand())]
      u.post(c,a,y+.003,y+.486,r,mid,12)
      u.post(c,a,y+.485,y+1.01,mid,r,12)
      for(const v of [.047,.211,.788,.947]){
        const b=r+.008+(mid-r)*2*Math.min(v,1-v)
        const d=(r-mid)*.045*(v>.5?1:-1)
        m.post(iron,a,y+v-.019,y+v+.027,b-d,b+d,12)
      }
      w.trim.wood.post(0x9b7752,a,y+1.007,y+1.018,r-.032,r-.035,12)
      w.trim.wood.post(oak,f.point(x+.154,n-.04),y+1.011,y+1.04,.031,.034,8)
    }
  }
}

function bales(w:Works,cloth:MarketCloth,f:Frame,cols:number,rows:number,tiers:number){
  const width=cols*1.528,depth=rows*.917
  cargoFoot(f,width,depth)
  for(const z of [-1,0,1])w.main.wood.box(oak,f,0,.076,z*depth*.374,width,.131,.176)
  const rng=random(f.x*1478),p=f.pos
  for(let k=0;k<tiers;k++)for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    if(i===cols-1&&k===tiers-1&&cols>2&&rng()>.44)continue
    const x=(i+.5)*1.528-width*.5,n=(j+.5)*.917-depth*.5
    const h=.488,y=.134+k*.491
    const colour=linen[Math.floor(rng()*linen.length)]
    const cord=0x5b4129
    const l=1.413+rng()*.068,r=.789+.071*rng()
    const phase=rng()*6
    // A stitched, rounded bundle with two indentations beneath the ropes.
    const corners=[[-.5,.154],[-.389,.023],[.387,.006],[.5,.113],[.5,.857],[.371,.971],
      [.212,1],[-.174,.997],[-.396,.953],[-.5,.818],[-.5,.154]]
    const section=(u:number,a:number,d:number)=>{
      const xx=l*(u-.5),squash=.072*cos(PI*3*(u-.5))**8
      const crease=sin(u*8.367+phase+5.199*d)*.026
      return p(x+xx+crease*.61,y+h*(d+crease-squash*d),n+r*a*(1+crease-squash))
    }
    const fabric={field:colour,trim:colour,braid:0}
    cloth.patch(14,10,l,fabric,(u,v)=>{
      const [a,d]=corners[Math.round(v*10)]
      return {p:section(u,a,d),grain:[u*l,v*2.356],slack:0,hem:.038}
    })
    for(const s of sides){
      const x0=x+s*l*.491
      w.main.get('render').box(colour,f,x0,y+.23,n,.052,.418,r*.865)
      const v=.5+s*.333
      for(let a=3;a<9;a++){
        const [i,h]=corners[a],[j,d]=corners[a+1]
        rod(w.joinery.wood,cord,section(v,i*1.029,h*1.024),section(v,j*1.029,d*1.024),.014,5)
      }
    }
    rod(w.joinery.wood,hemp,p(x-l*.49,y+h,n-.079),p(x+l*.49,y+h,n-.042),.014,5)
  }
}

function crates(g:Frame){
  const lay=stand(g),at=dress(g)
  for(const s of sides){
    lay('case',s*.477,.25,.053*s)
    lay('case',s*.471,-.231,.052*s)
    at('case',s*.47,.362,.069,.076*s)
  }
  lay('chest',1.531,.081,.075)
  at('sack',1.671,.489,.059,-.57)
  lay('cask',-1.446,.149,-.111)
  lay('cask',-1.492,-.794,-.463)
  lay('bundle',-.667,-.593,.684)
}

function stevedores(f:Frame,u:number,n:number){
  const p=f.point
  onDuty(p(u,n),p(u+1.102,n+.713),4,'talk')
  onDuty(p(u+1.016,n+.768),p(u,n),2,'wait')
}

function loading(w:Works,cloth:MarketCloth){
  const a=wilder.face
  const lift=wilder.w*3.5/16
  const put=stand(a)
  put('cask',lift+1.41,1.336,.168)
  put('cask',lift+2.023,1.949,.621)
  put('cask',lift+2.463,1.048,.984)
  onDuty(a.point(lift-1.43,1.768),a.point(lift,1.621),4,'watch')
  stevedores(a,6.176,2.482)
  trainOil(w,face(322.529,293.142,326.112,315.039),7,3,2)
  trainOil(w,face(324.297,304.752,327.718,322.637),5,2)
  const wagon=face(318.171,277.881,316.013,264.621)
  barrow(wagon.point(0,0),heading(wagon),'cargo')
  crates(face(310.374,295.444,313.568,313.387))
  crates(face(326.855,316.016,330.899,329.731))
  put('roundwood',51.671,1.457,-.033)
  put('deals',55.661,1.246,-.149)
  put('hawser',48.986,1.243,.344)
  bales(w,cloth,face(318.111,261.942,332.753,259.711),5,3,2)
  bales(w,cloth,face(325.491,260.873,342.211,257.719),3,3,3)
  const deals=stand(face(292.771,274.953,312.981,271.132))
  deals('deals',0,0,.028,1.343)
  deals('deals',.574,-2.047,-.045,1.143)
  deals('cask',3.238,.451,.475)
  deals('cask',3.624,-.542,.327)
  deals('hawser',4.756,.131,.196,.935)
  stevedores(face(297.712,273.135,302.432,272.003),0,0)
}

function middlePier(w:Works,cloth:MarketCloth){
  trainOil(w,face(385.422,303.118,388.316,327.212),9,4,2)
  trainOil(w,face(388.467,316.313,390.529,329.124),8,3,1)
  bales(w,cloth,face(370.894,307.421,373.531,319.126),3,3,2)
  bales(w,cloth,face(368.721,291.623,373.171,325.212),5,4,3)
  bales(w,cloth,face(368.073,280.253,373.171,325.212),5,4,2)
  const g=face(389.277,265.114,391.461,285.246)
  const yard=stand(g)
  yard('deals',0,0,-.071,1.422)
  yard('roundwood',.189,2.622,.042,1.315)
  yard('lumber',4.813,.311,.117,1.093)
  yard('roundwood',4.941,2.848,-.041,1.041)
  yard('hawser',7.23,1.624,.167)
  stevedores(g,9.117,1.281)
  crates(face(377.874,250.985,380.472,263.556))
  crates(face(393.249,319.714,396.151,327.439))
  trainOil(w,face(374.812,188.051,399.889,189.457),9,4,1)
  trainOil(w,face(388.315,188.771,399.889,189.671),10,4,2)
  bales(w,cloth,face(398.431,189.822,421.823,191.677),4,2,2)
  bales(w,cloth,face(406.221,190.652,421.823,191.677),4,2,3)
  const g2=face(376.288,208.512,385.722,217.178)
  barrow(g2.point(0,0),heading(g2),'cargo')
  crates(face(373.716,208.095,376.778,221.681))
  stevedores(g2,1.43,1.878)
}

function company(w:Works,cloth:MarketCloth){
  const f=conradi.face
  const x=conradi.w*1.5/23
  const put=stand(f)
  for(const [a,d] of [[-1.44,.946],[-2.261,.986],[-1.631,1.887],[-2.512,1.939]])put('cask',x+a,d,.232*d)
  onDuty(f.point(x+1.522,1.471),f.point(x,1.625),4,'watch')
  put('hawser',x+2.94,1.577,.211)
  trainOil(w,face(476.517,237.759,478.555,266.754),10,3,2)
  trainOil(w,face(479.14,261.792,481.278,291.394),6,2)
  trainOil(w,face(480.342,275.011,482.617,293.418),11,3,2)
  crates(face(479.926,268.183,481.278,291.394))
  crates(face(482.419,294.329,484.753,312.764))
  stevedores(f,33.628,2.513)
  bales(w,cloth,face(465.013,203.254,483.388,204.727),4,3,2)
  bales(w,cloth,face(473.431,203.763,492.16,205.462),4,3,3)
  bales(w,cloth,face(481.188,204.352,492.16,205.462),3,3,2)
  const wagon=face(453.653,209.212,444.021,209.733)
  const cart=marketCart(wagon.point(0,0),heading(wagon),2,'bundles')
  onDuty(cart.point(-1.833,-.167),cart.point(-.97,.059),3,'tend')
  crates(face(457.872,207.917,465.617,206.783))
  const line=face(459.483,215.772,440.393,220.524)
  const load=stand(line)
  load('hawser',0,0,.022)
  load('cask',1.358,-.083,.113)
  load('cask',2.176,.139,.174)
  load('deals',3.641,1.702,-.039)
  load('case',3.128,.014,.101)
  stevedores(line,6.556,.774)
  const timber=stand(face(534.416,278.912,541.231,243.113))
  timber('deals',-6.731,-2.782,.075,1.416)
  timber('roundwood',0,-2.436,-.062,1.673)
  timber('deals',.621,.173,-.113,1.367)
  timber('lumber',1.319,2.432,.033,1.263)
  trainOil(w,face(542.942,238.732,539.043,282.311),10,4,2)
  trainOil(w,face(548.473,239.117,544.591,274.272),10,4,1)
  trainOil(w,face(501.584,301.641,500.447,278.481),6,3,1)
  trainOil(w,face(526.914,231.728,533.756,233.141),9,4,2)
}

function crossings(){
  promenade(path([297.018,266.943],[307.62,266.222],[314.88,281.016],[318.286,304.924],
    [322.982,324.621],[324.654,323.927],[320.23,302.715],[316.171,285.119],[311.492,265.338],
    [296.461,264.251],[283.171,266.863],[281.147,269.541]),137.34,[
    {at:7.422,clothes:[3]},{at:37.442,clothes:[4]},{at:68.812,clothes:[5,2],pause:[114,3.763]},{at:102.166,clothes:[8]},
  ])
  errands(path([379.131,232.324],[380.991,254.088],[383.471,282.341],[385.324,288.385],
    [385.076,276.237],[383.81,251.881],[381.817,230.215],[376.127,219.371],[374.181,221.675],[374.316,230.213]),
    [4,3,4],1.137,[0])
  errands(path([444.271,212.755],[462.829,212.361],[468.752,227.726],[470.636,253.712],
    [473.133,277.319],[475.512,271.716],[472.225,247.915],[470.814,220.131],[463.228,210.532],
    [457.123,210.928],[449.111,212.214],[432.131,213.212],[431.47,215.076]),[3,4,2,8,4],1.231,[0])
  errands(path([505.721,228.776],[508.641,218.363],[493.112,211.751],[475.479,212.338],[471.47,209.725],
    [481.819,208.897],[502.256,209.421],[516.842,216.126],[517.753,226.451],[512.256,234.167]),[4,3],1.172)
}

export function cargo(parent:Group){
  for(const [place,x,n] of [[loading,317,281],[middlePier,381,251],[company,499,235]] as const){
    const w=new Works(),cloth=new MarketCloth()
    place(w,cloth)
    cloth.mesh(w.main.group)
    finish(parent,w,'Ladning',pt(x,n))
  }
  crossings()
}
