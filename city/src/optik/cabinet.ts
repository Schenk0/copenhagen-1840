import {along,type V} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {turnings} from '../trinity/carving'
import {tau} from './optics'
import {axis,point,pos,room,stand,test} from './plan'
import {caseTable,cherry,ebony,mahogany,shelf,specimens} from './room'
import {brass,ivory} from './street'

// A divided packing tray, with empty cells and a few bright crystal groups.
function minerals({wood,iron,stone}:Work,cloth:Textiles){
  const f=specimens,y=shelf,p=f.pos,put=dress(f)
  put('ledger',.401,y,-.294,-.069,1.176)
  put('ink',.364,y,-.639,.113)
  put('stationery',2.722,y,-.225,.118,1.309)
  put('wicker',2.903,y,-.585,-.048,.965)
  wood.box(cherry,f,1.64,y+.022,-.426,1.593,.044,.742)
  for(const s of sides)wood.box(0xbd8855,f,1.64,y+.083,-.426+s*.357,1.609,.167,.029)
  for(let i=0;i<5;i++){
    const u=.854+.393*i
    wood.box(0xb27b43,f,u,y+.098,-.426,.029,.139,.693)
    if(i===4)continue
    for(const j of [0,1]){
      const x=u+.1965,n=-.59+j*.333
      const colour=[0x92bdc7,0x765186,0xb07733,0x63805d,0x579483,0xdcdcce][i+4*j]
      if(!colour)continue
      cloth.patch(0xe6cc9f,8,7,[.429,.378],(a,b)=>p(x+(a-.5)*.352,
        y+.058+.084*(2*a-1)**4+.086*(2*b-1)**4+.023*Math.sin(16*a+17*b),n+(b-.5)*.318))
      stone.post(0x736356,f.point(x,n),y+.061,y+.135,.114,.091,7)
      for(let k=0;k<6;k++){
        const a=tau*k/6+i+j,h=.129+.144*(.5+.5*Math.cos(a*2.7+j*3))
        const at=(t:number,r:number,m:number):V=>p(x+m*Math.cos(a)+r*Math.sin(t),
          y+h,n+m*Math.sin(a)+r*Math.cos(t))
        const tip=at(0,0,.097)
        tip[1]+=.055
        for(let q=0;q<6;q++){
          const side=(v:number)=>at(v*tau/6,.039,.079)
          const base=(v:number)=>p(x+.046*Math.cos(a)+.045*Math.sin(v*tau/6),y+.094,n+.046*Math.sin(a)+.045*Math.cos(v*tau/6))
          iron.quad(colour,base(q),base(q+1),side(q+1),side(q))
          iron.tri(colour,side(q),side(q+1),tip)
        }
      }
    }
  }
  wood.box(0xb27b43,f,1.64,y+.102,-.426,1.574,.131,.024)
  wood.box(ivory,f,1.64,y+.091,-.051,.473,.12,.021)
  lettering(iron,ebony,f,1.64,y+.053,-.036,'SORØ',.074,.379)
}

