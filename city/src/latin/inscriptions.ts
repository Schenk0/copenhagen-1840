import type {Batch,Frame} from '../geometry'
import {rod} from '../moulding'

// A nine-line Roman grid, drawn in metal so the lettering follows the light.
const capitals:Record<string,string[]>={
  A:['004990','2575'],B:['000969897665059593819000'],C:['8779290703207182'],
  D:['00094988826000'],E:['89090090','0575','8987','9092'],F:['000989','0575','8987'],
  G:['877929070320809395','6595'],H:['0900','0595','9990'],I:['1979','4940','1070'],
  J:['2999','79611002'],K:['0009','990390'],L:['09009092'],M:['0009449990'],
  N:['00099099'],O:['206092978919070220'],P:['000979978605'],Q:['206092978919070220','5390'],
  R:['000969897605','4590'],S:['8779290705469381702001'],T:['07099997','4940','2060'],
  U:['090210709299'],V:['094099'],W:['0920467099'],X:['0990','0099'],Y:['094599','4540'],
  Z:['09890090'],Æ:['0039494090','4999','4595','1343'],Ø:['206092978919070220','0099'],
  1:['074940','1070'],2:['0719899785401090'],3:['0989754593917000'],4:['7970','791394'],
  5:['9909058593801001'],6:['8916040110809391'],7:['09079930'],8:['158597791907159381100215'],
  9:['95897919070525938020'],0:['206092978919070220'],'.':['4050'],' ':[],
  Ü:['070210709297','2928','7978'],
}

export function lettering(b:Batch,c:number,f:Frame,x:number,h:number,n:number,text:string,height:number,width:number){
  const step=Math.min(width/text.length,height*1.193)
  for(const [k,ch] of Array.from(text.toUpperCase()).entries()){
    const u=x-step*(k+.5-text.length*.5)
    for(const stroke of capitals[ch]??[]){
      const pt=(i:number)=>f.pos(u-step*.718*(Number(stroke[i])/9-.5),h+height*Number(stroke[i+1])/9,n)
      for(let j=2;j<stroke.length;j+=2)rod(b,c,pt(j-2),pt(j),height*.056,4)
    }
  }
}
