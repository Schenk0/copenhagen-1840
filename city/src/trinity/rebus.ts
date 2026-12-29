import {type Work} from '../mason'
import {rod} from '../moulding'
import {gold,sphere} from './carving'
import {crown} from './relief'
import {drum,polar,tangent,tau} from './site'

const letters:Record<string,string[]>={
  D:['00095978979592715000'],O:['207092977929070220'],
  C:['9789290702207092','9996'],T:['0999','0907','9997','4940','3070'],R:['0009','097987867505','4590','0020'],
  I:['0989','4940','0080'],N:['00099099'],A:['004990','2575'],M:['0009449990'],
  E:['99090090','0575','9997','9092'],G:['877929070320809395','8595'],
  1:['174940','2070'],6:['893817021080949515'],4:['7970','791393'],2:['0718799897501090','9092'],
}

// The signs were set on sandstone ashlar. Short chords keep the blocks
// close to the cylinder, including at the ends of the inscription.
function backing(main:Work){
  const stone=[0xa9957c,0x9d8b73,0xa69881,0xa18e76,0xb09d85]
  for(let row=0;row<12;row++){
    const h=21.891+row*.803
    for(let i=0;i<20;i++){
      const joint=(i+2*(row%2))%4
      const x=(i-10)*.253
      const at=(u:number,v:number)=>polar(-(x+u)/(tau*drum),h+v,drum+.029)
      const l=joint===0?.009:0,r=joint===3?.244:.253
      const c=stone[(Math.floor((i+2*(row%2))/4)+row*3)%stone.length]
      main.stone.quad(c,at(l,.009),at(l,.794),at(r,.794),at(r,.009))
    }
  }
}

export function rebus(main:Work,middle:Work){
  backing(main)
  const r=drum+.119,f=tangent(0,r)
  const at=(u:number,y:number,d=0)=>polar(-u/(tau*drum),y,r+d)
  const stroke=(x:number,y:number,u:number,v:number,w:number)=>{
    rod(main.iron,0x523a26,at(x,y,-.021),at(u,v,-.021),w*1.38,5)
    rod(main.get('chips'),0xffdb80,at(x,y,.038),at(u,v,.038),w,6)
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
  const he=['0809798770','1400']
  const hebrew=[he,['2939594740','3262','5422'],he,['29396856','4231','2010']]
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
  const h=(a:number,k=1)=>{
    const x=.648*Math.sin(a)*(1+.274*Math.cos(a))
    const y=.776*Math.cos(a)-.055*Math.cos(2*a)
    return at(x*k,26.048+k*y,.06+.374*Math.sqrt(1-k*k))
  }
  for(let i=0;i<32;i++){
    const a=h(tau*i/32),d=h(tau*(i+1)/32)
    for(const k of [.25,.5,.75,1]){
      const p=(u:number,v:number)=>h(tau*(i+u)/32,v)
      if(k===.25)heart.tri(0xc73520,p(0,k),p(1,k),p(0,0))
      else heart.quad(0xb62b1c,p(0,k),p(1,k),p(1,k-.25),p(0,k-.25))
    }
    rod(middle.iron,0x702213,a,d,.026,5)
  }
  crown(main,f,0,24.079,.165,1.93,true)
  const blade=(i:number,u:number)=>at(-2.094+i*.249,29.845+u*Math.min(i,1)*.091,i&&u===0?.127:.041)
  for(let i=0;i<12;i++){
    for(const s of [-1,1]){
      const c=s<0?0xc88937:0xffe095
      if(i)main.iron.quad(c,blade(i,0),blade(i,s),blade(i+1,s),blade(i+1,0))
      else main.iron.tri(c,blade(0,0),blade(1,s),blade(1,0))
    }
  }
  stroke(.894,29.416,.894,30.216,.061)
  stroke(.894,29.845,1.612,29.845,.099)
  sphere(middle.iron,gold,f,-1.723,29.845,-.054,.129)
}
