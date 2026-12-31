import {frame,type Frame,type P} from '../geometry'
import {legend,shifted,sides,type Work} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {leaf} from '../nyhavn/lodging/joinery'
import {recess,type Hole} from '../palace/masonry'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import type {Stair} from '../cellarStairs'

const dark=0x43382e,green=0x364b42,gold=0xd4a55e,iron=0x433c36

// Closed cellar doors, a half flight below the pavement. The source gives
// the relationship between the steps, signs and displays, not the bay.
export function cellar(work:YardWork,cuts:Hole[],stairs:Stair,merchant:string,sign:string,food=true){
  const {body,trim}=work,{x,f,run,half,drop}=stairs
  const count=food?6:5,top=food?1.612:1.393,c=food?green:dark
  const o={x,y:-.09,w:2*half,h:top+.09}
  cuts.push(o)
  recess(body.stone,f,{...o,y:-drop,h:top+drop},0x89705c,.32)
  for(const s of sides){
    const u=x+s*(half+.062)
    leaf(work,shifted(f,x+(s<0?-half:0),-.273),half,-drop,top+drop,c,s<0)
    body.stone.box(0x958470,f,u,.055-drop*.5,run*.5,.148,drop+.221,run+.078)
    raised(body.stone,0xb7a58d,f,u,top*.5,0,.151,top,.131,.021)
    for(const n of [.087,run*.473,run-.066]){
      const foot=f.pos(u,.123,n),head=f.pos(u,.935,n)
      rod(trim.iron,iron,foot,head,.023)
      turnings(trim.iron,iron,f,u,n,[[.114,.062],[.174,.062],[.226,.027],[.781,.025],
        [.814,.039],[.826,.039],[.892,.024],[.963,.046],[.997,0]],8)
    }
    rod(body.iron,iron,f.pos(u,.911,0),f.pos(u,.911,run),.029)
  }
  for(let i=0;i<count;i++){
    const height=drop*(1-i/count)
    const n=run*(count-i-.5)/count
    body.stone.box(0x756a5b,f,x,-drop+height*.5-.104,n,2*half+.042,height+.107,run/count+.013)
    body.stone.box(0xb29f84,f,x,-i*drop/count-.042,n,2*half+.017,.083,run/count+.025)
  }
  body.stone.box(0xa1917e,f,x,-drop-.052,-.15,half*2,.128,.362)
  legend(trim,f,x,top+.249,.126,1.825,.414,[merchant])
  // A projecting trade sign can be read from either side along the walk.
  const u=x-half-.337,arm=1.167
  rod(body.iron,iron,f.pos(u,2.831,0),f.pos(u,2.831,arm+.193),.026)
  rod(trim.iron,iron,f.pos(u,3.47,0),f.pos(u,2.831,.911),.017)
  for(const n of [.263,1.043])rod(trim.iron,iron,f.pos(u,2.858,n),f.pos(u,2.493,n),.012)
  for(const s of sides){
    const face=frame(f.point(u-.043*s,.654),f.dz*s,-f.dx*s)
    legend(trim,face,0,2.365,.021,1.114,.449,[sign],!food)
  }
}

// Brass tea urn and steam coffee pot, exhibits 232 and 233 in the 1840
// industrial exhibition. The prices and materials survive, the shapes are ours.
function brass(b:Work,f:Frame,x:number,y:number,n:number,urn:boolean){
  const form:P[]=urn?
    [[0,.106],[.022,.119],[.051,.077],[.134,.063],[.185,.147],[.303,.151],[.353,.103],
     [.362,.125],[.383,.125],[.416,.062],[.429,.019],[.455,.036],[.467,0]]:
    [[0,.097],[.021,.096],[.046,.082],[.152,.089],[.173,.112],[.306,.092],[.318,.108],
     [.332,.103],[.373,.017],[.389,.023],[.401,0]]
  turnings(b.iron,gold,f,x,n,form.map(([h,r])=>[h+y,r]),16)
  const p=(u:number,h:number)=>f.pos(x+u,y+h,n)
  for(const s of urn?sides:[1]){
    const a=urn?.119:.082,r=a+.08
    rod(b.iron,gold,p(s*a,.312),p(s*r,.341),.013)
    rod(b.iron,dark,p(s*r,.341),p(s*(r+.017),.241),.017)
    rod(b.iron,gold,p(s*(r+.017),.241),p(s*a,.211),.012)
  }
  if(urn){
    rod(b.iron,gold,p(0,.201),f.pos(x,y+.201,n+.227),.018)
    rod(b.iron,gold,f.pos(x,y+.152,n+.212),f.pos(x,y+.245,n+.212),.013)
    rod(b.iron,dark,f.pos(x-.047,y+.256,n+.212),f.pos(x+.047,y+.256,n+.212),.014)
  }else{
    rod(b.iron,gold,p(-.066,.226),p(-.157,.299),.03)
    rod(b.iron,gold,p(-.157,.299),p(-.193,.302),.021)
  }
}

