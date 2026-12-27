import {hearthLight} from '../embers'
import {Batch,random} from '../geometry'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {sphere,turnings} from '../trinity/carving'
import {axis as f,ceiling,floor,point,right} from './elephant'
import {wheelStand} from './rock'

const pine=0x9b6944,umber=0x603824,coal=0x312922,bone=0xf0dcba,blue=0x486570
const p=f.pos,put=dress(f)
const {sin,cos,PI}=Math

function kitchen(w:Work){
  const red=w.get('red'),wash=w.get('whitewash'),{wood,iron}=w
  const n=-4.09,bed=.581
  // One chimney stack straddles the partition. The two rooms take
  // their heat from its sides while the fire opens into the passage.
  wash.box(0xd9c298,f,2.184,(ceiling+floor)*.5,n,.84,ceiling-floor,1.805)
  red.box(0x91503b,f,1.239,.351,n,1.117,.337,1.803)
  w.stone.box(0x695346,f,1.232,bed-.042,n,1.185,.084,1.844)
  red.box(0x493127,f,1.708,1.167,n,.177,1.219,1.63)
  for(const s of sides){
    red.box(0xa36747,f,1.29,1.128,n+s*.778,1.118,1.094,.25)
    rod(iron,coal,p(.988,1.62,n+s*.39),p(.988,1.479,n+s*.39),.014)
  }
  rod(iron,coal,p(.988,1.483,n-.442),p(.988,1.483,n+.442),.016)
  wash.box(0xe4cda9,f,1.235,2.123,n,1.189,.967,1.807)
  wood.box(umber,f,.691,1.646,n,.157,.148,1.912)
  wood.box(pine,f,.661,1.735,n,.216,.041,1.948)
  put('candles',.683,1.754,n+.561,1.167,.844)
  put('pan',.954,bed,n+.42,1.55,.864)
  const heat=new Batch(),rng=random(3174)
  for(let i=0;i<60;i++){
    const x=1.092+.417*rng(),v=n-.436+.577*rng()
    const c=rng()<.36?0xd35729:0x564134,r=.024+.046*rng()
    const tip=p(x,bed+.041+r*.76,v)
    const rim=(k:number)=>p(x+r*cos(k*PI*.5),bed+.006,v+r*sin(k*PI*.5))
    for(let k=0;k<4;k++)heat.tri(c,rim(k),tip,rim(k+1))
  }
  heat.mesh(w.group,hearthLight(p(1.307,.724,n-.148),.321))
  for(const s of sides){
    iron.box(coal,f,1.303,.73,n-.15+s*.132,.512,.033,.021)
    for(const x of [1.094,1.518])iron.box(coal,f,x,.657,n-.15+s*.132,.023,.158,.024)
  }
  put('pot',1.294,.746,n-.15,.67,.91)
  // Small iron stove in the front room, with the flue entering the stack.
  wood.box(umber,f,2.964,floor+.054,-3.66,.711,.108,.744)
  iron.box(0x413b32,f,2.964,.758,-3.66,.558,.887,.523)
  for(const y of [.387,.963,1.236])iron.box(coal,f,2.964,y,-3.66,.636,.066,.619)
  raised(iron,coal,f,2.964,.707,-3.402,.421,.416,.031,.023)
  raised(iron,0x6a6255,f,2.964,.707,-3.371,.341,.332,.024,.016)
  for(const s of sides)rod(iron,0xc0985d,p(2.964-.06,.707,-3.334),p(2.964+.06,.707+s*.061,-3.334),.011)
  iron.post(coal,point(2.964,3.66),1.245,1.834,.114,.093,12)
  rod(iron,coal,p(2.964,1.824,-3.66),p(2.431,1.824,-3.66),.095,12)
}

function bedding(w:Work,cloth:Textiles){
  const {wood}=w
  const x=5.452,n=-2.867
  wood.box(blue,f,x,.53,n,1.215,.441,2.055)
  w.get('whitewash').box(bone,f,x,.785,n,1.199,.186,2.027)
  for(const side of sides){
    const u=x+side*.582
    for(const end of sides){
      const v=n+.999*end
      wood.box(umber,f,u,1.258,v,.078,2.111,.079)
      sphere(wood,pine,f,u,2.326,v,.058,8,.079)
    }
    wood.box(pine,f,u,.717,n,.099,.063,2.086)
    wood.box(umber,f,u,2.261,n,.058,.067,2.058)
    wood.box(blue,f,x,.955,n+.987*side,1.115,side===1?.351:.583,.071)
    rod(wood,pine,p(x-.58,2.267,n+.995*side),p(x+.58,2.267,n+.995*side),.04)
  }
  cloth.cushion(0xf6e6c6,f,x,.972,n-.704,.876,.214,.443,.194)
  cloth.patch(0xe2c495,12,10,[1.34,1.51],(u,v)=>
    p(x+.613*cos(PI*u),.828+.117*sin(PI*u)+.014*cos(7*PI*u+3*v),n+.93-1.42*v),1)
  // Gather the checked bed hanging to one post, leaving the pillow visible.
  cloth.patch(0xe4d5b9,19,10,[.755,1.788],(u,v)=>
    p(x-.61+.048*sin(u*PI*9+v),2.271-v*1.713+.019*cos(PI*9*u)*v,
      n-.989+u*(.724-.418*sin(v*PI))),2)
  put('chest',5.429,floor,-.569,PI*.5)
  put('rugs',5.239,floor+.464,-.512,-.184)
  put('shawl',5.981,1.192,-1.132,-PI*.5)
}

