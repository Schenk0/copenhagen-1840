import {type Frame,type V} from '../geometry'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {brass} from '../nyhavn/lodging/joinery'
import {Textiles} from '../nyhavn/lodging/textiles'
import {sphere,turnings} from '../trinity/carving'
import {axis,floor,point,pos,table} from './plan'
import {chest,cupboard,pear,walnut,wood} from './room'

const {sin,cos,PI}=Math
const flax=0xefe0bd,red=0xa43526,steel=0xbcb2a2,blue=0x314d65
const y=floor+table.h

function bobbin(work:Work,x:number,d:number,h:number,c:number){
  const p=point(x,d)
  const core=work.wood
  core.post(wood,p,h,h+.009,.024,.024,12)
  core.post(pear,p,h+.008,h+.072,.009,.009)
  core.post(wood,p,h+.062,h+.071,.024,.024,12)
  core.post(0x372721,p,h+.07,h+.072,.006,.006)
  work.get('whitewash').post(c,p,h+.009,h+.061,.021,.021,12)
}

function workbox(work:Work){
  const u=9.178,d=2.429,h=y+.116
  const p=(a:number,b:number,z:number)=>pos(u+a,y+b,d+z)
  work.wood.box(walnut,axis,u,y+.038,-d,.482,.074,.303)
  work.wood.box(flax,axis,u,y+.072,-d,.462,.009,.285)
  for(const s of sides){
    work.wood.box(wood,axis,u+s*.235,y+.061,-d,.021,.112,.311)
    work.wood.box(wood,axis,u,y+.061,-d+s*.144,.476,.112,.021)
    work.iron.box(brass,axis,u+s*.148,h,-d+.149,.049,.015,.029)
  }
  for(const x of [-.082,.071])work.wood.box(pear,axis,u+x,y+.092,-d,.011,.036,.277)
  // The lid hinges away from the table. Use the same inclination for
  // the bevels, satin lining, gold twist and the little pair of hinges.
  const lid:Frame={...axis,pos:(x,v,n)=>p(x,.116+(v-.11)*.913-n*.408,-.145-(v-.11)*.408-n*.913)}
  work.wood.box(walnut,lid,0,.261,0,.488,.301,.027)
  raised(work.wood,pear,lid,0,.261,.013,.436,.254,.015,.009)
  raised(work.wood,red,lid,0,.261,-.022,.429,.238,.008,.004)
  for(const s of sides){
    const x=u+s*.213
    rod(work.iron,brass,pos(x,h,-.012+d),lid.pos(x-u,.29,-.014),.003,5)
  }
  work.iron.box(brass,axis,u,y+.071,-d-.159,.027,.049,.007)
  for(const [i,tone] of [red,0x514042,0x97702a,blue,flax,0x647552].entries()){
    bobbin(work,u-.183+.057*(i%2),d-.083+.074*Math.floor(i/2),y+.076,tone)
  }
  const pad=work.get('whitewash')
  sphere(pad,red,axis,u-.003,y+.101,-d,.066,14,.042)
  for(let i=0;i<9;i++){
    const a=2.394*i,s=.045+.021*cos(a)
    const v=y+.17+.013*cos(a*3.1)
    rod(work.iron,steel,p(.022*cos(a),.121,.021*sin(a)),p(s*cos(a),v-y,s*sin(a)),.0012,4)
    sphere(work.iron,i%2?brass:flax,axis,u+s*cos(a),v,-d-s*sin(a),.004,6)
  }
  const cloth=new Textiles()
  for(let j=0;j<3;j++){
    cloth.cushion(j===2?flax:0xc9895e,axis,u+.144,y+.082+j*.021,-d,.123,.032,.249,.087,j===2?1:0)
  }
  // A length of striped cotton slips over the close edge of the table.
  cloth.patch(flax,23,20,[.371,.816],(a,v)=>{
    const t=Math.max(0,v-.494),fold=sin(21*a+3*v)
    return pos(8.314+a*.318-.022*v,y+.014-.824*t+.013*fold,2.447+.82*Math.min(v,.494)+t*(.129+.081*fold))
  },2,.317)
  cloth.finish(work.group)
  bobbin(work,8.739,2.748,y,red)
  bobbin(work,8.814,2.717,y,flax)
  turnings(work.iron,brass,axis,9.122,-2.712,[[y,.018],[y+.008,.017],[y+.038,.013],[y+.041,0]],12)
  // Matched brass finger bows with crossed steel blades.
  const pivot=pos(8.992,y+.006,2.721)
  for(const s of sides){
    const loop=(t:number):V=>pos(9.076+.028*cos(t),y+.008,2.722+s*.029+.02*sin(t))
    for(let i=0;i<12;i++)rod(work.iron,brass,loop(i*PI/6),loop((i+1)*PI/6),.003,5)
    rod(work.iron,brass,loop(PI),pivot,.0042)
    work.iron.tri(steel,pivot,pos(8.985,y+.007,2.713+.018*s),pos(8.887,y+.008,2.721-.016*s))
  }
}

function dish(work:Work,x:number,base:number,c:number){
  const glaze=work.get('honed')
  const p=(i:number,r:number,n:number)=>cupboard.pos(x+r*cos(i*PI/12),base+.131+r*sin(i*PI/12),n)
  for(let i=0;i<24;i++){
    glaze.tri(flax,p(i,0,.17),p(i,.085,.17),p(i+1,.085,.17))
    for(const [a,b,n,m,colour] of [[.084,.092,.17,.174,c],[.092,.116,.174,.198,flax],
      [.116,.12,.198,.201,c],[.12,.131,.201,.198,flax]]){
      glaze.quad(colour,p(i,a,n),p(i,b,m),p(i+1,b,m),p(i+1,a,n))
    }
    if(i%2===0){
      glaze.quad(c,p(i,.011,.172),p(i-1,.042,.172),p(i,.068,.172),p(i+1,.042,.172))
      glaze.tri(c,p(i-.54,.108,.192),p(i,.096,.18),p(i+.54,.108,.192))
    }
  }
}

export function household(work:Work){
  workbox(work)
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    dish(work,1.829+i*.307,floor+.921+.404*j,(j===2&&i%2===1)?0x687449:blue)
  }
  const shelf=dress(cupboard),front=dress(axis),back=dress(chest)
  shelf('pitcher',1.852,floor+.921,.443,.3,.942)
  shelf('saucers',2.338,floor+.921,.469,-.119,.866)
  shelf('coffeeCup',2.747,floor+.921,.486,.282,.899)
  shelf('coffeeCup',2.961,floor+.921,.412,-.335,.823)
  shelf('broom',3.636,floor,.151,.113,.971,.094)
  front('bowl',4.696,floor+.831,-.789,.124,1.296)
  front('ewer',5.183,floor+.831,-.729,.983,1.092)
  front('rugs',5.422,floor+.831,-.921,.144,.86,0,0,0xddc5ac)
  front('basket',5.302,floor,-.578,.379,.891)
  front('hamper',8.767,y,-2.382,-.278,.828)
  front('coffeeCup',9.331,y,-2.729,.434,.894)
  front('basket',8.55,floor,-2.534,.1,.978)
  back('books',.774,floor+.784,.29,.12,.983)
  back('ewer',1.174,floor+.784,.313,-.262,1.041)
  back('posy',1.174,floor+.916,.313,.754,1.015)
  back('saucers',1.533,floor+.784,.323,.187,.762)
}
