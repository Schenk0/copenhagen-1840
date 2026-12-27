import type {Batch,Frame,V} from '../geometry'
import {shifted,sides,type Work} from '../mason'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {gilding} from './frame'
import {axis,shopWindows} from './plan'
import {cherry,oxblood,sill,walnut} from './room'
import {brass,green,ink,ivory} from './street'

const {cos,sin,PI}=Math
const paint=0xb03727,blue=0x284761,flax=0xe6cc9a

function rockingHorse({wood:b,iron}:Work){
  const f=shifted(axis,shopWindows[1].x,-.423)
  const p=(x:number,y:number,n:number)=>f.pos(x,sill+y,n)
  const rocker=(x:number)=>.162*x*x+.016
  const strap=(c:number,a:V,d:V,r=.007)=>rod(b,c,p(...a),p(...d),r,5)
  const mane=0x503934
  for(const s of sides){
    const at=(i:number,h:number,n:number)=>{
      const x=-.566+i*.0566
      return p(x,rocker(x)+h,s*.143+n)
    }
    for(let i=0;i<20;i++)for(const u of sides){
      const h=.016*u,n=.023*u
      b.quad(paint,at(i,-h,n),at(i,h,n),at(i+1,h,n),at(i+1,-h,n))
      b.quad(oxblood,at(i,h,n),at(i,h,-n),at(i+1,h,-n),at(i+1,h,n))
      b.quad(gilding,at(i,-.003,n*1.04),at(i,.003,n*1.04),at(i+1,.003,n*1.04),at(i+1,-.003,n*1.04))
    }
    const u=s*.306,h=rocker(u)+.04
    b.box(cherry,f,u,sill+h,0,.079,.049,.339)
    for(const k of sides){
      const n=k*.077
      const knee:V=[u*.769,h+.127,n]
      b.box(ink,f,u,sill+h+.046,n,.069,.056,.049)
      strap(ivory,[u,h+.063,n],knee,.021)
      strap(ivory,knee,[u*.612,.399,n*.846],.042)
      sphere(b,ivory,f,knee[0],sill+knee[1],n,.032,6,.041)
    }
  }

  // The barrel and the head are separately turned pieces. A painted
  // saddle throws a red band over the withers and down both flanks.
  function carve(rows:[x:number,y:number,ry:number,rn:number][],colour=ivory){
    const ring=(j:number,i:number)=>{
      const [x,y,a,r]=rows[j],t=i*PI/6
      return p(x,y+a*cos(t),r*sin(t))
    }
    for(let j=1;j<rows.length;j++)for(let i=0;i<12;i++)
      b.quad(colour,ring(j-1,i),ring(j-1,i+1),ring(j,i+1),ring(j,i))
  }
  carve([[-.318,.432,0,0],[-.275,.423,.092,.073],[-.182,.401,.128,.116],
    [0,.406,.113,.121],[.167,.402,.132,.11],[.241,.425,.117,.077],[.274,.452,0,0]])
  carve([[.054,.497,0,0],[.143,.527,.072,.077],[.217,.566,.122,.073],[.288,.612,.063,.056],[.31,.652,0,0]])
  carve([[.205,.661,0,0],[.226,.66,.067,.048],[.291,.652,.077,.064],
    [.354,.624,.056,.046],[.407,.586,.051,.041],[.438,.586,.038,.024],[.451,.581,0,0]])
  carve([[-.146,.52,0,0],[-.106,.513,.049,.093],[-.047,.504,.031,.114],[.056,.497,.033,.116],[.097,.53,.041,.09],[.12,.538,0,0]],paint)
  for(const s of sides){
    const u=.068*s,n=s*.125
    b.quad(paint,p(-.123,.421,n),p(-.135,.529,n*.748),p(.079,.531,n*.753),p(.07,.416,n))
    strap(gilding,[-.123,.42,n],[.071,.417,n])
    strap(walnut,[0,.501,n],[-.014,.325,n])
    strap(brass,[-.052,.325,n],[.025,.325,n])
    b.post(ivory,f.point(.247,.033*s),sill+.686,sill+.788,.022,0,6)
    sphere(b,ink,f,.31,sill+.672,.059*s,.012,6)
    sphere(b,walnut,f,.424,sill+.601,.037*s,.008,5)
    strap(walnut,[.26,.714,u],[.385,.572,.043*s])
    strap(paint,[.374,.643,.048*s],[.388,.554,.044*s])
    sphere(iron,gilding,f,.388,sill+.561,.045*s,.017,7)
    strap(walnut,[.391,.561,.044*s],[.179,.483,.097*s])
    strap(walnut,[.179,.483,.097*s],[.076,.564,.11*s])
    for(let i=0;i<6;i++)strap(mane,[.08+.029*i,.549+.03*i,.014*s],[.011+.029*i,.515+.031*i,.059*s],.021)
    strap(mane,[-.269,.451,.017*s],[-.389,.401,.027*s],.031)
    strap(mane,[-.389,.401,.027*s],[-.427,.197,.018*s],.034)
  }
  rod(b,cherry,p(.189,.612,-.193),p(.189,.612,.193),.018,7)
}

