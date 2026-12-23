import {random,type Frame} from '../../geometry'
import {sides} from '../../mason'
import {dress} from '../../models'
import {raised,rod} from '../../moulding'
import type {YardWork} from '../../wing'
import {brass,side} from './joinery'
import {floor} from './site'

const walnut=0x5a3421,boxwood=0xb47c49,paper=0xe6cfa4
const soot=0x393631,iron=0x4c4946,burnished=0x9b6b32

// Cylindrical chamber stove, following the profile in the family
// portrait by Eckersberg. A short flue returns to the party wall.
function stove({body,trim}:YardWork,f:Frame){
  const at=f.point(0,0)
  const p=(x:number,y:number,n:number)=>f.pos(x,floor+y,n)
  body.stone.box(0x706658,f,0,floor+.013,.083,.797,.025,.889)
  for(const s of sides)for(const z of sides){
    body.iron.post(soot,f.point(s*.186,z*.174),floor+.031,floor+.231,.024,.044,9)
    trim.iron.post(brass,f.point(s*.186,z*.174),floor+.025,floor+.064,.035,.038,9)
  }
  const rings=[
    [.207,.292],[.244,.337],[.291,.336],[.327,.303],[.821,.302],[.868,.324],
    [.897,.313],[.918,.274],[1.41,.273],[1.461,.293],[1.497,.251],[2.034,.25],
    [2.068,.296],[2.117,.321],[2.164,.319],[2.198,.221],[2.264,.138],[2.31,.153],
    [2.352,.058],[2.38,.034],[2.437,.072],[2.512,.017]
  ]
  for(let i=1;i<rings.length;i++){
    const [a,r]=rings[i-1],[b,s]=rings[i]
    body.iron.post(i<5?soot:iron,at,floor+a,floor+b,r,s,31)
    if(i===2||i===6||i===10||i===14||i===18){
      trim.iron.post(i>14?brass:burnished,at,floor+b-.024,floor+b+.013,s+.009,s+.009,31)
    }
  }
  for(const [y,h] of [[.428,.079],[.634,.207]]){
    raised(trim.iron,0x201e1c,f,0,floor+y,.238,.317,h+.043,.088,.012)
    raised(trim.iron,iron,f,0,floor+y,.322,.292,h,.017,.007)
    rod(trim.iron,brass,p(.076,y,.335),p(.076,y,.392),.013,8)
    rod(trim.iron,brass,p(.08,y,.386),p(.141,y+.028,.386),.018,8)
  }
  rod(body.iron,soot,p(0,1.994,-.156),p(0,1.994,-.684),.086,15)
  rod(trim.iron,burnished,p(0,1.994,-.26),p(0,1.994,-.284),.096,16)
}

function drawers({body,trim}:YardWork,f:Frame,h:number,w:number){
  body.wood.box(walnut,f,0,floor+h*.5,0,w,h,.372)
  for(let j=0;j<2;j++){
    const y=floor+h*(j+.5)*.5
    raised(trim.wood,0x935335,f,0,y,.183,w-.066,h*.5-.013,.03,.009)
    for(const s of sides){
      const x=w*.298*s
      rod(trim.iron,brass,f.pos(x,y,.213),f.pos(x,y,.241),.023,8)
    }
  }
}

function books(work:YardWork,f:Frame,study:boolean){
  const {body,trim}=work
  const w=study?1.132:1.074,h=study?2.014:1.817
  const ink=[0x675545,0x553326,0x793d26,0x4b4d34,0x573028,0x955e36,0x2d3d39,0x705038,0x4c382a]
  const rng=random(study?327:407)
  const put=dress(f)
  drawers(work,f,.393,w)
  body.wood.box(0x2b221e,f,0,floor+h*.5,-.137,w,h,.072)
  for(const s of sides)body.wood.box(walnut,f,s*(w*.5-.031),floor+h*.5,0,.062,h,.334)
  body.wood.box(0x7d4630,f,0,floor+h-.032,0,w+.089,.083,.414)
  trim.wood.box(boxwood,f,0,floor+h-.061,.207,w+.089,.011,.008)
  const rows=study?5:4
  const rise=(h-.459)/rows
  for(let j=0;j<rows;j++){
    const y=floor+.406+j*rise
    body.wood.box(walnut,f,0,y-.014,0,w-.048,.031,.346)
    const paperRow=study?j===2:j!==1
    const l=paperRow?w*.154:-w*.5+.074
    if(paperRow){
      for(let i=0;i<2;i++){
        const u=-w*.5+.229+.318*i
        const n=Math.floor(3.1+rng()*6)
        for(let l=0;l<n;l++){
          body.wood.box(l%2?paper:0xd9c699,f,u+(rng()-.5)*.036,y+.016+l*.023,.027+.022*rng(),.269,.022,.204)
        }
        if(!(j%2))put('stationery',u,y+n*.023+.004,.061,.17,.946)
      }
    }
    for(let x=l;x<w*.5-.117;){
      const c=ink[Math.floor(rng()*ink.length)]
      const height=(rise-.048)*(.664+rng()*.319)
      const width=.028+rng()*.037
      const u=x+width*.5,n=.104+.029*rng()
      body.wood.box(c,f,u,y+height*.5+.002,n-.09,width,height,.173)
      trim.wood.box(paper,f,u,y+height+.002,n-.091,width-.009,.005,.146)
      for(const z of [.181,.644,.836]){
        trim.iron.box(rng()>.36?brass:boxwood,f,u,y+z*height,n-.002,width,.005,.009)
      }
      if(rng()<.41)trim.wood.box(0x34251c,f,u,y+height*.728,n,width-.009,.023,.009)
      x+=width+.004
    }
  }
}

export function cabinet(work:YardWork){
  stove(work,side(.948,4.827,1.611,5.078))
  stove(work,side(.931,6.311,.349,6.742))
  books(work,side(2.011,5.274,2.894,5.274),true)
  books(work,side(2.008,5.998,1.454,5.998),false)
}
