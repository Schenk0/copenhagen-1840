import {along,dist,type Frame,type P,type V} from '../geometry'
import {cornice,sash,shifted,sides,type Work} from '../mason'
import {rod} from '../moulding'
import type {YardWork} from '../wing'

export const lead=0x5b5753, chalk=0xe6d6ba, smoke=0x504539, pewter=0x777a74
const up=(a:P,y:number):V=>[a[0],y,a[1]]

// Ridge positions are independent of the hips. The roofs of the two big
// houses run all the way up to a shared, projecting wall at their join.
export function roof(body:Work,corners:[P,P,P,P],a:P,b:P,top:number,rise:number,colour:number,gabled=false){
  const sheet=body.get('sheet'),peak=top+rise
  for(let i=0;i<4;i++){
    if(gabled&&i%2===1)continue
    const l=corners[i],r=corners[(i+1)%4],f=along(l,r)
    const lo=i<2?b:a,hi=i===0||i===3?a:b
    const uv=([x,z]:P):P=>[(x-l[0])*f.dx+(z-l[1])*f.dz,Math.hypot((x-l[0])*f.dz-(z-l[1])*f.dx,rise)]
    sheet.tri(colour,up(l,top),up(r,top),up(hi,peak),[0,0],[dist(l,r),0],uv(hi))
    if(hi!==lo)sheet.tri(colour,up(r,top),up(lo,peak),up(hi,peak),[dist(l,r),0],uv(lo),uv(hi))
    rod(sheet,pewter,up(l,top+.018),up(hi,peak+.018),.059,6)
    rod(body.iron,lead,up(l,top-.032),up(r,top-.032),.084,7)
  }
  rod(sheet,pewter,up(a,peak+.039),up(b,peak+.039),.121,8)
}

export function eaves(body:Work,f:Frame,w:number,y:number,formal=false){
  cornice(body,f,w,y-(formal?.134:.022),chalk,formal)
  body.stone.box(0xb3a38b,f,w*.5,y-.134,.092,w+.345,.188,.389)
}

export function hip(body:Work,f:Frame,w:number,depth:number,top:number,rise:number,left:number,right:number,c:number){
  const p=f.point
  roof(body,[p(-.294,.317),p(w+.293,.317),p(w+.293,-depth-.312),p(-.294,-depth-.312)],
    p(left,-depth*.5),p(w-right,-depth*.5),top,rise,c)
}

export function dormer({body,trim}:YardWork,face:Frame,x:number,top:number,id:number){
  const f=shifted(face,x,-.806),y=top+.98,h=1.267
  const p=(u:number,v:number,n:number)=>f.pos(u,y+v,n)
  // Flared metal cheeks and low bonnet, with a folded lip above the sash.
  const metal=body.get('sheet')
  for(const s of sides){
    metal.quad(lead,p(s*.582,-.197,0),p(s*.645,h+.118,0),
      p(s*.645,h+.118,-2.613),p(s*.593,-.234,-1.422),1.43,2.65)
    metal.quad(pewter,p(0,h+.281,.173),p(s*.822,h+.161,.173),
      p(s*.822,h+.161,-2.521),p(0,h+.281,-2.565),.82,2.738)
    body.wood.box(0xbcae93,f,s*.549,y+h*.5,.014,.134,h+.218,.246)
    body.wood.tri(0xc9bea8,p(0,h+.24,.051),p(0,h,.051),p(s*.736,h,.051))
    rod(body.iron,0xa39d8b,p(0,h+.282,.173),p(s*.822,h+.161,.173),.059)
    rod(trim.iron,smoke,p(s*.481,.288,.027),p(s*.493,1.079,.024),.023)
  }
  body.wood.box(0xa89880,f,0,y+h+.038,.036,1.443,.136,.259)
  body.wood.box(0x95836d,f,0,y-.123,-.047,1.328,.183,.291)
  sash(body,trim,shifted(f,0,.117),{x:0,y,h,width:.948,frame:0xe9e0ca,id})
}

export function stack(body:Work,f:Frame,x:number,n:number,ridge:number,height:number,w=.903){
  const y=ridge+height
  body.get('render').box(0xc0ad8e,f,x,ridge+height*.5-.721,n,w,height+1.455,.754)
  body.stone.box(0x9b8c76,f,x,y-.193,n,w+.053,.129,.808)
  body.stone.box(0x7d6856,f,x,y-.051,n,w+.228,.153,.933)
  body.stone.box(0x3c3935,f,x,y+.029,n,w*.841,.012,.533)
  body.get('sheet').box(lead,f,x,ridge-.144,n,w+.086,.712,.841)
}
