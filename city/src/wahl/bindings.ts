import * as T from 'three'
import {Batch,random,type Frame,type P,type V} from '../geometry'
import type {Work} from '../mason'
import {paint} from '../materials'
import {wahl} from '../shopfront'
import {cases,frieze,printBay,shelves} from './room'

// Two rows of twelve backs leave the last quarter of the atlas free
// for the marbled sheets used on the sides of half-bound volumes.
export const skins=[
  0x965437,0x653628,0xa4482c,0x293f47,0x83271d,0x905637,
  0x693725,0x782d23,0x38504a,0xb57d47,0xd3b88a,0x295659,
  0xbd905b,0x3e322a,0x883321,0x9d6135,0xa48c5d,0x5e6946,
  0xcfbc91,0x83989b,0x6a8083,0xa7a58d,0xab8063,0xb0b9a2
]
const fields=['Historie','Reiser','Digte','Lære','Lov','Psalmer','Samling','Skrifter']
const numbers=['I','II','III','IV','V','VI']

function marbling(g:CanvasRenderingContext2D,id:number){
  const palette=id?[0x39242a,0xad4731,0xc96c3a,0xeace94,0x512d25,0x537271,0xdebc85]:
    [0x1e363b,0x396067,0x879986,0xe4c792,0x32424a,0xc28b5e,0x8b4433,0xe7d2ab]
  const sheet=g.createImageData(256,256),data=sheet.data
  // A broad wave of red and a fine scalloped comb in blue-green.
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
    const u=x+6*Math.sin(.038*y)+Math.sin(.15*y+.062*x)
    const v=id?y+17*Math.sin(.213*u)+3*Math.sin(.164*u+.246*y):
      y+21*Math.abs(Math.sin(.166*u))**.35+10*Math.sin(.081*u+y*.045)
    const t=(id?.128:.37)*v+Math.sin(.074*u+.09*v)+.19*Math.sin(.24*u-.31*v)
    const c=palette[Math.floor(t+128)%palette.length],k=(y*256+x)*4
    data[k]=c>>16
    data[k+1]=(c>>8)&255
    data[k+2]=c&255
    data[k+3]=255
  }
  g.putImageData(sheet,768,id*256)
}

