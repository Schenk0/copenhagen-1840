import type {Group} from 'three'
import {along} from '../geometry'
import {Work,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {panelling,room,storefront} from '../openShop'
import {vaertshuus} from '../shopfront'
import {bar,table,hearth} from './plan'

const {f,w,pt,ceiling,floor,depth,thickness:d}=vaertshuus
export const side=along(pt(d,0),pt(d,-depth))
export const opposite=along(pt(w-d,-depth),pt(w-d,0))
const oak=0xa47345,elm=0xc0935d,walnut=0x613b26,brass=0xc3914c
const green=0x415950,pine=0x6a8072,edge=0x30443f

function walls(b:Work){
  const {wood,iron}=b
  room(b,vaertshuus,0xecd9b2,0xe6b786)
  storefront(b,vaertshuus,0x314d46,0xe8e5d7,[])
  panelling(b,pt(d,-.341),pt(d,-4.271),floor,.963,pine,green)
  panelling(b,pt(w-d,-5.911),pt(w-d,-.341),floor,.963,pine,green)
  panelling(b,pt(4.44,-.346),pt(d,-.346),floor,.651,pine,green)
  for(const s of sides)wood.box(walnut,f,w/2+s*(w/2-d),ceiling-.133,-depth/2,.222,.212,depth)
  for(let i=0;i<7;i++){
    const n=-.721-1.225*i
    wood.box(i%3?0x805034:0x67452e,f,w/2,ceiling-.085,n,w-.384,.183,.141)
    for(const s of sides){
      const u=w/2+s*(w/2-d-.166)
      wood.box(walnut,f,u,ceiling-.227,n,.353,.104,.171)
      wood.box(oak,f,u-s*.066,ceiling-.193,n,.426,.053,.184)
    }
  }
  // The door to the yard stays shut behind the set of casks.
  const x=1.909
  wood.box(edge,f,x,floor+1.073,-depth+.02,1.271,2.146,.083)
  for(const s of sides){
    const u=x+s*.572
    wood.box(pine,f,u,floor+1.063,-depth+.073,.117,2.126,.103)
    iron.box(0x413323,f,x-.459,floor+1.016+s*.666,-depth+.096,.142,.054,.047)
  }
  for(const [h,y] of [[.453,.697],[1.457,1.094]]){
    raised(wood,green,f,x,floor+h,-depth+.063,.903,y,.049,.015)
    raised(wood,pine,f,x,floor+h,-depth+.097,.788,y-.105,.043,.027)
  }
  wood.box(green,f,x,floor+2.106,-depth+.078,1.317,.124,.151)
  iron.box(0x43372d,f,x+.471,floor+.982,-depth+.117,.048,.154,.034)
  rod(iron,brass,f.pos(x+.471,floor+1.014,-depth+.124),f.pos(x+.471,floor+1.014,-depth+.18),.026)
}

function oakTable({wood,iron}:Work){
  const {x,n,width,depth,top,seat}=table
  for(let i=-1;i<=1;i++)
    wood.box([0xb68756,0xc49966,0xbe9060][i+1],f,x,top-.026,n+i*depth/3,width,.052,depth/3-.002)
  for(const s of sides){
    const leg=x+s*(width/2-.157)
    wood.box(oak,f,leg,top-.104,n,.055,.12,depth-.203)
    wood.box(0x946139,f,x,top-.104,n+s*.332,width-.283,.118,.053)
    for(const t of sides){
      wood.box(oak,f,leg,floor+.372,n+t*.332,.089,.744,.088)
      iron.box(0x44332a,f,leg,top-.106,n+t*.378,.016,.016,.009)
    }
    const at=n+s*seat
    wood.box(elm,f,x,floor+.419,at,width-.166,.056,.325)
    wood.box(walnut,f,x,floor+.328,at,width-.478,.129,.054)
    // Each end board has the little inverted V cut out at its foot.
    for(const t of sides){
      const u=x+t*(width/2-.247)
      wood.box(oak,f,u,floor+.255,at,.062,.293,.276)
      for(const a of sides){
        const p=f.pos
        const base=(h:number,z:number)=>p(u+a*.031,floor+h,at+z)
        for(const k of sides){
          wood.quad(oak,base(0,k*.068),base(0,k*.138),base(.11,k*.138),base(.11,0))
          wood.quad(oak,base(0,k*.068),base(0,k*.138),p(u,floor,at+k*.138),p(u,floor,at+k*.068))
        }
        wood.quad(oak,base(0,a*.138),base(.11,a*.138),p(u-a*.031,floor+.11,at+a*.138),p(u-a*.031,floor,at+a*.138))
      }
    }
  }
}

export const cabinet={left:2.86,right:5.937,front:-7.936,top:floor+.867}

function serving({wood,iron}:Work){
  const {l,r,n,depth:d,top}=bar,u=(l+r)/2,front=n+d/2
  wood.box(walnut,f,u,floor+.452,n,r-l-.119,.887,d-.153)
  for(let i=0;i<5;i++){
    const span=(r-l-.113)/5,x=l+.056+span*(i+.5)
    raised(wood,edge,f,x,floor+.453,front-.082,span-.008,.654,.044,.01)
    raised(wood,green,f,x,floor+.453,front-.046,span-.059,.607,.035,.016)
    raised(wood,pine,f,x,floor+.453,front-.015,span-.165,.501,.031,.023)
  }
  wood.box(oak,f,u,floor+.074,front-.036,r-l,.148,.116)
  for(let i=-1;i<=1;i++)
    wood.box(i===0?0x925831:oak,f,u,top-.036,n+i*d/3,r-l,.072,d/3-.002)
  course(wood,walnut,f,l+.024,r-.024,top,[[-.183,front-.092],[-.145,front-.014],[-.124,front-.014],[-.104,front+.013],[-.073,front+.013],[-.073,front-.083]])
  const {left:a,right:b,front:z,top:h}=cabinet
  wood.box(0x543726,f,(a+b)/2,floor+.425,-8.302,b-a,.858,.628)
  for(let i=0;i<4;i++){
    const x=a+(b-a)*(i+.5)/4
    raised(wood,oak,f,x,floor+.468,z-.058,.736,.628,.034,.023)
    raised(wood,walnut,f,x,floor+.468,z-.032,.635,.53,.019,.016)
    iron.box(brass,f,x,floor+.594,z,.072,.076,.031)
  }
  wood.box(oak,f,(a+b)/2,h-.036,z-.328,b-a+.058,.072,.691)
  wood.box(0x61442d,f,(a+b)/2,h+.741,-8.556,b-a,1.527,.116)
  for(const x of [a,4.369,b])wood.box(walnut,f,x,h+.752,-8.334,.071,1.521,.48)
  for(const y of [h+.432,h+.931])
    wood.box(oak,f,5.146,y-.026,-8.283,1.556,.052,.435)
  wood.box(oak,f,(a+b)/2,h+1.493,-8.288,b-a+.113,.108,.598)
  wood.box(elm,f,(a+b)/2,h+1.541,-8.287,b-a+.18,.034,.683)
  for(const s of sides){
    const z=-8.213+s*.196
    wood.box(walnut,f,3.613,h+.132,z,1.421,.264,.127)
    for(const x of [3.234,3.953])
      wood.box(oak,f,x,h+.263,z,.411,.061,.14)
  }
}

// A broad plaster smoke hood above a cold brick hearth.
function chimney(b:Work){
  const {x,width,depth}=hearth,{stone,iron,wood}=b
  const p=side.pos,red=b.get('red'),wash=b.get('whitewash')
  const h=floor+1.857
  stone.box(0x8e7561,side,x,floor+.042,.496,width+.064,.082,.997)
  red.box(0x5c4234,side,x,floor+.812,.102,width-.155,1.601,.214)
  for(const s of sides){
    const u=x+s*(width/2-.145)
    red.box(0xab6846,side,u,floor+.909,.441,.246,1.693,.882)
    wash.box(0xe4cfa8,side,u,floor+.896,.812,.253,1.661,.146)
    stone.box(0x805d40,side,u,floor+1.63,.469,.32,.151,.948)
  }
  wood.box(walnut,side,x,h-.14,.427,width+.094,.201,depth)
  wood.box(oak,side,x,h-.051,.432,width+.17,.103,depth+.106)
  const l=width/2,r=.564
  const base=(s:number,n:number)=>p(x+s*l,h,n)
  const crown=(s:number,n:number)=>p(x+s*r,ceiling,n)
  wash.quad(0xdac29b,base(-1,.882),crown(-1,.536),crown(1,.536),base(1,.882))
  for(const s of sides)wash.quad(0xd8bd92,base(s,-.044),base(s,.882),crown(s,.536),crown(s,-.044))
  rod(iron,0x3c3028,p(x-.883,h-.381,.595),p(x+.883,h-.381,.595),.021,8)
}

export function tavernRoom(group:Group){
  const body=new Work()
  walls(body)
  oakTable(body)
  serving(body)
  chimney(body)
  body.finish(group,'Kochs Værtshuus',vaertshuus.centre,96)
}
