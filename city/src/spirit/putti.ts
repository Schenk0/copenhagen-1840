import {type V} from '../geometry'
import {sides} from '../mason'
import {cream,Figure,linen,white} from '../latin/studio'
import {gilt} from '../latin/craft'
import {tau} from './site'

function face(a:Figure,[x,y,z]:V,k:number){
  const spot=(u:number,h:number,n:number,r:number,t:number,d:number,c=cream)=>
    a.oval(c,[x+k*u,y+k*h,z+k*n],k*r,k*t,k*d,7)
  spot(0,0,0,.112,.129,.114,white)
  spot(0,-.021,.096,.022,.031,.048,white)
  spot(.007,.061,-.024,.12,.081,.116)
  for(const s of sides){
    spot(s*.044,.006,.105,.032,.016,.017)
    spot(s*.107,-.023,.008,.021,.027,.014)
    spot(s*.091,.025,-.054,.047,.046,.054)
  }
  for(let j=0;j<7;j++){
    const t=j*tau/7
    spot(.088*Math.sin(t),.086+.024*Math.sin(t*2),.097*Math.cos(t),.043,.038,.036)
  }
}

function wing(a:Figure,s:number,h:number){
  const shoulder:V=[.131*s,h,-.073]
  for(let j=0;j<5;j++){
    const u=j/5
    const base:V=[s*.114,h+.094-.124*u,-.161]
    const tip:V=[s*(.473-.091*u),h+.373-.433*u,-.174]
    a.triangle(cream,shoulder,[tip[0]-.067*s,tip[1]-.103,tip[2]-.033],tip)
    a.bar(linen,base,tip,.064,.013,5)
  }
}

// Small gilt or limewood carvings, with a lowered knee for figures seated
// on an edge. Coordinates are normalized to a one-metre carved figure.
export function putto(a:Figure,seated:boolean,raised:number,winged=true){
  if(winged)for(const s of sides)wing(a,s,.669)
  a.rings(linen,[[0,.401,0,.137,.109],[0,.512,0,.156,.136],[0,.625,0,.135,.12],
    [0,.737,0,.146,.114],[0,.78,0,.065,.067],[0,.863,0,.069,.061]],8)
  for(const s of sides){
    const q=s===raised
    const k=seated?.377:.236,n=seated?.257:.048
    const foot:V=[s*.108,k-.166,n+(q?.061:-.031)]
    a.curve(white,[[s*.069,.434,0,.093],[s*.114,k,n,.069],[s*.108,k-.087,n-.032,.058],[...foot,.04]])
    a.oval(linen,[foot[0],foot[1]-.027,foot[2]+.031],.053,.033,.081,6)
    const hand:V=[s*(q?.279:.379),q?1.013:.613,.121]
    a.curve(white,[[s*.114,.703,.002,.071],[s*.259,q?.807:.581,.039,.043],[...hand,.034]])
    a.oval(white,hand,.041,.049,.043,6)
  }
  a.rings(linen,[[0,.341,0,.181,.166],[0,.421,0,.19,.175],[0,.529,0,.148,.136],[0,.545,0,.151,.124]],9,
    ([x,y,z],t,i)=>[x,y+Math.sin(t)*.077*(1-i*.213),z+Math.cos(t*3)*.016])
  face(a,[.023*raised,.902,.066],1.21)
}

export function saint(a:Figure,t:number){
  const lean=t*.043
  a.rings(linen,[[0,.011,0,.189,.166],[lean,.258,.026,.148,.104],
    [lean,.477,0,.119,.099],[0,.596,0,.127,.1],[0,.734,0,.16,.106],[0,.783,0,.077,.073],[0,.854,0,.052,.054]],14,
    ([x,y,z],q,i)=>[x+Math.cos(q*7)*.018*(1-i/8),y,z+Math.sin(q*7)*.027*(1-i/8)])
  face(a,[-lean*.5,.899,.018],.789)
  for(const s of sides){
    const h=(s===t?.672:.461)
    a.curve(cream,[[s*.111,.712,0,.069],[s*.166,.559,.046,.059],[s*.131,h,.171,.037]])
    a.oval(white,[s*.131,h,.171],.036,.042,.026,6)
  }
  a.curve(white,[[t*.167,.649,-.018,.034],[-t*.109,.55,.09,.037],[-t*.171,.322,.042,.044],[-t*.111,.094,.123,.068]])
  if(t>0){
    a.bar(gilt,[.139,.143,.152],[.172,1.083,.183],.014)
    a.bar(gilt,[.063,.939,.167],[.297,.942,.184],.014)
  }else{
    a.bar(linen,[-.186,.698,.161],[.022,.605,.183],.058,.061,4)
  }
}
