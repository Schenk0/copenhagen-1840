import {type Work} from '../mason'
import {rod} from '../moulding'
import {gold,sphere} from './carving'
import {crown} from './relief'
import {drum,polar,tangent,tau} from './site'

const letters:Record<string,string[]>={
  D:['000939788785613100'],O:['20307193977929170320'],
  C:['8779290703207182','8996'],T:['0799','0907','4940','3070'],R:['0009','097987867505','4590','0020'],
  I:['0989','4940','0080'],N:['00099099'],A:['004990','2575'],M:['0009449990'],
  E:['99090090','0575','9997','9092'],G:['877929070320809395','8595'],
  1:['394950','2959','3060'],6:['8816040110809391'],4:['7970','791394'],2:['0719899785401090'],
}

export function rebus(main:Work,middle:Work){
  const r=drum+.119,f=tangent(0,r)
  const at=(u:number,y:number,d=0)=>polar(-u/(tau*drum),y,r+d)
  const stroke=(x:number,y:number,u:number,v:number,w:number)=>{
    rod(main.iron,0x765435,at(x,y,-.021),at(u,v,-.021),w*1.29,5)
    rod(main.iron,gold,at(x,y,.031),at(u,v,.031),w,6)
  }
  const glyph=(x:number,y:number,h:number,w:number,segments:string[])=>{
    for(const segment of segments)for(let i=2;i<segment.length;i+=2){
      const u=(j:number)=>x+(Number(segment[j])/9-.5)*w
      const v=(j:number)=>y+Number(segment[j+1])/9*h
      stroke(u(i-2),v(i-2),u(i),v(i),.047)
    }
  }
  const label=(text:string,x:number,y:number,h:number,w:number)=>{
    const step=w/text.length
    Array.from(text).forEach((ch,i)=>glyph(x+step*(i+.5-text.length*.5),y,h,step*.777,letters[ch]))
  }
  label('DOCTRINAM',-.434,30.284,.763,3.851)
  label('ET',1.927,30.284,.763,.797)
  label('DIRIGE',0,28.695,.747,2.959)
  const hebrew=[['19097895859380','1806150300'],['4924','0840','3043'],['19097895859380','1806150300'],['1909789665','4231','2011']]
  hebrew.forEach((paths,i)=>glyph((i-1.5)*.711,27.758,.702,.504,paths))
  label('IN',0,26.984,.556,.614)
  label('16',-1.721,22.335,.829,1.064)
  label('42',1.751,22.335,.829,1.086)
  for(let i=0;i<30;i++){
    const a=.528+i*(tau-1.056)/30,d=a+(tau-1.056)/30
    stroke(.848*Math.cos(a),22.924+.842*Math.sin(a),.848*Math.cos(d),22.924+.842*Math.sin(d),.078)
  }
  stroke(.058,23.619,.058,22.241,.065)
  stroke(.058,23.619,-.618,22.936,.065)
  stroke(-.618,22.936,.615,22.936,.065)
  const heart=main.get('chips')
  const h=(a:number)=>{
    const x=.672*Math.sin(a)*(1+.283*Math.cos(a))
    const y=25.992+.776*Math.cos(a)
    return at(x,y,.06)
  }
  for(let i=0;i<32;i++){
    const a=h(tau*i/32),d=h(tau*(i+1)/32)
    heart.tri(0xb22a19,a,d,at(0,26.18,.405))
    rod(middle.iron,0x702213,a,d,.026,5)
  }
  crown(main,f,0,24.079,.165,1.93,true)
  for(let i=0;i<14;i++){
    const x=-2.055+i*.214
    stroke(x,29.845,x+.214,29.845,.074)
  }
  stroke(.894,29.416,.894,30.216,.061)
  stroke(.894,29.845,1.612,29.845,.099)
  sphere(middle.iron,gold,f,-1.723,29.845,-.054,.129)
}
