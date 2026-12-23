import {type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {type Chapel,brass,bronze,cream,dark,gilt,ivory,oak,walnut} from './craft'
import {lettering} from './inscriptions'
import {panels} from './openings'
import {axis,benches,centre,face,inner,pewInside,pewOutside,pillar,plinth} from './site'

function candle(w:Chapel,f:Frame,x:number,y:number,n:number){
  const {trim,fine}=w,p=f.point(x,n)
  trim.iron.post(bronze,p,y,y+.092,.068,.024,8)
  trim.iron.post(brass,p,y+.079,y+.466,.024,.021,7)
  fine.iron.post(brass,p,y+.324,y+.367,.032,.041,8)
  trim.iron.post(brass,p,y+.432,y+.481,.021,.081,9)
  fine.iron.post(bronze,p,y+.481,y+.512,.081,.066,9)
  trim.stone.post(0xe4cfa4,p,y+.514,y+.696,.023,.02,6)
}

function oakSeats(w:Chapel,s:number){
  const {body,trim,fine}=w
  const n=s*(pewInside+pewOutside)*.5
  const span=pewOutside-pewInside
  const bottom=plinth+.08,top=bottom+.946
  const y=bottom+.472
  for(const {x,y:last,pairs} of benches){
    const gap=(last-x-.154)/(pairs*2)
    body.wood.box(walnut,axis,(x+last)/2,plinth+.051,n,last-x,.106,span)
    for(const a of sides){
      const u=n+a*(span*.5-.061)
      body.wood.box(dark,axis,(x+last)/2,bottom+.135,u,last-x,.208,.129)
      trim.wood.box(0x71442b,axis,(x+last)/2,bottom+.244,u,last-x,.071,.148)
    }
    for(let i=0;i<=pairs*2;i++){
      const u=x+.077+gap*i
      body.wood.box(0x623a24,axis,u,y,n,.091,.925,span)
      body.wood.box(oak,axis,u+.011,top-.026,n,.152,.093,span+.066)
      trim.wood.box(walnut,axis,u+.053,top-.185,n,.174,.059,span-.108)
      if(i<pairs*2)body.wood.box(oak,axis,u+.248,y-.047,n,.434,.084,span-.097)
      if(i===pairs*2||i===0){
        const d=i>0?1:-1
        for(let j=-2;j<=2;j++){
          trim.wood.box(oak,axis,u+.055*d,y,n+j*.617,.023,.656,.573)
          trim.wood.box(walnut,axis,u+.072*d,y,n+j*.617,.023,.589,.506)
        }
      }
      for(const a of sides){
        const v=n+a*(span*.5-.067)
        body.wood.box(walnut,axis,u,y,v,.156,.944,.131)
        trim.wood.box(oak,axis,u,top+.026,v,.192,.086,.173)
        if(i%2===0||(a===-s&&i===5&&pairs===6))candle(w,axis,u,top+.071,v)
        if(i===pairs*2)continue
        const m=u+gap/2
        body.wood.box(0x835530,axis,m,y,v,gap-.166,.626,.063)
        trim.wood.box(walnut,axis,m,y+.013,v+a*.034,gap-.314,.448,.026)
        trim.wood.box(oak,axis,m,y+.011,v+a*.048,gap-.412,.371,.018)
        trim.wood.box(0x66391f,axis,m,y+.366,v,gap-.153,.111,.117)
        fine.iron.box(bronze,axis,u+.137,y+.276,v+a*.064,.077,.131,.034)
        sphere(fine.iron,brass,axis,u+.142,y+.28,v+a*.115,.033,6)
      }
    }
  }
}

function pulpit(w:Chapel){
  const {body,trim}=w
  const f=face(centre,inner,-1,0)
  const b=2.605,r=1.018,h=3.882,n=.171
  const section:P[]=[
    [b-.812,.01],[b-.779,.172],[b-.701,.416],[b-.568,.621],[b-.391,.821],
    [b-.151,.969],[b-.12,1.08],[b-.07,1.126],[b+.045,1.126],[b+.057,r],
    [h-.104,r],[h-.07,1.063],[h+.041,1.073],[h+.063,.905],[h-.932,.889],
  ]
  turnings(body.stone,0xd1b995,f,0,n,section,36)
  const p=f.point(0,n)
  for(const [u,q,d] of [[b-.013,1.132,.033],[b+.143,r+.004,.016],[h-.196,r+.008,.017],[h-.018,1.083,.062]]){
    trim.iron.post(brass,p,u,u+d,q,q,32)
  }
  for(const s of sides){
    body.wood.box(0x765034,f,s*.968,3.211,-1.152,.152,1.288,2.336)
    trim.stone.box(cream,f,s*1.037,3.813,-1.164,.162,.127,2.384)
    candle(w,f,s*.783,h+.061,n+.635)
  }
  const front=n+r+.031
  trim.iron.box(bronze,f,0,3.232,front,.086,.539,.035)
  trim.iron.box(bronze,f,0,3.263,front,.437,.086,.035)
  for(const s of sides){
    for(const d of sides){
      rod(trim.iron,brass,f.pos(0,3.432+.059*s,front),f.pos(.071*d,3.432+.059*s,front),.036,5)
      rod(trim.iron,brass,f.pos(.164*s,3.263,front),f.pos(.199*s,3.263+.057*d,front),.037,5)
    }
  }
  body.wood.box(dark,f,0,b,-1.512,2.363,.254,3.245)
  body.wood.box(walnut,f,0,4.117,-2.588,3.119,3.179,.136)
  panels(w,f,0,b+.103,-2.519,.689,2.375)
  body.stone.box(cream,f,0,5.208,-.539,2.413,.209,2.816)
  body.wood.box(0x8e532e,f,0,5.082,-.512,2.187,.073,2.761)
  const plate=f.point(0,-.214)
  trim.iron.post(gilt,plate,5.003,5.049,.276,.329,24)
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12
    const to=(d:number)=>f.pos(d*Math.sin(a),5.024,-.215+d*Math.cos(a))
    rod(trim.iron,brass,to(.279),to(i%2?.629:.828),.015,4)
  }
  const at=(a:number,y:number,z:number)=>f.pos(y*Math.cos(a),5.278+y*Math.sin(a),z)
  for(let j=0;j<23;j++){
    const a=j*Math.PI/23,d=a+Math.PI/23
    body.wood.quad(oak,at(a,.016,.07),at(d,.016,.07),at(d,1.387,.07),at(a,1.387,.07))
    rod(trim.iron,brass,at(a,.114,.094),at(a,1.226,.094),.023,4)
    rod(trim.iron,gilt,at(a,.493,.11),at(d,.493,.11),.038,5)
  }
}

