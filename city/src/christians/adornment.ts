import {type V} from '../geometry'
import {type Chapel,ivory,plaster,shadow} from '../latin/craft'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {outline,sphere,tongue} from '../trinity/carving'
import {at,axis,back,balcony,ceiling,floor,front,frontDoor,inside,porch,side,sill,stair,tau} from './site'
import {dove,marble} from './gallery'
import {lead,olive} from './lights'

function ceilingEye(w:Chapel){
  const {body,trim}=w
  const p=(a:number,r:number,d:number)=>at(r*Math.sin(a),ceiling-d,r*Math.cos(a))
  for(let i=0;i<76;i++){
    const a=tau*i/76,len=2.197+(i%4===0?.621:0)+.16*Math.sin(a*7)
    const b=p(a,.941,.114),tip=p(a,len,.057)
    for(const s of sides)trim.stone.quad(ivory,b,p(a+s*.039,.913,.003),p(a+s*.014,len-.043,.005),tip)
    if(i%3===0)rod(trim.stone,plaster,b,tip,.037)
  }
  for(let i=0;i<17;i++){
    const a=tau*i/17
    sphere(body.stone,i%2===0?ivory:plaster,axis,.786*Math.cos(a),ceiling-.079,.791*Math.sin(a),.219+i%3*.045,8)
    if(i%3===0){
      const spiral:V[]=Array.from({length:15},(_,j)=>{
        const t=j/14,q=.228*(1-t*.913)
        return at(.786*Math.cos(a)+q*Math.sin(t*tau*1.632),ceiling-.366,.791*Math.sin(a)+q*Math.cos(t*tau*1.632))
      })
      for(let j=1;j<spiral.length;j++)rod(trim.stone,ivory,spiral[j-1],spiral[j],.029,5)
    }
  }
  const corner=(i:number)=>p(i*tau/3,.715,.193)
  body.stone.tri(plaster,corner(0),corner(1),corner(2))
  for(let i=0;i<3;i++)rod(trim.stone,ivory,corner(i),corner(i+1),.049)
  const eye=(j:number)=>at(.171*j,ceiling-.232,.071*(1-j*j))
  for(let i=-6;i<6;i++)rod(trim.stone,shadow,eye(i/6),eye((i+1)/6),.028,5)
  sphere(body.stone,shadow,axis,0,ceiling-.228,0,.063)
  for(const s of sides)for(const t of sides){
    const x=(inside-3.117)*s,n=(back-3.086)*t
    const ring=(j:number)=>at(x+.447*Math.sin(j*tau/24),ceiling-.071,n+.449*Math.cos(j*tau/24))
    for(let i=0;i<24;i++){
      trim.stone.tri(0x65594e,at(x,ceiling-.034,n),ring(i),ring(i+1))
      rod(body.stone,ivory,ring(i),ring(i+1),.073,6)
    }
  }
}

// Drawn to one side to keep the eastern light off the congregation's
// eyes. Four long green curtains occur in two of the inventories.
function curtains(w:Chapel){
  const {trim}=w
  const h=14.739,colour=0x4c5941,b=trim.get('whitewash')
  for(const s of sides)for(const x of [6.263,11.241]){
    const u=x*s
    rod(trim.iron,lead,at(u-1.621,h,-back+.151),at(u+1.621,h,-back+.151),.027)
    for(const q of sides)sphere(trim.iron,0x927341,axis,u+q*1.623,h,-back+.149,.063,6)
    const p=(j:number,k:number)=>{
      const t=k/16,q=j/24
      const spread=.394+.196*Math.cos(t*tau)+.46*Math.pow(t,6)
      const pinch=Math.sin((t+.07)*tau)*.169
      const offset=1.322-q*spread+pinch
      return at(u+s*offset,sill-.407+(h-sill+.368)*t+.038*Math.cos(q*tau*3),
        -back+.217+.067*Math.sin(j*1.439)+.068*(1-t)+.058*Math.cos(t*Math.PI*4))
    }
    for(let i=0;i<24;i++)for(let j=0;j<16;j++)b.quad(colour,p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j))
  }
}

function doorLeaves(w:Chapel){
  const {body,trim,fine}=w
  for(const s of sides){
    const f=side(s*(frontDoor-.062),porch-.813,0,s)
    const h=5.134,low=stair.rise
    body.wood.box(olive,f,0,(low+h)*.5,-.011,1.261,h-low,.118)
    for(const k of sides){
      const face=side(s*(frontDoor-.062),porch-.813,0,k*s)
      for(const [a,b] of [[low+.224,2.447],[2.67,4.259],[4.443,4.967]]){
        raised(trim.wood,0x353931,face,0,(a+b)*.5,.041,.939,b-a,.071,.047)
        raised(fine.wood,olive,face,0,(a+b)*.5,.106,.811,b-a-.094,.027,.02)
      }
    }
    trim.iron.box(0x8e7045,f,s*.402,2.596,.102,.136,.286,.056)
    outline(fine.iron,0x91703f,f,s*.419,2.51,.163,.067,.093,.017)
    for(const y of [low+.367,3.126,h-.196])trim.iron.box(lead,f,-s*.537,y,.083,.281,.066,.049)
    const inner=side(s*(frontDoor-.142),front+.716,0,s)
    body.get('whitewash').box(dove,inner,0,3.243,.014,1.233,1.832,.129)
    for(const k of [3.186,3.96])trim.stone.box(marble,inner,0,k,.081,.917,.541,.067)
    for(const u of [-.564,.564])body.stone.box(dove,inner,u,4.814,.012,.104,1.466,.114)
    for(const y of [4.131,5.206])body.stone.box(dove,inner,0,y,.024,1.184,.114,.139)
    for(const u of [-.19,.19])trim.stone.box(dove,inner,u,4.631,.044,.026,1.149,.066)
    for(const h of [4.46,4.811])trim.stone.box(dove,inner,0,h,.046,1.107,.023,.067)
    body.get('crownGlass').box(0xd8dedf,inner,0,4.642,-.023,1.027,1.102,.017)
    const g=side(s*1.361,(back+balcony)*.5,0,s)
    body.stone.box(dove,g,0,floor+.399,-.063,3.686,.824,.133)
    course(trim.stone,marble,g,-1.811,1.811,floor+.764,[[-.032,-.023],[-.016,.054],[.053,.091],[.088,.074],[.107,-.019]])
    for(let i=-1;i<=1;i++)raised(trim.stone,plaster,g,i*1.092,floor+.409,.008,.94,.503,.046,.023)
  }
  const f=side(0,porch,1,0)
  for(let i=0;i<8;i++){
    const a=(i+.5)*Math.PI/8,x=Math.cos(a)*.981,y=5.144+Math.sin(a)*.981
    outline(trim.iron,lead,f,x,y,-.149,.196,.191,.021,12)
    for(const s of sides){
      const u=x+.19*Math.cos(a+s*.447),v=y+.19*Math.sin(a+s*.447)
      sphere(fine.iron,lead,f,u,v,-.124,.043,5)
      tongue(fine.iron,lead,f,x,y,-.137,[[0,0],[.104*s,.074],[.096*s,.022]],.016)
    }
  }
}
export function adornment(w:Chapel){
  doorLeaves(w)
  curtains(w)
  ceilingEye(w)
}
