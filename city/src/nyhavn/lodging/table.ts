import {sides} from '../../mason'
import {dress} from '../../models'
import {raised,rod} from '../../moulding'
import type {YardWork} from '../../wing'
import {brass,side} from './joinery'
import {axis,floor,point} from './site'
import {tales} from './pictures'

const walnut=0x5c3320,cherry=0x754028,gold=0xd4aa6b

function table({body,trim}:YardWork,x:number,d:number,w:number,z:number,h:number){
  const y=floor+h
  body.wood.box(walnut,axis,x,y-.038,-d,w,.063,z)
  body.wood.box(cherry,axis,x,y-.01,-d,w+.036,.018,z+.038)
  body.wood.box(walnut,axis,x,y-.118,-d,w-.083,.166,z-.071)
  const front=side(x,d+z*.5,x-1,d+z*.5)
  const count=w>1?3:1,span=(w-.217)/count
  for(let i=0;i<count;i++){
    const u=span*(i+.5-count*.5)
    raised(trim.wood,cherry,front,u,y-.124,-.046,span-.012,.116,.038,.009)
    trim.iron.box(brass,front,u,y-.12,-.004,.058,.039,.013)
    rod(trim.iron,gold,front.pos(u,y-.124,.002),front.pos(u,y-.124,.037),.013,8)
    rod(trim.iron,brass,front.pos(u,y-.124,.027),front.pos(u,y-.124,.041),.021,12)
  }
  for(const s of sides)for(const t of sides){
    const u=x+s*(w*.5-.083),n=d+t*(z*.5-.073),at=point(u,n)
    body.wood.box(cherry,axis,u,y-.161,-n,.093,.204,.093)
    body.wood.post(walnut,at,floor+.021,y-.236,.019,.036,10)
    trim.wood.post(cherry,at,y-.311,y-.284,.044,.044,12)
    trim.iron.post(brass,at,y-.257,y-.244,.049,.049,12)
    trim.iron.post(brass,at,floor,floor+.043,.022,.021,10)
  }
}

function writing(work:YardWork){
  const {body,trim}=work
  const x=4.293,d=1.094,h=floor+.787
  table(work,x,d,1.479,.724,.787)
  // Leather inset. Leave much of the outer rail free to catch the
  // reflection from the upper panes.
  body.wood.box(0x415347,axis,x,h+.001,-d,1.24,.006,.559)
  for(const s of sides){
    trim.iron.box(gold,axis,x,h+.004,-d+s*.267,1.219,.001,.003)
    trim.iron.box(gold,axis,x+s*.611,h+.004,-d,.003,.001,.539)
  }
  const put=dress(axis),y=h+.006
  put('ink',4.38,y,-.932,.829,1.081)
  put('ledger',4.136,y,-1.233,-.131,.965)
  put('volumes',4.712,y,-.939,.027,.93)
  put('stationery',3.786,y,-1.173,.716,1.169)
  put('stationery',3.748,y+.05,-1.222,-.035,1.126)
  put('coffeeCup',4.633,y,-1.234,-.837,.993)
  put('empireChair',4.296,floor,-1.876,.352,.997)
  tales(work,y)
}

function tea(work:YardWork){
  const {body,trim}=work
  const x=4.793,d=4.352,h=floor+.789
  const at=point(x,d)
  const put=dress(axis)
  body.wood.post(cherry,at,h-.043,h,.396,.411,32)
  body.wood.post(walnut,at,h-.096,h-.031,.332,.348,32)
  body.wood.post(cherry,at,floor+.047,floor+.114,.311,.254,17)
  body.wood.post(walnut,at,floor+.088,floor+.587,.11,.053,17)
  body.wood.post(cherry,at,floor+.507,h-.053,.043,.151,17)
  for(const [a,b] of [[.135,.121],[.461,.074],[.618,.107]])trim.iron.post(brass,at,floor+a,floor+a+.017,b,b,17)
  put('decanter',4.776,h,-4.571,.128,.912)
  put('saucers',4.629,h,-4.307,.541,.94)
  put('coffeeCup',4.806,h,-4.154,.701,.976)
  put('coffeeCup',4.666,h+.075,-4.295,-.196,.847)
  // Small cross from Italy on a turned foot.
  const base=point(5.017,4.384)
  trim.iron.post(brass,base,h,h+.037,.063,.043,15)
  trim.iron.post(brass,base,h+.035,h+.149,.026,.008,11)
  const xbar=side(5.017,4.384,5.193,3.911)
  trim.wood.box(walnut,xbar,0,h+.256,0,.022,.274,.021)
  trim.wood.box(walnut,xbar,0,h+.316,0,.158,.021,.023)
  rod(trim.iron,gold,xbar.pos(0,h+.235,.017),xbar.pos(0,h+.288,.017),.013,8)
  for(const s of sides)rod(trim.iron,gold,xbar.pos(0,h+.287,.016),xbar.pos(s*.063,h+.312,.016),.005,6)
}

export function tables(work:YardWork){
  writing(work)
  tea(work)
  table(work,2.428,10.188,.924,.542,.748)
  const put=dress(axis)
  put('empireChair',4.504,floor,-8.483,1.233)
  put('stationery',2.219,floor+.749,-10.193,.72,1.192)
  put('stationery',2.256,floor+.801,-10.141,.544)
  put('candles',2.676,floor+.749,-10.214,.36,.723)
}