export function display({body,trim}:YardWork,f:Frame,cuts:Hole[],x:number,kind:'vinegar'|'spices'|'brass'|'linen'|'wool'|'meal'|'hardware'){
  const hardware=kind==='hardware',high=kind==='linen'||kind==='wool',c=high?0x364453:kind==='brass'?dark:green
  const y=hardware?2.176:high?.923:.264,h=hardware?1.563:high?2.178:kind==='brass'?1.13:1.319,w=hardware?1.213:high?1.347:1.211
  const pos=(u:number,v:number,n:number)=>f.pos(x+u,y+v,n),l=w*.5
  const o={x,w,h,y}
  cuts.push(o)
  recess(body.wood,f,o,c,.968)
  body.wood.box(0x302720,f,x,y+h*.5,-.976,w+.035,h+.041,.047)
  for(const s of sides){
    body.wood.box(c,f,x+l*s,y+h*.5,-.021,.123,h+.176,.165)
    body.wood.box(c,f,x,y+(s>0?h:0),-.02,w+.171,.103,.155)
  }
  const level=hardware?.755:high?.856:h*.56,put=dress(f)
  for(const v of [0,level]){
    body.wood.box(0x997149,f,x,y+v-.029,-.517,w,.059,.832)
    if(high){
      const linen=kind==='linen'
      put('bolts',x+.19,y+v,-.563,3.126,1.044,0,0,linen?0xffedd2:0xb8cdda)
      for(let j=0;j<6;j++){
        const colour=linen?[0xb3a38b,0xe3dbc1,0xcbbea4]:[0x5d3734,0x354c56,0x927c50]
        raised(trim.get('floorboards'),colour[j%3],f,x-.365+(j%2)*.032,y+v+.049+j*.094,-.837,.411,.109,.605-j*.005,.037)
      }
    }else if(kind==='meal'){
      for(let i=0;i<3;i++){
        const u=x+(i-1)*.356,base=y+v
        if(!v)put('sack',u,base,-.368+.049*Math.cos(x+i),.726*x-i*.34,.696+.067*Math.sin(x*3+i))
        else{
          const colour=[0xb7a078,0xe6be72,0xf5ebca][(i+Math.floor(x))%3]
          turnings(trim.wood,0x96663f,f,u,-.327,[[base,.116],[base+.178,.152],[base+.193,.142]],12)
          turnings(trim.stone,colour,f,u,-.327,[[base+.186,.141],[base+.241,.076],[base+.261,0]],12)
        }
      }
    }else if(kind==='brass'||hardware){
      const single=hardware&&Math.floor(x)%3===(v?1:0)
      brass(trim,f,single?x:x-.238,y+v,-.415,single||v===0)
      if(!single)brass(trim,f,x+.223,y+v,-.419,v!==0)
    }else if(kind==='vinegar'&&v===0){
      put('cask',x-.256,y,-.492,-.322,.756)
      put('cask',x+.269,y,-.484,.229,.655)
    }else{
      for(let i=0;i<5;i++){
        const u=x+(i-2)*.213,base=y+v,peak=base+.313+.046*((i+v*5)%3)
        const paint=[0x764331,0xc7ac75,0x605031,0x5c7366][(i+(v?1:0))%4]
        turnings(trim.stone,paint,f,u,-.318,[[base,.084],[base+.047,.098],[peak-.089,.098],
          [peak-.032,.045],[peak,.043],[peak,0]],10)
        turnings(trim.wood,dark,f,u,-.318,[[peak-.009,.048],[peak+.024,.049],[peak+.031,0]],9)
        trim.wood.box(0xe4cf99,f,u,base+.147,-.228,.115,.086,.016)
      }
    }
  }
  for(const s of sides)body.wood.box(c,f,x+s*w/6,y+h*.5,-.041,.039,h,.058)
  for(const v of high?[level,1.526]:[level])body.wood.box(c,f,x,y+v,-.039,w,.054,.072)
  body.get('crownGlass').quad(0xc9bdac,pos(-l,0,-.093),pos(-l,h,-.093),pos(l,h,-.093),pos(l,0,-.093))
  body.stone.box(0xbbaa8f,f,x,y-.104,-.172,w+.184,.113,.691)
}
