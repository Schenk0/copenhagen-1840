import type {Batch,Frame,P} from '../geometry'
import {rod} from '../moulding'

// Capitals for the bronze lettering above the two entrances. Strokes
// have a finer returning edge where the cast face meets the stucco.
const forms:Record<string,string[]>={
  A:['094099','2676'],F:['800009','0464'],H:['0009','9099','0494'],I:['4049'],
  L:['00098987'],M:['0900499099'],N:['09009990'],V:['004990'],Y:['004590','4549'],
}
// Round bowls and angled shoulders are described in cap-height units.
const curves:Record<string,P[][]>={
  B:[[[1,9],[1,0],[4.5,0],[6.5,.4],[7.2,1.3],[7.2,2.4],[6.5,3.5],[5,4.2],[1,4.2]],
    [[4.8,4.18],[6.6,4.4],[7.9,5.4],[8.2,6.6],[7.8,7.8],[6.7,8.7],[5.3,9],[1,9]]],
  D:[[[.7,0],[.7,9],[4,9],[6.2,8.6],[8.2,7.1],[8.8,4.5],[8.2,2],[6.3,.51],[4,0],[.7,0]]],
  E:[[[8,1.55],[7.55,.1],[.8,.1],[.8,8.9],[7.8,8.9],[8.32,7.53]],[[.8,4.37],[6.3,4.37]],[[6.3,3.3],[6.3,5.5]]],
  R:[[[1,9],[1,0],[4.2,0],[6.18,.33],[7.3,1.29],[7.41,2.71],[6.54,4.01],[4.476,4.69],[1.13,4.69]],
    [[4.18,4.61],[7.41,8.45],[8.54,8.99]]],
  K:[[[.8,0],[.8,9]],[[8.1,0],[.8,5.51]],[[3.47,3.537],[8.85,9]]],
  S:[[[7.45,1.8],[6.66,.431],[5.24,.037],[3.3,.037],[1.4,.74],[.85,2.04],[1.34,3.11],[3.2,4.01],
      [6.418,5.18],[7.63,6.249],[7.75,7.289],[6.67,8.71],[5.21,9],[3.01,8.88],[1.12,8.203],[.83,6.877]]],
}
const oval=(from:number,to:number):P[]=>Array.from({length:21},(_,i)=>{
  const t=from+(to-from)*i/20
  return [4.5+4.173*Math.cos(t),4.5+4.481*Math.sin(t)]
})
curves.O=[oval(0,2*Math.PI)]
curves.G=[[...oval(-.682,-5.431),[7.331,4.867],[5.226,4.867]]]

export function bronze(b:Batch,c:number,f:Frame,x:number,h:number,n:number,text:string,height:number){
  const r=height/9
  const gap=(s:string)=>s==='I'?6:s===' '?7:13
  const chars=Array.from(text)
  let u=x+chars.reduce((len,s)=>len+gap(s),0)*r*.5
  for(const name of chars){
    const paths=curves[name]??forms[name]?.map(code=>Array.from({length:code.length/2},(_,i):P=>
      [Number(code[2*i]),Number(code[2*i+1])]))??[]
    u-=gap(name)*r*.5
    const p=(a:number,t:number)=>f.pos(u+(4.5-a)*r,h+(9-t)*r,n)
    for(const path of paths){
      for(let j=1;j<path.length;j++){
        const [ax,ay]=path[j-1],[dx,dy]=path[j]
        const width=Math.abs(dx-ax)<Math.abs(ay-dy)*.8?.571:.382
        rod(b,c,p(ax,ay),p(dx,dy),width*r,6)
      }
      for(const [x,y] of [path[0],path[path.length-1]])if((y===0||y===9)&&name!=='O'){
        rod(b,c,p(x-1.548,y),p(x+1.548,y),.311*r,5)
      }
    }
    u-=gap(name)*r*.5
  }
}