export const apostleBase=plinth+1.271
export const apostleFrame=(k:number,s:number)=>face(pillar(k),s*7.048,-s,0)
function plinths(w:Chapel,s:number){
  const {body,trim}=w
  const names=s>0?['Bartholomæus','Thomas','Jacobus','Philip','Matthæus','Paulus']
    :['Simon Zelotes','Judas Thaddæus','Andreas','Jacobus','Johannes','Petrus']
  for(let k=1;k<7;k++){
    const f=apostleFrame(k,s)
    const b=plinth
    const m=body.get('honed')
    m.box(0x8f7358,f,0,b+.151,0,1.22,.302,1.203)
    m.box(0xad8766,f,0,b+.697,0,1.148,.915,1.159)
    trim.stone.box(0x8e674a,f,0,b+.297,0,1.19,.052,1.179)
    trim.stone.box(0xa78861,f,0,b+1.134,0,1.172,.092,1.181)
    lettering(w.fine.iron,0x56391f,f,0,b+.976,.583,names[k-1],.049,1.077)
    m.box(ivory,f,0,apostleBase-.053,0,1.223,.116,1.174)
  }
}

export function fittings(w:Chapel){
  for(const s of sides){
    oakSeats(w,s)
    plinths(w,s)
  }
  pulpit(w)
}
