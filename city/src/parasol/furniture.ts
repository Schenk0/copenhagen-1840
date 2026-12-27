import {frame,type P} from '../geometry'
import {sides,type Work} from '../mason'
import {raised,rod} from '../moulding'
import {brass} from '../nyhavn/lodging/joinery'
import {turnings} from '../trinity/carving'
import {axis,floor,point,pos} from './plan'

const oak=0x9f653a,mahogany=0x713720,walnut=0x492519,honey=0xd6a457
const ebon=0x24201e,bone=0xf5ebca
export const desk={x:2.17,d:.853,y:floor+.965}

// A writing surface pulled forward below two ranks of small drawers.
// Use the same height and inkstand offset as the character's quill.
function bureau({wood,iron}:Work){
  const {x,y}=desk
  const f=frame(point(x,.451),-axis.dx,-axis.dz)
  wood.box(walnut,f,0,floor+.492,.244,1.533,.786,.478)
  for(const s of sides){
    for(const n of [.099,.425])wood.post(walnut,f.point(.673*s,n),floor,floor+.147,.058,.084,8)
    wood.box(mahogany,f,s*.763,floor+.48,.267,.082,.828,.515)
    for(const v of [.158,.816])iron.box(brass,f,s*.764,floor+v,.517,.077,.046,.026)
  }
  for(let i=0;i<3;i++){
    const h=floor+.256+i*.243
    raised(wood,mahogany,f,0,h,.474,1.436,.229,.048,.012)
    for(const s of sides){
      const u=s*.514
      rod(iron,brass,f.pos(u,h,.523),f.pos(u,h,.564),.022,8)
      rod(iron,brass,f.pos(u-.061,h,.563),f.pos(u+.061,h,.563),.011)
    }
  }
  wood.box(mahogany,f,0,y-.06,.267,1.604,.075,.531)
  wood.box(oak,f,0,y-.015,.372,1.532,.03,.644)
  wood.box(walnut,f,0,y+.151,.066,1.451,.308,.132)
  for(const s of sides)for(let k=0;k<2;k++){
    const u=s*(.165+.348*k)
    for(let i=0;i<2;i++){
      const h=y+.078+i*.143
      raised(wood,mahogany,f,u,h,.129,.327,.134,.034,.009)
      rod(iron,brass,f.pos(u,h,.161),f.pos(u,h,.193),.017,7)
    }
  }
  wood.box(oak,f,0,y+.315,.094,1.512,.044,.213)
}

// Six octaves, one pedal and a mahogany case on turned feet, following
// the dimensions of the Marschall taffelklaver in the museum catalogue.
function piano(work:Work){
  const {wood,iron}=work
  const f=frame(point(1.463,5.511),axis.dx,axis.dz)
  const p=(u:number,h:number,n:number)=>f.pos(u,floor+h,n)
  const leg:P[]=[[.034,.032],[.074,.042],[.091,.033],[.434,.046],[.509,.057],
    [.531,.063],[.548,.061],[.59,.044],[.649,.058]]
  for(const s of sides)for(const e of sides){
    const u=s*.717,n=e*.266
    const base=f.point(u,n)
    turnings(wood,mahogany,f,u,n,leg.map(([y,r])=>[floor+y,r]),8)
    for(const y of [.037,.554]){
      iron.post(brass,base,floor+y-.029,floor+y+.008,.042,.042,8)
    }
  }
  wood.box(mahogany,f,0,floor+.665,0,1.63,.151,.69)
  wood.box(walnut,f,0,floor+.747,.002,1.556,.029,.677)
  wood.box(mahogany,f,0,floor+.787,-.095,1.626,.117,.496)
  wood.box(oak,f,0,floor+.856,-.093,1.642,.028,.525)
  for(const s of sides){
    const u=s*.657
    wood.box(mahogany,f,u,floor+.784,.229,.304,.136,.219)
    iron.box(brass,f,u,floor+.789,.338,.186,.033,.011)
    for(const v of [.645,.702])iron.box(brass,f,0,floor+v,.348,1.589,.008,.01)
    rod(wood,mahogany,p(.157*s,.612,.209),p(.049*s,.082,.273),.026,7)
    rod(iron,brass,p(.046*s,.6,.205),p(.028*s,.141,.227),.006)
  }
  wood.box(walnut,f,0,floor+.071,.252,.189,.066,.136)
  iron.box(honey,f,0,floor+.076,.34,.044,.027,.169)
  const keys=work.get('chips')
  for(let i=0;i<43;i++){
    const u=(21-i)*.023
    keys.box(i%11?bone:0xe8d8ae,f,u,floor+.773,.243,.0219,.024,.193)
    if(i<42&&i%7!==3&&i%7!==6)keys.box(ebon,f,u-.0115,floor+.798,.203,.014,.026,.114)
  }
  iron.box(honey,f,0,floor+.821,.156,.151,.039,.01)
}

function stove(work:Work){
  const {iron,stone}=work
  const x=3.462,d=5.52
  const coat=0x444440,foot=point(x,d)
  stone.box(0x907c64,axis,x,floor+.019,-d,.735,.039,.812)
  for(const s of sides)for(const t of sides){
    const u=point(x+.147*s,d+.151*t)
    iron.post(ebon,u,floor+.031,floor+.216,.032,.04,6)
  }
  const body:P[]=[[.168,.211],[.204,.269],[.241,.269],[.305,.223],[1.33,.217],
    [1.357,.249],[1.392,.224],[1.458,.224],[1.493,.272],[1.553,.231],[1.629,.061],[1.649,0]]
  turnings(iron,coat,axis,x,-d,body.map(([h,r])=>[floor+h,r]),16)
  for(const y of [.241,.609,1.378,1.481])iron.post(0x977342,foot,floor+y,floor+y+.014,.239,.237,16)
  raised(iron,ebon,axis,x,floor+.465,-d+.198,.225,.238,.052,.016)
  iron.box(brass,axis,x+.064,floor+.494,-d+.266,.106,.017,.024)
  iron.post(ebon,foot,floor+1.543,floor+2.063,.068,.068,10)
  rod(iron,ebon,pos(x,floor+1.997,d),pos(x,floor+1.997,5.938),.067,10)
}

function teaTable({wood}:Work){
  const x=5.844,n=-3.691
  const leg:P[]=[[.058,.064],[.128,.104],[.216,.061],[.537,.047],[.63,.114],[.753,.071]]
  turnings(wood,mahogany,axis,x,n,leg.map(([h,r])=>[floor+h,r]),10)
  for(let i=0;i<3;i++){
    const a=2*Math.PI*i/3
    rod(wood,mahogany,axis.pos(x,floor+.127,n),axis.pos(x+.263*Math.cos(a),floor+.035,n+.263*Math.sin(a)),.039)
  }
  wood.post(walnut,point(x,-n),floor+.714,floor+.763,.289,.318,16)
  wood.post(oak,point(x,-n),floor+.754,floor+.792,.334,.333,24)
}

export function fittings(work:Work){
  bureau(work)
  piano(work)
  stove(work)
  teaTable(work)
}