export function calfskin(){
  const rand=random(486)
  const map=paint(1024,512,g=>{
    for(const [i,colour] of skins.entries()){
      g.save()
      g.translate((i%12)*64,Math.floor(i/12)*256)
      g.beginPath()
      g.rect(0,0,64,256)
      g.clip()
      g.fillStyle='#'+colour.toString(16)
      g.fillRect(0,0,64,256)
      for(let j=0;j<175;j++){
        g.fillStyle=j%3?'#1f140f1b':'#f2c4831c'
        g.beginPath()
        g.ellipse(64*rand(),256*rand(),.5+rand()*2.13,rand()*4.23,rand()*Math.PI,0,2*Math.PI)
        g.fill()
      }
      const paper=i>=18,plain=i%5===1
      const gold=paper?'#352b20':i%3?'#f9d895':'#ecaf59'
      const top=paper?23+i%4*11:plain?46:37+i%3*6
      if(!plain){
        g.fillStyle=paper?'#efe3bc':i%4===0?'#36463d':i%2?'#69251d':'#341f16'
        g.fillRect(4,top,56,41)
      }
      g.strokeStyle=gold
      g.lineWidth=1.28
      if(!plain)g.strokeRect(7,top+3,50,35)
      g.textAlign='center'
      g.textBaseline='middle'
      g.fillStyle=gold
      g.font='bold 11px Georgia, serif'
      g.fillText(fields[i%8],32,top+14,43)
      g.fillText(numbers[i%6],32,top+27,37)
      if(!paper){
        const bands=plain?[9,15,223,236]:i%2?[8,33,96,164,221,243]:[7,28,97,145,193,241]
        for(const y of bands){
          g.fillStyle='#1f110b99'
          g.fillRect(0,y+1,64,5)
          g.fillStyle=gold
          g.fillRect(0,y,64,1.8)
          g.fillRect(0,y+5,64,.9)
          if(!plain&&i%3!==0&&y>=96&&y<200){
            const dy=i%2&&y===96?54:34
            g.strokeRect(8,y+9,48,dy)
            g.save()
            g.translate(32,y+9+dy/2)
            for(let k=0;k<8;k++){
              g.rotate(Math.PI/4)
              g.beginPath()
              g.ellipse(0,8,2.1,5,0,0,2*Math.PI)
              g.fill()
            }
            g.restore()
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
    marbling(g,0)
    marbling(g,1)
  },16)
  return new T.MeshStandardMaterial({map,vertexColors:true,side:T.DoubleSide,roughness:.693})
}

export function marbled(b:Batch,id:number,a:V,d:V,e:V,q:V,lo=0,hi=1){
  const l=.755,r=.995,v=.505-.5*id+lo*.49,t=.505-.5*id+hi*.49
  b.tri(0xffffff,a,d,e,[l,v],[l,t],[r,t])
  b.tri(0xffffff,a,e,q,[l,v],[r,t],[r,v])
}

type Back=(across:number,along:number,depth:number)=>V
export function spine(b:Batch,skin:number,width:number,at:Back,tone=0xffffff){
  const u=(skin%12+.048)/16,v=skin<12?.505:.005
  const uv=(a:number,h:number):P=>[u+(1-a)*.904/16,v+h*.49]
  const shoulder=Math.min(.012,width*.23)
  let t=0,l=at(0,0,-shoulder),r=at(0,1,-shoulder)
  for(const end of [.225,.775,1]){
    const z=end===1?-shoulder:0
    const a=at(end,0,z),d=at(end,1,z)
    b.tri(tone,l,r,d,uv(t,0),uv(t,1),uv(end,1))
    b.tri(tone,l,d,a,uv(t,0),uv(end,1),uv(end,0))
    l=a
    r=d
    t=end
  }
  return -shoulder
}

export function shelvesOfBooks(body:Work,backs:Batch){
  const edges=body.get('chips'),rand=random(1840118)
  const {floor}=wahl
  const tone=()=>rand()<.48?0xe8dbcf:0xffffff
  const leather=()=>Math.floor(rand()*18)
  function book(wall:Frame,x:number,y:number,n:number,id:number,width:number,h:number,angle=0){
    const c=Math.cos(angle),s=Math.sin(angle)
    const at:Back=(a,b,z)=>wall.pos(x+width*a*c+h*b*s,
      y+width*(s>0?1-a:-a)*s+h*b*c,n+z)
    const back=spine(backs,id,width,at,tone())
    const end=-Math.min(n-.062,.235,h*.697)
    edges.quad(id%4?0xdbbf91:0xa37650,at(0,1,back),at(0,1,end),at(1,1,end),at(1,1,back))
    for(const a of [0,1]){
      const l=at(a,0,back),u=at(a,1,back),v=at(a,1,end),r=at(a,0,end)
      edges.quad(skins[id],l,u,v,r)
      if(angle&&id<18){
        const b=back*.4+end*.185,t=end+.009
        const point=(h:number,n:number)=>at(a?1.005:-.005,h,n)
        marbled(backs,id%2,point(.024,b),point(.976,b),point(.976,t),point(.024,t))
      }
    }
  }

  // Set a few large volumes on their sides. Some have the fore-edge
  // facing out, catching daylight between two narrow projecting boards.
  function pile(wall:Frame,x:number,y:number,height:number,span:number){
    const count=Math.floor(2+rand()*4),thick=Math.min((height-.029)/count,.044)
    for(let i=0;i<count;i++){
      const id=leather(),h=thick*(.7+rand()*.3)
      const w=span*(.78+rand()*.19),n=.278+.072*rand(),t=w*.67
      const u=x+(rand()-.5)*(span-w)
      if(rand()<.43){
        edges.box(0xdac29b,wall,u,y+h*.5,n-t*.5,w-.01,h-.007,t-.01)
        for(const dy of [.002,h-.002])edges.box(skins[id],wall,u,y+dy,n-t*.5,w,.004,t)
      }else{
        const at:Back=(a,b,z)=>wall.pos(u+w*(b-.5),y+h*a,n+z)
        const z=spine(backs,id,h,at,tone())
        edges.quad(skins[id],at(1,0,z),at(1,1,z),at(1,1,-t),at(1,0,-t))
        for(const j of [0,1])edges.quad(0xd2b386,at(0,j,z),at(1,j,z),at(1,j,-t),at(0,j,-t))
      }
      y+=h+.0007
    }
  }

  for(const {wall,bays,span} of cases)for(let i=0;i<bays;i++)for(let row=0;row<shelves.length;row++){
    const base=shelves[row],y=floor+base,slot=(shelves[row+1]??frieze)-base-.046
    let l=span*i+.051,r=span*(i+1)-.051
    if(wall===cases[0].wall&&i===printBay&&row<4){
      if(row===1){
        pile(wall,l+.163,y,.211,.309)
        for(let j=0;j<5;j++)book(wall,r-.262+j*.05,y,.365+rand()*.038,[14,10,9,9,3][j],.048,.394+.123*rand())
      }
      continue
    }
    // A tilted group bears against one end of the case. Its real
    // horizontal pitch is greater than the thickness of a single book.
    if(rand()<.481){
      const sign=rand()>.5?1:-1,angle=sign*(.218+rand()*.384)
      const h=slot*(.636+rand()*.222),w=.022+rand()*.021
      const pitch=w/Math.cos(angle)+.001,count=1+Math.floor(rand()*4)
      const run=w*Math.cos(angle)+Math.abs(h*Math.sin(angle))+(count-1)*pitch
      const start=sign>0?r-run:l+Math.abs(h*Math.sin(angle))
      for(let j=0;j<count;j++){
        book(wall,start+j*pitch,y,.294+rand()*.051,leather(),w,h,angle)
      }
      if(sign>0)r-=run+.004
      else l+=run+.004
    }
    function rowStock(x:number,end:number){
      while(x<end-.019){
        const size=rand()<.25?2+Math.floor(rand()*5):1
        const id=rand()<(row<2?.236:.158)?18+Math.floor(rand()*6):leather()
        const h=slot*(.554+rand()*.432),thick=(id>=18?.013:.025)+rand()*.037
        const front=.267+rand()*.077
        for(let j=0;j<size&&x<end-.017;j++){
          const w=Math.min(thick,end-x)
          book(wall,x,y,front+rand()*.014,id,w,h*(.967+rand()*.033))
          x+=w+.0012
        }
      }
    }
    if(rand()<(row<4?.793:.382)){
      const width=.231+rand()*.079,start=l+rand()*(r-l-width)
      rowStock(l,start-.009)
      pile(wall,start+width*.5,y,slot,width)
      rowStock(start+width+.009,r)
    }else rowStock(l,r)
  }
}
