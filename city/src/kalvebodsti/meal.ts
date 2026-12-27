import {floor,stand,type Yard} from '../faelled/yard'
import {clamp,type P} from '../geometry'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {party} from './site'

const {sin,cos,hypot,PI}=Math
const flax=0xefe5c8,indigo=0x394b60,oak=0x785131
const p=party.pos

// Light earthenware with a dark line picked out round the rim, and the
// handle facing out from each saucer.
function service(work:Work,y:number){
  const glaze=work.get('honed')
  function vessel(x:number,n:number,h:number,c:number,shape:P[]){
    turnings(glaze,c,party,x,n,shape.map(([v,r])=>[h+v,r]),14)
  }
  for(const [x,n,s]of [[.393,.236,1],[.768,-.218,-1],[-.721,.235,-1]]){
    vessel(x,n,y,flax,[[0,.047],[.011,.086],[.018,.092],[.02,.089],[.012,.067],[.008,0]])
    vessel(x,n,y,indigo,[[.016,.091],[.018,.092]])
    if(x===.393)continue
    vessel(x,n,y,flax,[[.008,.032],[.019,.029],[.037,.045],[.07,.052],[.076,.049],[.062,.044]])
    vessel(x,n,y,indigo,[[.061,.051],[.065,.052]])
    vessel(x,n,y,0x392012,[[.063,.044],[.063,0]])
    const ear=(a:number)=>p(x+s*(.041+.029*sin(a)),y+.044+.021*cos(a),n)
    for(let i=0;i<6;i++)rod(glaze,flax,ear(i*PI/6),ear((i+1)*PI/6),.005,5)
  }
  const x=-.239,n=.233,pot=0x924629
  vessel(x,n,y,pot,[[0,.067],[.022,.071],[.056,.09],[.127,.106],[.18,.094],
    [.229,.062],[.267,.067],[.271,.073],[.288,.067],[.309,.019],[.33,.019],[.334,0]])
  vessel(x,n,y,0x51382b,[[.254,.067],[.264,.068]])
  const handle=(a:number)=>p(x-.087-.069*sin(a),y+.147+.089*cos(a),n)
  for(let i=0;i<8;i++)rod(glaze,pot,handle(i*PI/8),handle((i+1)*PI/8),.013,6)
  rod(glaze,pot,p(x-.087,y+.236,n),p(x-.061,y+.24,n),.012,6)
  rod(glaze,pot,p(x+.07,y+.092,n),p(x+.139,y+.189,n),.027,8)
  rod(glaze,pot,p(x+.139,y+.184,n),p(x+.163,y+.263,n),.019,8)
}

export function meal({body,trim,cloth}:Yard){
  const h=floor(party)+.742,put=dress(party)
  for(const s of sides){
    for(const d of sides){
      const x=.924*s,n=.294*d,base=floor(party,x,n)-.047
      body.wood.box(oak,party,x,(base+h)/2,n,.086,h-base,.086)
    }
    body.wood.box(oak,party,0,h-.154,.294*s,1.851,.117,.052)
    body.wood.box(oak,party,.924*s,h-.267,0,.056,.069,.617)
  }
  body.wood.box(0x946843,party,0,h-.027,0,2.185,.054,.825)

  // Loose corners hang farther than the sides. Keep the centre pinned
  // under the bread and basket while the hems catch the same breeze as
  // the trees.
  cloth.patch(38,20,2.816,{field:flax,trim:indigo,braid:3},(u,v)=>{
    const x=(u-.5)*2.816,n=(v-.5)*1.417
    const a=clamp(x,-1.119,1.119),b=clamp(n,-.439,.439)
    const drop=hypot(x-a,n-b),fold=cos(27*x+4*n)*sin(21*n-x)
    const ripple=.007*sin(17*x+2*n)+.003*fold
    return {p:p(a+(x-a)*(.314+fold*.223),h+.009-drop*.873+ripple,
      b+(n-b)*(.317+.191*fold)),grain:[u*2.816,v*1.417],hem:1.417*Math.min(v,1-v),slack:.671*drop}
  })
  const y=h+.014
  put('hamper',-.833,y,-.089,-.519,1.646)
  put('board',-.31,y,-.129,.037,1.26)
  put('rye',-.345,y+.05,-.136,-.41,.917)
  put('cheese',.189,y,-.104,.219,.764)
  put('flagon',.897,y,.126,.214)
  service(trim,y)
  const seat=floor(party,.866,.794)
  put('stool',.866,seat,.794,1.054,.928)
  stand(party,-1.416,-.287,.351,.019,10,'talk')
  stand(party,-.612,-.877,-.394,.014,19)
}
