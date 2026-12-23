import * as T from 'three'
import {Batch,type Frame,random} from '../geometry'
import {paint} from '../materials'
import {raised} from '../moulding'
import type {YardWork} from '../wing'

// One painted sheet for the whole row. The grain and worn edges come
// through from the actual board under the lettering.
type Word={text:string;f:Frame;x:number;y:number;n:number;w:number;h:number;ink:number}
export class Lettering{
  private signs:Word[]=[]
  constructor(private work:YardWork){}

  letters(text:string,f:Frame,x:number,y:number,n:number,w:number,h:number,ink:number){
    this.signs.push({text,f,x,y,n,w,h,ink})
  }
  board(text:string,f:Frame,x:number,y:number,w:number,h:number,dark=false){
    const {body,trim}=this.work
    const ink=dark?0xf9dda4:0x3c3027,board=dark?0x30423e:0xf0dcac
    raised(body.wood,0x64503b,f,x,y,.048,w+.129,h+.105,.141,.032)
    raised(body.wood,board,f,x,y,.156,w,h,.067,.017)
    for(const z of [-1,1])trim.wood.box(ink,f,x,y+z*(h*.5-.027),.225,w-.063,.011,.009)
    this.letters(text,f,x,y,.231,w*.943,h*.747,ink)
  }
  finish(){
    if(!this.signs.length)return
    const b=new Batch(),rows=this.signs.length
    const span=1024,step=112
    const map=paint(span,rows*step,g=>{
      const rng=random(827)
      g.textBaseline='middle'
      g.textAlign='center'
      g.fillStyle='white'
      for(const [i,{text,f,x,y,n,w,h,ink}] of this.signs.entries()){
        const size=w/h
        g.font='bold 86px Georgia, serif'
        const sx=span/(size*step)
        g.save()
        g.translate(span*.5,(i+.54)*step)
        g.scale(sx,1)
        g.fillText(text,0,0,(span-27)/sx)
        g.restore()
        const p=(u:number,t:number)=>f.pos(x-u*w*.5,y+h*t*.5,n)
        const v=1-(i+1)/rows,a=1-i/rows
        b.tri(ink,p(-1,-1),p(-1,1),p(1,1),[0,v],[0,a],[1,a])
        b.tri(ink,p(-1,-1),p(1,1),p(1,-1),[0,v],[1,a],[1,v])
      }
      for(let j=0;j<rows*717;j++)g.clearRect(rng()*span,rng()*rows*step,.33+2*rng(),.71+2.6*rng())
    })
    map.wrapS=map.wrapT=T.ClampToEdgeWrapping
    b.mesh(this.work.body.group,new T.MeshStandardMaterial({
      map,vertexColors:true,alphaTest:.356,side:T.DoubleSide,roughness:.827
    }),false)
  }
}
