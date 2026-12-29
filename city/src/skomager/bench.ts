import {along} from '../geometry'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beech,black,brass,chestnut,cordovan,oak,steel,walnut} from '../sadel/leather'
import {skomager} from '../shopfront'
import {turnings} from '../trinity/carving'
import {bench} from './plan'
import {elm} from './room'
import {shoe} from './shoes'

const {f,pt,floor}=skomager
const {top:y}=bench
const flax=0xefdbae,edge=0xd4cbb7,iron=0x49423b

function spools({wood}:Work){
  for(const [x,n,r,c] of [[3.736,-.706,.062,flax],[3.859,-.807,.042,black],
    [3.891,-.657,.049,0xb56636],[5.776,-.719,.058,flax]]){
    const p=pt(x,n),h=y+2.32*r
    wood.post(beech,p,y,y+.014,r)
    wood.post(c,p,y+.014,h-.014,r*.866)
    wood.post(elm,p,h-.014,h,r)
    wood.post(walnut,p,h,h+.001,r*.221)
  }
  wood.post(0xeaba4f,pt(3.987,-.774),y,y+.041,.055,.048)
}

function awls({wood,iron:metal}:Work){
  wood.box(oak,f,4.262,y+.044,-.644,.431,.088,.166)
  for(let i=0;i<5;i++){
    const x=4.106+i*.079,n=-.623-.053*(i%2),h=y+.134+[0,.037,.019,.058,-.017][i]
    metal.post(steel,pt(x,n),y+.081,h,.004,.006,5)
    turnings(wood,[beech,cordovan,walnut][i%3],f,x,n,[
      [h,.009],[h+.032,.016],[h+.055,.022],[h+.073,.019],[h+.082,0]],7)
    metal.post(brass,pt(x,n),h-.004,h+.017,.013,.012,6)
  }
}

// Curved forged pincers, their broad jaws meeting beyond the pivot.
function pincers({iron:metal}:Work){
  const pair=along(pt(4.209,-1.064),pt(4.16,-.828))
  const p=(x:number,n:number,h=.012)=>pair.pos(x,y+h,n)
  for(const s of sides){
    rod(metal,iron,p(-.192,s*.049),p(-.112,s*.054),.011)
    metal.box(iron,pair,-.192,y+.012,s*.049,.006,.021,.019)
    rod(metal,iron,p(-.112,s*.054),p(-.052,s*.034),.011)
    rod(metal,steel,p(-.052,s*.034),p(.022,-s*.018),.012)
    rod(metal,steel,p(.022,-s*.018),p(.049,-s*.016),.014)
    metal.box(edge,pair,.051,y+.017,s*.009,.019,.034,.017)
  }
  metal.post(steel,pair.point(0,0),y+.001,y+.029,.023,.021)
  metal.post(brass,pair.point(0,0),y+.029,y+.033,.009,.009,7)
}

function tacks({wood,iron:metal}:Work){
  const x=4.57,n=-1.172
  turnings(wood,oak,f,x,n,[[y,.054],[y+.033,.068],[y+.042,.064],[y+.036,.055],[y+.012,.044]],10)
  wood.post(walnut,pt(x,n),y,y+.016,.041,.046,10)
  for(let i=0;i<11;i++){
    const a=2.4*i,r=.011*Math.sqrt(i)
    const p=f.pos(x+Math.cos(a)*r,y+.019+.001*(i%3),n+Math.sin(a)*r)
    rod(metal,i%2?edge:steel,p,f.pos(x+Math.cos(a+.48)*r,y+.019,n+Math.sin(a+.48)*r+.016),.0025,4)
    metal.post(steel,[p[0],p[2]],p[1]-.003,p[1]+.003,.005,.005,5)
  }
}

function parings({wood}:Work){
  for(const [x,n,angle,c] of [[4.093,-1.462,.82,black],[3.839,-1.587,-.461,chestnut],
    [4.067,-2.253,.514,cordovan],[5.422,-1.964,1.874,oak],[5.172,-2.349,.274,chestnut],
    [4.324,-4.531,.19,black],[4.554,-4.609,1.27,chestnut]]){
    const edge=along(pt(x,n),pt(x+Math.cos(angle),n+Math.sin(angle)))
    const p=(i:number,s:number)=>edge.pos(i*.036,floor+.003+.057*(i/6)**4,.055*Math.sin(i*.61)+s*(.026-.003*i))
    for(let i=0;i<6;i++)wood.quad(c,p(i,-1),p(i,1),p(i+1,1),p(i+1,-1))
  }
}

export function shoemaking(b:Work){
  spools(b)
  awls(b)
  pincers(b)
  tacks(b)
  parings(b)
  const put=dress(f)
  put('pail',5.551,floor,-1.031,.277,.798)
  put('pitcher',5.819,y,-1.084,.491,.92)
  put('coffeeCup',3.756,y,-1.059,1.079,.948)
  shoe(b,f,4.898,y,-1.044,'unfinished',{turn:-1.164})
  shoe(b,f,5.109,y,-.68,'last',{turn:1.381,scale:.873})
  // A rounded lapstone ready for beating damp sole leather.
  turnings(b.stone,0x897f71,f,5.43,-.947,[
    [y,.092],[y+.037,.132],[y+.074,.12],[y+.089,.083],[y+.091,0]],10)
}
