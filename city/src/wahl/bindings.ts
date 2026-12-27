import * as T from 'three'
import {Batch,random,type Frame,type P} from '../geometry'
import type {Work} from '../mason'
import {paint} from '../materials'
import {wahl} from '../shopfront'
import {cases,frieze,shelves} from './room'

// One atlas for the different bindings. Light on the rounded backs comes
// from the geometry, including the much narrower strips at the shoulders.
const skins=[
  '#8a492c','#623525','#744231','#b58049','#662e23','#573828','#bba181','#904833',
  '#77432a','#a0653e','#793324','#55543b','#303d3b','#7b4d2d','#af8760','#6d503d',
  '#374d52','#7b2c28','#6b7b68','#654b31','#99603a','#8e704d','#b0874e','#523529',
  '#c6ac7d','#85573d','#625e52','#bdb395','#5d725f','#7d8074','#949386','#c0a472'
]
const fields=['Historie','Reiser','Digte','Lære','Lov','Psalmer','Samling','Skrifter']
const numbers=['I','II','III','IV','V','VI']
function calfskin(){
  const rand=random(486)
  return paint(1024,512,g=>{
    for(const [i,colour] of skins.entries()){
      g.save()
      g.translate((i%16)*64,(i>>4)*256)
      g.beginPath()
      g.rect(0,0,64,256)
      g.clip()
      g.fillStyle=colour
      g.fillRect(0,0,64,256)
      // Mottled calf, and foxing on the pale paper covers.
      for(let j=0;j<170;j++){
        g.fillStyle=j%3?'#1f140f15':'#f2c4831c'
        g.beginPath()
        g.ellipse(64*rand(),256*rand(),.5+rand()*2.13,rand()*4.23,rand()*Math.PI,0,2*Math.PI)
        g.fill()
      }
      const paper=i>=26
      const gold=paper?'#352b20':i%3?'#f9d895':'#ecaf59'
      g.fillStyle=paper?'#efe3bc':i%4===0?'#36463d':i%2?'#69251d':'#341f16'
      const top=46+(i%3)*3
      g.fillRect(4,top,56,41)
      g.strokeStyle=gold
      g.lineWidth=1.28
      g.strokeRect(7,top+3,50,35)
      g.textAlign='center'
      g.textBaseline='middle'
      g.fillStyle=gold
      g.font='bold 11px Georgia, serif'
      g.fillText(fields[i%8],32,top+14,43)
      g.fillText(numbers[i%6],32,top+27,37)
      if(!paper){
        for(const y of [8,36,99,146,193,241]){
          g.fillStyle='#1f110b99'
          g.fillRect(0,y+1,64,5)
          g.fillStyle=gold
          g.fillRect(0,y,64,1.8)
          g.fillRect(0,y+5,64,.9)
          if(i%3===2&&y>65&&y<230){
            g.strokeRect(10,y+9,44,33)
            for(const x of [18,32,46]){
              g.beginPath()
              g.arc(x,y+26,x===32?6:2,0,Math.PI*2)
              g.fill()
            }
          }
        }
      }
      for(let k=0;k<84;k++){
        g.fillStyle=k%3===0?'#3f210f65':'#f5d39974'
        const x=rand()**3*16,y=rand()**3*38
        g.fillRect(k%2?x:63-x,k%5<2?y:255-y,1+rand()*2,rand()*4)
      }
      const shadow=g.createLinearGradient(0,0,64,0)
      for(const [u,a] of [[0,.77],[.08,.32],[.31,.02],[.64,0],[.94,.26],[1,.77]]){
        shadow.addColorStop(u,'rgba(24,12,8,'+a+')')
      }
      g.fillStyle=shadow
      g.fillRect(0,0,64,256)
      g.restore()
    }
  },16)
}

export function shelvesOfBooks(body:Work){
  const backs=new Batch(),edges=body.get('chips'),rand=random(1840118)
  const {floor}=wahl
  function book(wall:Frame,x:number,y:number,n:number,skin:number,width:number,h:number,lean:number){
    const u=(skin%16+.048)/16,v=(skin<16?.505:.005)
    const uv=(a:number,b:number):P=>[u+(1-a)*.904/16,v+b*.49]
    const shoulder=Math.min(.012,width*.23)
    const pt=(a:number,b:number,t:number)=>wall.pos(x+width*a+b*lean,y+b*h,n+t)
    const tone=rand()<.48?0xe8dbcf:0xffffff
    const low=pt(0,0,-shoulder),high=pt(0,1,-shoulder)
    let l=low,r=high,t=0
    for(const end of [.225,.775,1]){
      const z=end===1?-shoulder:0
      const a=pt(end,0,z),b=pt(end,1,z)
      backs.tri(tone,l,r,b,uv(t,0),uv(t,1),uv(end,1))
      backs.tri(tone,b,a,l,uv(end,1),uv(end,0),uv(t,0))
      l=a
      r=b
      t=end
    }
    const length=-Math.min(.242,h*.725)
    edges.quad(0xd0b890,high,pt(0,1,length),pt(1,1,length),r)
    edges.quad(0x754533,low,pt(0,0,length),pt(0,1,length),high)
    edges.quad(0x5d3925,l,r,pt(1,1,length),pt(1,0,length))
  }
  for(const {wall,bays,span} of cases)for(let i=0;i<bays;i++)for(let row=0;row<shelves.length;row++){
    const y=shelves[row],slot=(shelves[row+1]??frieze)-y-.048
    const gap=rand()<.225?.091+rand()*.235:0
    const end=span*(i+1)-.047-gap
    let x=span*i+.051
    while(x<end-.019){
      const set=rand()<.35?3+Math.floor(rand()*7):1
      const skin=Math.floor(rand()*skins.length)
      const h=slot*(.654+rand()*.337),thick=.017+rand()*.039
      const front=.291+rand()*.057
      for(let j=0;j<set&&x<end-.019;j++){
        const w=Math.min(thick,end-x)
        const lean=(end-x<.074&&gap>.15)?Math.min(.079,gap*.31):0
        book(wall,x,floor+y,front+rand()*.011,skin,w,h*(.977+rand()*.023),lean)
        x+=w+.0012
      }
    }
  }
  const leather=new T.MeshStandardMaterial({map:calfskin(),vertexColors:true,side:T.DoubleSide,roughness:.693})
  backs.mesh(body.group,leather)
}
