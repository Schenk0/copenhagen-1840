import flora from '../../assets/kobbertryk/flora.webp'
import {Batch,frame} from '../geometry'
import {sides,type Work} from '../mason'
import {pictureFrame,print,printMesh} from '../prints'
import {wahl} from '../shopfront'
import {reading} from './plan'
import {cases,printBay} from './room'

// Two plates from the 1821 issue of Flora Danica, in a tilted portfolio.
// Bound the image inside the sheet to omit the library's measuring rule.
function portfolio(body:Work,plates:Batch){
  const {wood}=body,paper=body.get('chips')
  const {f,pt}=wahl,desk=frame(pt(7.905,-2.055),-f.dx,-f.dz)
  const base=reading.y,cover=0x683021
  const p=(x:number,y:number,d:number)=>desk.pos(x,base+.034+.554*y+.833*d,-.833*y+.554*d)
  wood.box(0x794329,desk,0,base+.017,-.169,.723,.034,.399)
  wood.box(0x532c1d,desk,0,base+.034,.027,.716,.058,.021)
  for(const s of sides){
    const support=(x:number,y:number)=>p(x*s,y,0)
    for(const x of [.21,.238]){
      wood.tri(0x7f492c,support(x,0),support(x,.414),desk.pos(s*x,base+.031,-.345))
    }
    wood.quad(0x91512d,support(.21,.414),support(.238,.414),
      desk.pos(s*.238,base+.031,-.345),desk.pos(s*.21,base+.031,-.345))
    const corner=(x:number,y:number,d=0)=>p(s*.342*x,.42*y,d)
    paper.quad(cover,corner(0,0),corner(1,0),corner(1,1),corner(0,1))
    paper.quad(cover,corner(0,0,.009),corner(1,0,.009),corner(1,1,.009),corner(0,1,.009))
    paper.quad(cover,corner(1,0),corner(1,1),corner(1,1,.009),corner(1,0,.009))
    paper.quad(cover,corner(0,0),corner(1,0),corner(1,0,.009),corner(0,0,.009))
    paper.quad(cover,corner(0,1),corner(1,1),corner(1,1,.009),corner(0,1,.009))
    const leaf=(t:number,v:number,h=1)=>{
      const rise=.007+.026*(1-Math.exp(-18*t))+.019*Math.sin(Math.PI*t)+.002*Math.sin(6*v+8*t)
      return p(s*(.001+.326*t),.011+.398*v,.01+h*rise)
    }
    // The narrower monkshood needs wider unprinted margins than the rose.
    const inset=s===1?.13:.018,l=s===1?.003:.503,top=s===1?.498:.998
    const u=(t:number)=>l+.494*(s===1?1-t:t)
    const v=top-(s===1?.477:.462)
    for(let i=-1;i<=16;i++){
      const a=i/16,b=(i+1)/16
      const x=i<0?0:inset+(1-2*inset)*a,z=i===16?1:inset+(1-2*inset)*b
      const A=leaf(x,0),B=leaf(x,1),C=leaf(z,1),D=leaf(z,0)
      if(i<0||i===16)paper.quad(0xe9dfc3,A,B,C,D)
      else{
        plates.tri(0xfffcf4,A,B,C,[u(a),v],[u(a),top],[u(b),top])
        plates.tri(0xfffcf4,A,C,D,[u(a),v],[u(b),top],[u(b),v])
      }
      for(const end of [0,1]){
        let low=0
        for(const [j,h] of [.31,.345,.59,.625,.859,.894,1].entries()){
          paper.quad(j%2?0xa88760:0xdac398,leaf(x,end,low),leaf(x,end,h),leaf(z,end,h),leaf(z,end,low))
          low=h
        }
      }
    }
    paper.quad(0xdac29b,leaf(1,0,0),leaf(1,0),leaf(1,1),leaf(1,1,0))
  }
}

export function botanicalPlates(body:Work){
  const plates=new Batch()
  const {wall,span}=cases[0]
  const x=(printBay+.5)*span,y=wahl.floor+1.652,w=.413,h=w*1.611
  const n=pictureFrame(body,wall,x,y,.078,w,h,.043)
  print(plates,wall,x,y,n,w,h,[.003,.003,.497,.48],0,0xf5edd6)
  portfolio(body,plates)
  printMesh(body,plates,flora)
}
