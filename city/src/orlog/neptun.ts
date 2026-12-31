import type {Batch,Frame} from '../geometry'
import {lines} from '../holmen/yard/hull'
import {sides} from '../mason'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {stocks} from './site'

const tar=0x282522,rail=0x956d41,oak=0x805733
const paint=[0x302e2c,0x343130,0x2c2a29]
const copper=[0xa15f42,0x9e5e40,0x94563e,0x9f6244,0x985a3d]

// Neptun was still on the stocks. Kloss shows a sheer dark side with
// a copper waterline, and the June press specifically excludes gunports.
// About 20 m overall is an estimate, including the overhanging transom.
export function neptun({body,trim}:YardWork,f:Frame,bed:(x:number)=>number,b:Batch){
  const bow=11.2,length=16.48
  const at=lines({...stocks,f,bed,bow,length,half:2.724,rise:3.595})
  const p=f.pos
  const stations=26,rows=18
  // The sheathing follows the waterline rather than the rising rail.
  // Aft, the deadwood brings the bottom much closer to that line.
  const cut=(i:number,j:number)=>{
    const t=i/stations
    const water=.593-.097*(1-t)**4-.07*t**2-.303*t**5
    return j<10?water*j/10:water+(1-water)*(j-10)/(rows-10)
  }
  for(const s of sides){
    for(let i=0;i<stations;i++){
      const a=i/stations,z=(i+1)/stations
      for(let j=0;j<rows;j++){
        const hue=j<10?copper[(i+j*3)%5]:paint[(j+Math.floor(i/6))%3]
        b.quad(hue,at(a,cut(i,j),s),at(a,cut(i,j+1),s),
          at(z,cut(i+1,j+1),s),at(z,cut(i+1,j),s),.18,.39)
      }
      beam(b,tar,at(a,.697,s),at(z,.697,s),.151,.146,0)
      beam(b,rail,at(a,1,s),at(z,1,s),.185,.113,0)
      // The unrigged deck sits below the caprail.
      b.quad(0xaa804f,at(a,.82,0),at(a,.82,s),at(z,.82,s),at(z,.82,0),.34,.83)
      if(i%2===1)beam(trim.wood,oak,at(a,.82,s,-.061),at(a,1,s,-.061),.081,.087,0)
    }
  }
  for(let j=0;j<rows;j++){
    const a=cut(stations,j),z=cut(stations,j+1)
    b.quad(j<10?copper[j%5]:paint[j%3],at(1,a,-1),at(1,z,-1),at(1,z,1),at(1,a,1))
    beam(b,j<10?copper[1]:tar,at(0,cut(0,j),0),at(0,cut(0,j+1),0),.174,.162,0)
  }
  beam(b,rail,at(1,1,-1),at(1,1,1),.177,.122)
  beam(b,oak,p(bow-.08,bed(bow)+.412,0),p(bow+length,bed(bow+length)+.412,0),.27,.407)
  // Sternpost and deadwood join the upswept run to the keel.
  for(const s of sides){
    const foot=p(bow+length,bed(bow+length)+.581,.091*s)
    b.tri(copper[2],foot,at(.59,0,s),at(1,0,s))
    beam(b,copper[1],foot,at(1,cut(stations,10),0),.18,.169,0)
  }
  // Low coamings with timber gratings and the empty mast partner.
  for(const t of [.331,.635,.815]){
    const [x,y,z]=at(t,.82,0)
    const u=(x-f.x)*f.dx+(z-f.z)*f.dz
    if(t===.331){
      body.wood.box(rail,f,u,y+.058,0,.52,.188,.55)
      body.wood.post(tar,[x,z],y+.15,y+.167,.184,.184,10)
    }else{
      body.wood.box(tar,f,u,y+.064,0,1.47,.226,1.124)
      for(let j=-5;j<=5;j++)trim.wood.box(rail,f,u+j*.129,y+.2,0,.084,.057,1.093)
    }
  }
  for(const s of sides){
    for(let i=0;i<6;i++){
      const x=1.273*(10+2*i)
      const t=(x-bow)/length
      const foot=p(x,bed(x)+.24,s*4.135)
      beam(b,oak,foot,at(t,.63,s),.209,.181)
      beam(b,tar,p(x-.326,bed(x)+.183,s*4.135),p(x+.326,bed(x)+.183,s*4.135),.32,.16)
    }
  }
  const top=at(.2,1,1)
  const u=(top[0]-f.x)*f.dx+(top[2]-f.z)*f.dz
  const n=(top[0]-f.x)*f.dz-(top[2]-f.z)*f.dx
  const rung=(t:number,s:number)=>p(u+s*.273,bed(u)+.14+t*(top[1]-bed(u)-.14),n+1.661*(1-t))
  for(const s of sides)beam(b,oak,rung(0,s),rung(1.102,s),.082,.085,0)
  for(let i=1;i<15;i++)beam(trim.wood,rail,rung(i/15,-1),rung(i/15,1),.067,.056,0)
}
