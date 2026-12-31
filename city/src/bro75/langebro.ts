import {along,dist,type Frame,type P,random} from '../geometry'
import {waterline} from '../landing'
import {rod} from '../moulding'
import {beam,type Docks} from '../timbers'

const oak=0x735235,tar=0x483a30,iron=0x493d32,white=0xe0cda0,red=0x983f2c

// A raised toll arm at the Bomhus end of Langebro. The pivot stays in
// the line of the rail and the short counterweight swings over water.
export function tollBar({iron:metal,pine}:Docks,f:Frame,length:number,edge:number){
  const u=length-.49
  const p=(n:number,y:number,x=0)=>f.pos(u+x,y,n)
  const h=1.386
  for(const s of [-1,1]){
    const n=s*edge
    for(const x of [-.141,.141]){
      beam(pine,oak,p(n,-.258,x),p(n,s>0?1.783:1.55,x),.179,.197,.014,f)
      for(let j=0;j<4;j++)beam(pine,j%2?white:red,p(n,.346+j*.217,x),
        p(n,.557+j*.217,x),.187,.206,.006,f)
      for(const y of [.271,1.224])metal.box(iron,f,u+x,y,n,.193,.084,.234)
    }
    rod(metal,iron,p(n,.285,-.247),p(n,.285,.247),.038,8)
    if(s<0)rod(metal,iron,p(n,h-.114,-.242),p(n,h-.114,.242),.049,8)
  }
  rod(metal,iron,p(edge,h,-.272),p(edge,h,.272),.068,9)
  const a=1.397
  const at=(d:number)=>p(edge-d*Math.cos(a),h+d*Math.sin(a))
  const step=(2*edge+.31)/13
  for(let i=0;i<13;i++)beam(pine,i%2?red:white,at(step*i),at(step*(i+1)),.156,.155,.009)
  beam(pine,red,at(-1.217),at(.16),.172,.163,.009)
  beam(pine,tar,at(-1.255),at(-.557),.324,.322,.016)
  for(const x of [-1.104,-.659])beam(metal,iron,at(x),at(x+.086),.337,.331,.007)
}

// Outside Rysensteen the estakade sheltered the bathing water. A timber
// boom closes the gap between the two runs of piles.
export function stockade(d:Docks){
  const a:P=[-83.6,720.52],b:P=[176.3,848.74],f=along(a,b)
  const l=dist(a,b),g=l*.596
  const rnd=random(1817),wood=d.pine
  const post=(x:number,y:number,r:number)=>{
    const at=f.point(x,0)
    wood.post(rnd()>.5?0x624a38:0x534135,at,waterline-.211,y,r,r*.89,6)
    wood.post(0x887057,at,y,y+.154,r*.891,.027,6)
  }
  for(const [from,to] of [[0,g-5.22],[g+5.22,l]]){
    const count=Math.ceil((to-from)/1.826)
    for(let i=0;i<=count;i++){
      const x=from+(to-from)*i/count
      const head=i===0||i===count
      post(x,head?1.47:.659+rnd()*.367,head?.276:.141+rnd()*.055)
      if(i%5===0)beam(wood,tar,f.pos(x,waterline-.147,-1.62),f.pos(x,.511,-.093),.201,.217,0)
    }
    for(const y of [.262,-.548])wood.box(tar,f,(from+to)/2,y,.139,to-from,.173,.121)
  }
  beam(wood,oak,f.pos(g-5.26,-.1,.182),f.pos(g+5.26,-.1,.182),.251,.275)
}
