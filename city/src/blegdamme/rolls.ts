import {turn} from '../faelled/site'
import {iron,oak,split,type Yard} from '../faelled/yard'
import {grade} from '../glacis/site'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {field} from './site'

const {PI,sin,cos}=Math

// A low wooden cradle for the great rolls remembered by Wroblewski.
export function rolls({body,trim,cloth}:Yard){
  const f=turn(field,-3.479,1.858)
  const p=(x:number,y:number,n:number)=>f.pos(x,grade+y,n)
  for(const s of sides){
    const x=.594*s
    for(const t of sides){
      const n=.389*t
      beam(body.wood,oak,p(x,-.067,n*1.22),p(x,.446,n*.942),.077,.091,.005)
      beam(body.wood,0x71472c,p(x,.355,n),p(x,.572,n*1.23),.081,.07,.005)
      rod(trim.iron,iron,p(x+.04*s,.344,n),p(x+.054*s,.344,n),.014)
    }
    beam(body.wood,split,p(x,.343,-.51),p(x,.343,.51),.112,.084,.005)
    beam(body.wood,oak,p(-.698,.261,.339*s),p(.698,.261,.339*s),.078,.097,.004)
  }
  for(const [x,y,n,r,w,shade,selvedge]of [
    [-.053,.59,-.212,.206,1.182,0xe6d5bd,0x887257],
    [.033,.571,.213,.186,1.228,0xc0ad8e,0x6a5843],
    [.019,.908,.034,.197,1.091,0xf2eee3,0x754533]
  ]){
    const point=(u:number,a:number,d=r)=>p(x+w*(u-.5),y+cos(a)*d,n+sin(a)*d)
    rod(body.wood,split,p(x-.733,y,n),p(x+.761,y,n),.037,10)
    cloth.patch(11,28,w,{field:shade,trim:selvedge,braid:0},(u,v)=>{
      const a=v*2*PI
      return {p:point(u,a,r+.003*sin(u*13.85+cos(a)*3.462)),
        grain:[u*w,a*r],slack:0,hem:.5}
    })
    for(const u of [0,1])for(let i=0;i<24;i++){
      const a=i*PI/12,b=a+PI/12
      const end=trim.get('chips')
      for(let j=0;j<7;j++){
        const d=.037+(r-.037)*j/7,e=.037+(r-.037)*(j+1)/7
        end.quad(j%2?shade:0xc8b89d,point(u,a,d),point(u,a,e),point(u,b,e),point(u,b,d))
      }
    }
    for(const u of [.173,.815])for(let j=0;j<28;j++){
      const a=j*PI/14
      rod(trim.wood,0x9d764a,point(u,a,r+.005),point(u,a+PI/14,r+.005),.007,5)
    }
  }

  const loose=[[.941,-.15],[.918,-.181],[.853,-.207],[.791,-.306],[.713,-.394],
    [.59,-.446],[.518,-.436],[.423,-.468],[.33,-.486],[.217,-.482]]
  cloth.patch(18,loose.length-1,.627,{field:0xede8d9,trim:0x794131,braid:0},(u,v)=>{
    const [y,n]=loose[Math.round(v*(loose.length-1))]
    const fold=.021*sin(15*u+3*v)+.012*sin(25*u+v)
    return {p:p(.629*(u-.5)-.021*v,y+fold*v,n+fold*v),
      grain:[u*.627,v*.972],slack:v*v*.476,hem:.972*Math.min(v,1-v)}
  })
}