// Two bands of cobalt and a five-petalled sprig on each plate.
function crockery(w:Work){
  const ivory=w.get('whitewash')
  for(let j=0;j<4;j++){
    const x=4.023+.342*j,y=1.887,n=-4.294,r=.14
    const at=(a:number,l:number,d=0)=>p(x+l*cos(a),y+l*sin(a),n-d)
    for(let i=0;i<20;i++){
      const a=i*PI/10,b=a+PI/10
      ivory.tri(0xfaf0cd,p(x,y,n),at(a,.092),at(b,.092))
      ivory.quad(0xd9ddc9,at(a,.092),at(a,r,.027),at(b,r,.027),at(b,.092))
      ivory.quad(0x354c6d,at(a,.119,.021),at(a,.13,.027),at(b,.13,.027),at(b,.119,.021))
      if(i%4===0)ivory.quad(0x354c6d,at(a,.012,.004),at(a-.377,.043,.004),at(a,.078,.004),at(a+.377,.043,.004))
    }
  }
}

function breakfast(w:Work,cloth:Textiles){
  const {wood}=w
  wood.box(blue,f,4.528,1.734,-4.257,1.554,.065,.201)
  for(const y of [1.82,1.975])wood.box(pine,f,4.528,y,-4.355,1.565,.021,.022)
  for(const x of [3.761,5.295])wood.box(blue,f,x,1.884,-4.256,.055,.387,.193)
  crockery(w)
  const y=floor+.8
  put('table',3.636,floor,-7.384)
  put('stool',3.682,floor,-6.678,.316)
  put('board',3.487,y,-7.393,-.128)
  put('rye',3.452,y+.041,-7.422,-.294,.862)
  put('knife',3.54,y,-7.172,-.205)
  put('coffeeCup',3.963,y,-7.206,.184)
  put('pitcher',3.994,y,-7.548,-.458)
  put('bundle',5.745,floor,-6.302,.44,.966)
  put('chest',5.729,floor,-5.084)
  put('wicker',5.704,floor+.464,-4.945,PI*.5)
  put('oilskin',5.884,.948,-5.716,-PI*.5)
  put('broom',5.798,floor,-4.354,0,1,0,.146)
  wood.box(pine,f,1.919,.969,-7.585,1.316,.064,.516)
  for(const x of [1.368,2.47])for(const v of [-7.77,-7.396])wood.box(umber,f,x,.575,v,.066,.746,.079)
  put('tub',1.866,floor,-7.596,0,.841)
  put('ewer',1.512,1.004,-7.536)
  put('bowl',1.921,1.004,-7.488)
  put('leeks',2.24,1.004,-7.699,.097,.822)
  put('braid',2.785,1.239,-7.74)
  put('sack',1.568,floor,-7.802,0,.644)
  cloth.patch(0xe5dcc4,9,10,[.329,.587],(u,v)=>p(2.134+u*.323,1.012-.507*v,-7.311+.019*sin(u*15)+.018*cos(4*v)),2)
}

export function furnish(w:Work){
  const cloth=new Textiles()
  kitchen(w)
  bedding(w,cloth)
  breakfast(w,cloth)
  wheelStand(w)
  put('wicker',1.992,floor,-.581,.058)
  for(const s of sides){
    const x=1.981+s*.103
    turnings(w.wood,pine,f,x,-.562,[[.404,.049],[.412,.049],[.694,.016],[.737,.024]],8)
    w.get('whitewash').post(0xe5c693,point(x,.562),.502,.669,.062,.047,10)
  }
  // One blue-and-white ticking curtain catches the air from the open leaf.
  rod(w.wood,umber,p(1.226,2.263,-.403),p(2.802,2.263,-.403),.019)
  for(const s of sides){
    const x=2.015+s*.667
    cloth.patch(0xf3e7d2,14,10,[.483,1.514],(u,v)=>
      p(x-s*u*(.142+.817*(v-.58)**2),2.268-1.47*v+.021*v*cos(PI*7*u),
        -.402-.031*sin(u*24.3+v)-.059*v*v),2,.875)
  }
  put('posy',4.79,.836,-.265,-.987,.724)
  w.wood.box(blue,f,(right+3.312)*.5,.503,-3.986,right-3.312,.586,.067)
  cloth.finish(w.group)
}
