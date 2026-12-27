import {along,dist} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {recess,type Hole} from '../palace/masonry'
import type {YardWork} from '../wing'
import {front as f,span} from './plan'

const ivory=0xefe6d2,putty=0xc6b79c,brass=0xb18a42,oak=0x664127

function casement({body,trim}:YardWork,cloth:Textiles,o:Hole){
  const {x,y,w,h}=o
  const head=y+h,bar=y+.664*h,n=-.126,wood=body.wood
  recess(body.get('whitewash'),f,o,0xeddfc1,.389)
  body.stone.box(putty,f,x,y-.061,-.096,w+.184,.126,.461)
  wood.box(ivory,f,x,y-.012,-.339,w+.176,.054,.344)
  for(const height of [y+.031,bar,head-.03])wood.box(ivory,f,x,height,n,w,.066,.103)
  wood.box(ivory,f,x,(head+bar)/2,n,.054,head-bar,.107)
  for(const s of sides){
    const hinge=x+s*(w*.5-.045),a=f.point(hinge,n)
    wood.box(ivory,f,hinge,y+h*.5,n,.078,h,.094)
    const length=dist(a,f.point(x+s*.014,n))
    for(const upper of [true,false]){
      const angle=upper?0:1.291+x*.017+s*.101
      const {sin,cos}=Math
      const leaf=along(a,f.point(hinge-s*length*cos(angle),n+length*sin(angle)))
      const p=leaf.pos,base=upper?bar+.032:y+.051,top=upper?head-.046:bar-.034,rows=upper?1:3
      body.get('crownGlass').quad(0xc5d6cd,p(0,base,0),p(0,top,0),p(length,top,0),p(length,base,0),1,rows)
      for(const u of [.021,length-.02])wood.box(ivory,leaf,u,(base+top)/2,0,.043,top-base,.048)
      for(let j=0;j<=rows;j++){
        const inner=j>0&&j<rows
        wood.box(ivory,leaf,length/2,base+(top-base)*j/rows,0,length,inner?.017:.043,inner?.035:.055)
      }
      if(!upper){
        for(const z of [y+.197,bar-.243])rod(trim.iron,brass,p(.011,z,0),p(.011,z+.117,0),.017)
        trim.iron.box(brass,leaf,length-.022,y+.72,s*.036,.019,.109,.016)
        rod(trim.iron,brass,p(length-.023,y+.694,s*.037),p(length-.092,y+.736,s*.077),.009)
      }
    }
    // A pinched linen curtain with a bottom hem that stirs in the draught.
    cloth.patch(0xf1dfbc,14,9,[.693,2.52],(u,v)=>{
      const pinch=Math.sin(2.84*v),fold=Math.cos(19.2*u-.53*v)
      const width=.397-.221*pinch
      return f.pos(x+s*(w/2+.065-u*width),head+.029-v*(h+.116+.036*fold),-.435+fold*.037-.056*pinch)
    },0,.043)
  }
  rod(trim.wood,oak,f.pos(x-w*.66,head+.095,-.45),f.pos(x+w*.66,head+.095,-.45),.026)
}

// The two open windows share one actual room. On the high writing desk
// the ink, feather and papers break the sill line for a walker below.
export function study(work:YardWork,windows:Hole[]){
  const cloth=new Textiles()
  for(const o of windows)casement(work,cloth,o)
  const {body,trim}=work,wood=body.wood
  const put=dress(f),centre=span*.5,desk=windows[0].x,caseX=windows[1].x+.271
  const sill=windows[0].y,floor=sill-.667,ceiling=sill+2.918
  const plaster=body.get('whitewash'),height=ceiling-floor,mid=(ceiling+floor)*.5
  plaster.box(0xe4cfad,f,centre,ceiling,-1.47,4.7,.095,2.864)
  plaster.box(0x9b8067,f,centre,mid,-2.889,4.67,height,.118)
  plaster.box(0x8c785f,f,centre,floor,-1.48,4.7,.083,2.87)
  for(const s of sides){
    plaster.box(0xb39878,f,centre+s*2.311,mid,-1.427,.126,height,2.771)
    wood.box(putty,f,centre+s*2.229,ceiling-.198,-1.494,.178,.187,2.86)
  }
  wood.box(putty,f,centre,ceiling-.158,-2.779,4.537,.226,.221)
  const top=sill+.463
  wood.box(oak,f,desk,(floor+top)/2,-.821,1.173,top-floor,.69)
  wood.box(0x895737,f,desk,top-.036,-.696,1.363,.072,.894)
  trim.wood.box(0x443028,f,desk,top-.102,-.487,1.295,.069,.407)
  put('ledger',desk+.183,top,-.405,.134)
  put('inkstand',desk-.209,top,-.342,.114)
  put('quill',desk-.211,top+.086,-.338,2.818,1.171,0,-.496)
  put('stationery',desk-.431,top,-.7,.387)
  put('empireChair',desk+.211,floor,-1.539,2.828)
  for(const s of sides)wood.box(oak,f,caseX+s*.758,sill+.737,-1.31,.067,2.918,.397)
  wood.box(0x3e291d,f,caseX,sill+.76,-1.478,1.502,2.88,.059)
  for(let i=0;i<5;i++){
    const y=sill+.412+i*.416
    wood.box(0x794729,f,caseX,y-.029,-1.27,1.591,.058,.414)
    if(i===4)break
    for(const d of [-1,0,1]){
      const x=caseX+d*.473
      put((d+2*i)%3?'calf':'volumes',x,y,-1.208,.04*d,.883,0,0,i%2?0xcab5a5:0xf7eed3)
    }
  }
  put('books',windows[1].x+.126,sill+.016,-.338,-.087,.86)
  cloth.finish(trim.group)
}
