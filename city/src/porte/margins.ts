import {along,dist,random,type Frame,type P} from '../geometry'
import {north,west} from '../gates/site'
import {bankLevel} from '../defence/bank'
import {voldLevel} from '../vestervold/site'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {gateCrowns} from './approaches'

const colours=[0x817366,0x897968,0x9b8a73,0x675e55,0x806956,0xafa08b]

// The low fieldstones in Eckersberg's view sit against the slope. Keep
// each piece embedded in the bank and leave its worn, uneven face out.
export function margins({trim}:YardWork,gate:Frame){
  const r=random(gate===west?1668:gate===north?1671:1708)
  const stone=trim.stone,leaves=trim.get('chips')
  function tussocks(a:P,b:P,w=.26){
    const row=along(a,b),length=dist(a,b)
    for(let i=0;i<length;i+=.42+1.273*r()){
      const n=(r()-.5)*w
      for(let j=0;j<3;j++){
        const [x,z]=row.point(i+j*.115,n+r()*.117)
        const y=bankLevel([x,z])??voldLevel([x,z])??.013
        const height=.108+r()*.161
        for(let l=0;l<7;l++){
          const angle=r()*6.28,dx=Math.sin(angle),dz=Math.cos(angle)
          const lean=.044+r()*.123,h=height*(.511+r()*.72),d=.008+r()*.019
          leaves.tri(l%3?0x767336:l%2?0xa99857:0x555d2d,
            [x-d*dz,y-.023,z+d*dx],[x+lean*dx,y+h,z+lean*dz],[x+d*dz,y-.024,z-d*dx])
        }
      }
    }
  }
  function foot(a:P,b:P,rows:number){
    const f=along(a,b),w=dist(a,b)
    const p=f.pos
    groundContact(f.point(w/2,.152),Math.atan2(f.dz,f.dx),w,.831,.76)
    tussocks(f.point(.14,.211),f.point(w,.216))
    for(let j=0;j<rows;j++){
      const end=w-.349*j,y=.268*j+.103
      stone.box(0x5e5147,f,end/2,y,-.149,end,.27,.386)
      for(let i=0;i<end-.062;){
        const width=Math.min(.337+.537*r(),end-i)
        const x=i+width*.5,h=.237+.027*r(),d=.06+.08*r()
        const c=colours[Math.floor(r()*colours.length)]
        const ring=[[-.498,-.28],[-.337,-.49],[.397,-.489],[.495,-.249],
          [.469,.346],[.229,.492],[-.326,.483],[-.495,.214]]
        const rim=ring.map(([u,v])=>p(x+u*width,y+v*h,d+r()*.036))
        const base=ring.map(([u,v])=>p(x+u*width*1.03,y+v*h*1.16,.028))
        const centre=p(x+.154*(r()-.5),y+.061*(r()-.5),d+.049)
        for(let k=0;k<8;k++){
          const l=(k+1)%8
          stone.tri(c,rim[k],centre,rim[l])
          stone.quad(c,rim[k],rim[l],base[l],base[k])
        }
        i+=width
      }
    }
  }
  const p=gate.point
  if(gate===west){
    foot(p(-5.07,-51.97),p(-22.84,-44.211),3)
    foot(p(12.81,-73.035),p(5.244,-53.011),2)
    tussocks(p(-46,-30.31),p(-67.9,-42.98),1.31)
    tussocks(p(-78,-51.03),p(-100.5,-69.06),1.038)
    tussocks(p(-100.5,-69.06),p(-131.7,-100.8),1.113)
    for(const n of [-5.188,-4.491]){
      tussocks(p(n,-14.78),p(n,-10.071))
      tussocks(p(n,-5.942),p(n,-.935))
    }
    tussocks(p(-28,-9.41),p(-5.37,-16.73),1.482)
    tussocks(p(4.92,-16.78),p(8.071,-21.789),1.275)
  }else if(gate===north){
    tussocks(p(4.98,-36.89),p(38.56,-34.38))
    tussocks(p(-19.1,-37.911),p(-37.45,-39.27),1.144)
  }else{
    foot(p(-20.548,-37.21),p(-28.13,-37.091),3)
    foot(p(27.217,-54.889),p(21.996,-43.893),2)
    tussocks(p(5.24,-39.52),p(16.473,-37.54),1.414)
    tussocks(p(-14.538,.114),p(-5.61,-1.47),1.23)
    tussocks(p(5.34,-1.074),p(13.71,-2.163),1.151)
  }
  for(const {at,scale} of gateCrowns){
    if(dist(p(0,0),at)>103)continue
    groundContact(at,.152,scale*1.926,scale*1.321,.822)
  }
}
