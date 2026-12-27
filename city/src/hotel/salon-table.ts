import {bread,finishBread} from '../bager/bread'
import type {Frame,P,V} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {brass,bronze,cherry,mahogany} from './salon-decor'
import {breakfast} from './salon-plan'
import {axis,face,floor} from './site'

const {x,d,r,h}=breakfast,top=floor+h,porcelain=0xe6e1d3,cobalt=0x304774
const {cos,sin,PI}=Math,tau=2*PI

function table({body,trim}:YardWork,f:Frame,cloth:Textiles){
  const tree:P[]=[[.126,.146],[.221,.176],[.259,.137],[.267,.114],[.294,.096],
    [.363,.132],[.495,.092],[.56,.082],[.589,.116],[.609,.093],[.677,.142]]
  turnings(body.wood,mahogany,f,0,0,tree.map(([y,w])=>[floor+y,w]),18)
  for(const [a,w] of [[.244,.166],[.594,.119],[.662,.145]])
    trim.iron.post(brass,f.point(0,0),floor+a,floor+a+.009,w,w-.003,16)
  for(let i=0;i<4;i++){
    const a=PI*(i/2+.24)
    const p=(u:number,y:number)=>f.pos(u*cos(a),floor+y,u*sin(a))
    rod(body.wood,cherry,p(.107,.211),p(.315,.136),.067,6)
    rod(body.wood,mahogany,p(.287,.144),p(.483,.082),.055,6)
    rod(trim.iron,bronze,p(.439,.097),p(.501,.076),.057,7)
    body.iron.post(0x51341d,f.point(.477*cos(a),.477*sin(a)),floor+.012,floor+.067,.032,.029,9)
  }
  turnings(body.wood,cherry,f,0,0,[[top-.141,0],[top-.14,r-.061],[top-.043,r-.061],
    [top-.042,r-.006],[top-.026,r],[top-.009,r],[top,r-.013],[top,0]],42)
  // Table linen folds under its own weight. The border follows each
  // pleat down the hem, while the area under the china stays level.
  const skirt=(a:number,v:number):V=>{
    const ripple=.023*sin(14*a+.41*sin(4*a))+.018*cos(26*a)
    const radius=r+.012+(.049+ripple)*Math.sin(v*1.737)+v*.008*sin(19*a)
    const y=top-.029-(.269+.133*cos(4*a+.36)+.012*sin(14*a))*v
    return f.pos(cos(a)*radius,y,sin(a)*radius)
  }
  const ivory=0xe8dbc4
  cloth.patch(ivory,80,3,[4.826,.769],(u,v)=>f.pos(r*cos(u*tau)*v,top+.004,r*sin(u*tau)*v))
  cloth.patch(ivory,80,2,[4.896,.047],(u,v)=>f.pos(cos(u*tau)*(r+.012*v),top+.004-.033*v*v,sin(u*tau)*(r+.012*v)))
  for(const [a,b,c,lines] of [[0,.817,ivory,6],[.817,.851,0x707c89,1],[.851,.89,ivory,1],[.89,.909,cobalt,1],[.909,1,ivory,1]]){
    cloth.patch(c,80,lines,[4.878,(b-a)*.251],(u,v)=>skirt(u*tau,a+v*(b-a)))
  }
}

function pot({body,trim}:YardWork,f:Frame){
  const h=top+.006,x=-.038,n=-.096
  const p=(u:number,y:number)=>f.pos(x+u,h+y,n)
  const sections:P[]=[[0,.05],[.012,.063],[.024,.062],[.039,.042],[.054,.046],[.088,.072],[.149,.093],
    [.192,.086],[.235,.054],[.269,.051],[.279,.068],[.289,.068],[.299,.062],[.322,.033],[.332,0]]
  turnings(body.stone,porcelain,f,x,n,sections.map(([y,r])=>[h+y,r]),22)
  for(const [a,r] of [[.014,.064],[.056,.049],[.269,.056],[.282,.069],[.294,.067]]){
    turnings(trim.iron,cobalt,f,x,n,[[h+a,r],[h+a+.005,r+.001]],20)
  }
  sphere(trim.iron,brass,f,x,h+.343,n,.018,8)
  const handle:P[]=[[-.055,.231],[-.103,.252],[-.132,.241],[-.143,.211],[-.128,.168],[-.071,.11]]
  for(let i=1;i<handle.length;i++)rod(trim.stone,porcelain,p(...handle[i-1]),p(...handle[i]),.011,6)
  // Fluted porcelain throat and a swept, upturned spout.
  const spout=[[.062,.137,.037],[.115,.159,.024],[.137,.212,.017],[.166,.239,.014],[.192,.243,.017]]
  for(let i=1;i<spout.length;i++)for(let j=0;j<10;j++){
    const at=(k:number,t:number)=>{
      const [u,v,r]=spout[k],a=t*tau/10
      return f.pos(x+u-.56*r*cos(a),h+v+.834*r*cos(a),n+r*sin(a))
    }
    trim.stone.quad(porcelain,at(i-1,j),at(i-1,j+1),at(i,j+1),at(i,j))
  }
  for(const s of sides)for(let i=0;i<7;i++){
    const a=i*tau/7
    sphere(trim.iron,cobalt,f,x+.021*cos(a),h+.151+.021*sin(a),n+s*.091,.006,5,.009)
  }
}

export function service(work:YardWork,cloth:Textiles){
  const {body,trim}=work,f=face(x,d,x+1,d),put=dress(f)
  table(work,f,cloth)
  pot(work,f)
  const h=top+.006
  put('coffeeCup',-.48,h,.262,-1.03)
  put('coffeeCup',.448,h,-.296,1.899)
  put('oranges',-.385,h,-.327,.171,.972)
  put('biscuits',-.013,h,.41,.374,.836)
  put('saucers',.399,h,.102,-.461,.883)
  bread(trim,f,'roll',.383,h+.072,.137,4811,.284,.879)
  bread(trim,f,'roll',.44,h+.074,.049,4812,-.547,.847)
  finishBread(trim)
  const silver=0xd2c4ac
  for(const [u,n] of [[.374,-.312],[-.361,.298]]){
    rod(trim.iron,silver,f.pos(u,h+.012,n),f.pos(u+.043,h+.009,n+.116),.004,6)
    sphere(trim.iron,silver,f,u+.049,h+.011,n+.132,.015,8,.004)
  }
  // An open napkin on the guest's side and a second place opposite.
  cloth.patch(0xece4d0,8,6,[.232,.119],(u,v)=>f.pos(.047+.185*u+.049*v,h+.002+.004*sin(u*PI),-.482+.067*u-.128*v),2)
  const place=dress(axis)
  place('empireChair',8.751,floor+.012,-4.034,.201)
  place('empireChair',13.79,floor,-5.994,-.146)
  body.iron.post(0x462e19,f.point(.448,-.296),h+.07,h+.071,.037,.036,16)
  body.iron.post(0x462e19,f.point(-.48,.262),h+.07,h+.071,.037,.036,16)
}