function refraction({wood,iron}:Work){
  const f=along(point(test.left,8.802),point(test.left,9.802))
  const p=(u:number,v:number)=>f.pos(u,2.326+v,.082)
  raised(wood,mahogany,f,0,2.326,0,1.506,1.044,.068,.018)
  raised(iron,brass,f,0,2.326,.061,1.415,.971,.014,.006)
  wood.box(0xf4deaf,f,0,2.326,.077,1.377,.928,.006)
  const ink=0x594334
  const lines=(a:number,b:number,x:number,h:number)=>rod(iron,ink,f.pos(a,2.326+b,.086),f.pos(x,2.326+h,.086),.004,4)
  wood.tri(0x91acac,p(.303,.024),p(.135,.335),p(-.033,.024))
  lines(.303,.024,.135,.335)
  lines(.135,.335,-.033,.024)
  lines(-.033,.024,.303,.024)
  lines(.579,.055,.218,.178)
  lines(.218,.178,.047,.178)
  for(const [i,c] of [0xae3e2d,0xd26625,0xecc53d,0x668349,0x3c7885,0x3e527f,0x744478].entries()){
    iron.tri(c,p(.047,.178),p(-.577,.052-i*.022),p(-.577,.03-i*.022))
  }
  lettering(iron,ink,f,.111,2.706,.088,'I.',.042,.082)
  lettering(iron,ink,f,.484,2.211,.088,'II.',.042,.121)
  for(const s of sides){
    const arc=(a:number)=>p(.133+s*.049*Math.cos(a),-.243+.143*Math.sin(a))
    for(let i=0;i<10;i++){
      const a=i*Math.PI/10-Math.PI*.5,b=a+Math.PI/10
      wood.tri(0x87a7a4,p(.133,-.243),arc(a),arc(b))
      rod(iron,ink,arc(a),arc(b),.004,4)
    }
    const y=-.243+s*.09
    lines(.568,y,.133,y)
    lines(.133,y,-.578,-.243-s*.133)
  }
  lines(.568,-.243,-.578,-.243)
  const g=caseTable,x=.431,n=-.286
  wood.box(mahogany,g,x,shelf+.033,n,.329,.066,.288)
  turnings(iron,brass,g,x,n,[[shelf+.066,.102],[shelf+.101,.047],[shelf+.116,.02],
    [shelf+.354,.02],[shelf+.391,.119],[shelf+.401,0]],10)
  const ends=sides.map(s=>[g.pos(x-.131,shelf+.401,n+s*.104),g.pos(x+.131,shelf+.401,n+s*.104),
    g.pos(x,shelf+.609,n+s*.104)] as const)
  for(const end of ends)iron.tri(0x92c4c0,...end)
  for(const j of [0,1]){
    iron.quad(j?0x476c77:0x688b9c,ends[0][j],ends[0][2],ends[1][2],ends[1][j])
    rod(iron,brass,ends[0][j],ends[1][j],.011)
  }
}

function drapery({iron,wood}:Work,cloth:Textiles){
  // A pair of tied curtains leaves the axis of the test glass clear.
  for(const x of [stand.x,9.824]){
    const d=test.back-.158,h=3.192
    rod(wood,mahogany,pos(x-.996,h,d),pos(x+.996,h,d),.021,8)
    for(const s of sides){
      rod(iron,brass,pos(x+s*.914,h,d),pos(x+s*.914,h,test.back),.016)
      const fold=(u:number,v:number)=>{
        const wave=u*tau*3+.341*Math.cos(4.6*v),span=.177+.832*(v-.641)**2
        return pos(x+s*(.903-span*u),h-.022-v*2.109+.017*v*Math.cos(wave),
          d+.043*Math.sin(wave)+.038*Math.sin(7*v)-.046)
      }
      cloth.patch(0x396566,17,9,[.688,2.127],fold,0,.235)
      cloth.patch(0xc8933e,17,1,[.341,.069],(u,v)=>{
        const [a,y,z]=fold(u,.624+v*.032)
        return [a+.006*axis.dz,y,z-.006*axis.dx]
      })
      for(let i=0;i<=3;i++)rod(iron,brass,pos(x+s*(.903-.513*i/3),h,d),fold(i/3,0),.007)
    }
  }
  const f=along(point(room.left,3.221),point(room.left,4.221))
  rod(wood,mahogany,f.pos(-1,2.951,.089),f.pos(1,2.951,.089),.023)
  cloth.patch(0x1e404a,32,5,[1.807,1.736],(u,v)=>f.pos((u-.5)*1.816,2.943-1.812*v,
    .092+.024*Math.cos(7*tau*u+.74*v)))
}

export function cabinet(work:Work){
  const cloth=new Textiles()
  minerals(work,cloth)
  refraction(work)
  drapery(work,cloth)
  cloth.finish(work.group)
}