function soldier(b:Batch,f:Frame,x:number,h:number,c:number){
  const at=f.point(x,0)
  b.box(green,f,x,h+.013,0,.159,.026,.117)
  b.post(blue,at,h+.026,h+.224,.041,.049)
  b.post(ink,at,h+.026,h+.107,.046)
  b.post(c,at,h+.224,h+.367,.05,.077)
  b.post(ink,at,h+.248,h+.267,.062)
  for(const s of sides){
    rod(b,c,f.pos(x+s*.077,h+.334,0),f.pos(x+s*.087,h+.217,0),.021,6)
    rod(b,ivory,f.pos(x+s*.042,h+.356,.062),f.pos(x-s*.031,h+.269,.062),.009,4)
  }
  sphere(b,0xe5b184,f,x,h+.411,0,.053,7,.065)
  for(const s of sides)b.box(ink,f,x+s*.019,h+.419,.05,.008,.012,.007)
  b.post(ink,at,h+.449,h+.554,.054,.064)
  b.post(gilding,at,h+.454,h+.463,.056)
  sphere(b,paint,f,x+.028,h+.571,0,.018,6,.031)
  rod(b,walnut,f.pos(x-.091,h+.029,0),f.pos(x-.096,h+.489,0),.012,5)
  rod(b,brass,f.pos(x-.096,h+.477,0),f.pos(x-.096,h+.546,0),.006,5)
}

export function drum(b:Batch,f:Frame,x:number,h:number,c:number){
  const at=f.point(x,0)
  b.post(c,at,h,h+.204,.137,.137,14)
  for(const y of [h,h+.186])b.post(paint,at,y,y+.027,.15,.15,14)
  b.post(flax,at,h+.213,h+.214,.135,.135,14)
  const pin=(i:number)=>f.pos(x+.147*cos(i*PI/7),h+(i%2?.185:.023),.147*sin(i*PI/7))
  for(let i=0;i<14;i++)rod(b,ivory,pin(i),pin(i+1),.004,4)
}

export function top(b:Batch,f:Frame,x:number,h:number,c:number){
  turnings(b,c,f,x,0,[[h,0],[h+.105,.088],[h+.134,.092],[h+.17,.072],[h+.19,.027]],10)
  const m=f.point(x,0)
  b.post(ink,m,h+.186,h+.266,.016)
  b.post(flax,m,h+.111,h+.127,.094)
  b.post(paint,m,h+.138,h+.152,.092,.087,10)
}

function village(b:Batch,f:Frame){
  const y=sill+.042
  b.box(green,f,0,y-.021,0,1.311,.042,.431)
  for(const [x,w,h,c] of [[-.439,.31,.267,ivory],[0,.397,.327,flax],[.451,.286,.237,0xcb7941]]){
    b.box(c,f,x,y+h*.5,0,w,h,.256)
    for(const s of sides){
      const side=x+s*w*.5
      const wall=(k:number)=>f.pos(side,y+h,k*.137)
      b.tri(flax,wall(-1),wall(1),f.pos(side,y+h+.129,0))
      b.quad(oxblood,f.pos(x-w*.55,y+h-.014,s*.151),f.pos(x+w*.55,y+h-.014,s*.151),
        f.pos(x+w*.55,y+h+.131,0),f.pos(x-w*.55,y+h+.131,0))
      for(const u of sides)b.box(blue,f,x+w*u*.314,y+h*.584,s*.129,.038,.071,.009)
      b.box(walnut,f,x,y+.066,s*.13,.066,.132,.008)
    }
  }
  b.box(ivory,f,0,y+.444,-.053,.111,.226,.126)
  b.post(green,f.point(0,-.053),y+.551,y+.797,.109,0,4)
  sphere(b,gilding,f,0,y+.791,-.053,.023,7)
}

export function displays(work:Work){
  const b=work.wood
  rockingHorse(work)
  village(b,shifted(axis,shopWindows[0].x,-.384))
  const f=shifted(axis,shopWindows[2].x,-.457)
  for(const i of [-2,-1,0,1,2])soldier(b,f,i*.266,sill,i?paint:blue)
  for(const s of sides){
    const x=shopWindows[1].x+.767*s
    top(b,shifted(axis,x,-.386),0,sill,s>0?blue:green)
    drum(b,shifted(f,s*.552,.285),0,sill,s>0?blue:brass)
  }
}
