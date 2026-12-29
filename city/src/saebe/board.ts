import {Batch} from '../geometry'
import {matte,paint} from '../materials'
import {raised,rod} from '../moulding'
import {print} from '../prints'
import {sides,type Work} from '../mason'
import {depth,f,floor} from './plan'

// Jeppesen gives a remembered slogan for the earlier shop above the
// stairs. Here it survives on an old board indoors. See REFERENCE.md.
export function oldBoard(b:Work){
  const map=paint(1024,480,g=>{
    g.fillStyle='#353b31'
    g.fillRect(0,0,1024,480)
    for(let i=0;i<123;i++){
      const y=476*(.5+.5*Math.sin(i*107))
      g.fillStyle=i%2?'#f0d7b209':'#21160416'
      g.fillRect(512+533*Math.cos(i*13),y,431+161*Math.sin(i*31),1+i%3)
    }
    g.lineWidth=4
    g.strokeStyle='#c19f66'
    g.strokeRect(16,16,992,448)
    g.lineWidth=1.5
    g.strokeRect(25,25,974,430)
    for(const y of [159,319]){
      g.fillStyle='#150e0873'
      g.fillRect(0,y,1024,3)
      g.fillStyle='#9a87655f'
      g.fillRect(0,y+3,1024,1)
    }
    g.textAlign='center'
    g.fillStyle='#efd6aa'
    g.font='italic 52px Georgia, serif'
    g.fillText('Her er den rigtige gamle',512,102)
    g.fillText('hvor de rigtige gamle',512,298)
    g.fillStyle='#ecc282'
    g.font='bold 95px Georgia, serif'
    g.fillText('Sæbekælder,',512,216)
    g.font='bold 73px Georgia, serif'
    g.fillText('Sæbekælderfolk bor.',512,402)
    for(const side of sides){
      const x=512+383*side
      g.fillRect(x-58,86,116,2)
      g.fillRect(x-78,283,156,2)
    }
  },23)
  const sheet=new Batch()
  const x=4.439,h=floor+1.479,n=-depth
  const w=1.403,y=w*480/1024
  b.wood.box(0x513827,f,x,h,n+.027,w+.063,y+.064,.056)
  raised(b.wood,0x90663c,f,x,h,n+.054,w+.038,y+.039,.017,.007)
  print(sheet,f,x,h,n+.072,w,y)
  sheet.mesh(b.group,matte(map),false)
  for(const s of sides){
    const u=x+s*(w/2-.053)
    rod(b.iron,0x664a2a,f.pos(u,h+y/2-.048,n+.043),f.pos(u,h+y/2-.048,n+.081),.011)
  }
}
