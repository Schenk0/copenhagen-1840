import {resident} from '../crowd'
import {hemp,iron,line,oak,pine,red,tar} from '../fladen/kit'
import {random} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {teamCentre as centre} from './motion'
import {hull,lighter} from './plan'

export const deck=-.087
const stripe=0xe0c894,pitch=0x342d27,umber=0x503b2b
const {sin,cos}=Math

// Gerner's 56 × 26 foot hull has a clipped bow and a square end for
// the machinery. Leave a well through the planks for the dredge ladder.
export function barge({body,trim}:YardWork){
  const f=hull,b=body.wood,p=f.pos,put=dress(f)
  const r=random(1774)
  for(const s of sides){
    const edge=(x:number)=>s*(4.08+Math.min(0,x+6.368))
    const station=[-8.79,-6.368,8.79]
    for(let i=1;i<station.length;i++){
      const l=station[i-1],u=station[i]
      for(const [h,w,d,c] of [[-1.026,.206,1.581,pitch],[-.568,.226,.459,tar],[-.231,.222,.193,umber],
        [-.109,.276,.104,red],[.004,.151,.117,stripe],[.105,.206,.109,tar]]){
        beam(b,c,p(l,h,edge(l)),p(u,h,edge(u)),w,d,0)
      }
      for(let j=0;j<4;j++){
        const h=-1.118+.224*j
        beam(trim.wood,j%2?umber:tar,p(l,h,edge(l)+.13*s),p(u,h,edge(u)+.13*s),.054,.211,0)
      }
    }
    for(const x of [-6.284,-4.7,-3.18,-1.621,-.066,1.428,3.027,4.646,6.136,7.414,8.558]){
      const n=edge(x)
      beam(b,tar,p(x,-1.302,n+.141*s),p(x,.133,n+.141*s),.131,.155,0)
      for(const y of [-.444,-.922])trim.iron.box(iron,f,x,y,n+.22*s,.066,.059,.034)
    }
    for(const x of [-5.91,-2.36,1.284,5.08,8.52]){
      const n=3.92*s,h=x<1.6?.367:.843
      b.box(oak,f,x,h*.5,n,.157,h,.154)
      trim.iron.box(iron,f,x,h-.074,n,.174,.078,.17)
    }
    beam(b,tar,p(-6.144,.283,s*3.91),p(1.48,.283,s*3.91),.187,.112)
    for(const x of [-5.91,-2.36,1.284]){
      trim.iron.box(iron,f,x,.287,s*3.91,.121,.135,.211)
      trim.iron.box(0x887651,f,x,.294,s*4.023,.047,.048,.019)
    }
    for(const h of [.347,.763])b.box(h>.6?red:oak,f,4.93,h,s*3.916,7.443,.104,.138)
    b.box(tar,f,8.692,-.859,2.51*s,.218,1.664,3.269)
    b.box(pitch,f,4.95,-.834,.922*s,7.68,1.423,.197)
    b.box(pitch,f,5.77,deck-.103,2.485*s,6.053,.161,3.148)
    b.box(oak,f,5.818,.055,.953*s,6.021,.285,.202)
    for(let i=0;i<17;i++){
      const n=s*(.12+i*.237),l=-8.79+Math.max(0,Math.abs(n)-1.51),u=i<4?1.113:8.781
      beam(b,r()>.64?0xac8861:0x987554,p(l,deck-.06,n),p(u,deck-.06,n),.234,.119,.005)
    }
    for(const x of [-7.147,8.453]){
      const n=(x<0?2.788:3.393)*s
      b.post(pitch,f.point(x,n),deck,.611,.141,.118,8)
      trim.iron.post(iron,f.point(x,n),.455,.553,.152,.151,8)
    }
  }
  b.box(pitch,f,-8.704,-.764,0,.207,1.854,3.417)
  b.box(tar,f,-2.603,deck-.179,0,7.43,.235,7.976)
  b.box(pitch,f,1.012,-.926,0,.241,1.483,2.698)
  put('hawser',7.016,deck+.006,-2.917,.115,.823)
  put('pail',7.82,deck+.004,-2.103,.49)
  put('cask',1.967,deck,-2.929)
  put('hawser',-7.828,deck,.168,1.604,.784)
  const u=hull.point(4.609,3.051),v=hull.point(6.591,.965)
  resident(u,Math.atan2(v[0]-u[0],v[1]-u[1]),4,'watch',deck)
}

// Use the roof of a horse mill as a sunshade. The side facing the
// quay is opened up so the harness and the sweep remain in view.
export function shelter({body,trim}:YardWork){
  const f=hull,p=f.pos,b=body.wood
  const eave=3.096,ridge=4.426
  for(const s of sides){
    const n=s*3.784
    b.box(red,f,centre,eave-.132,n,8.532,.249,.174)
    b.box(stripe,f,centre,eave-.013,n,8.709,.059,.212)
    for(const u of [-3.759,0,3.759]){
      const x=u+centre
      if(s>0&&u===0)continue
      b.box(umber,f,x,eave*.5-.087,n,.21,eave+.066,.213)
      b.box(oak,f,x,.451,n,.263,.236,.251)
      for(const i of sides){
        if(i*u>0)continue
        beam(b,oak,p(x,2.149,n),p(x+i*.839,2.847,n),.136,.16)
      }
      beam(b,oak,p(x,2.188,n),p(x,3.147,n*.723),.134,.164)
    }
    for(let i=-3;i<=3;i++){
      const x=centre+i*1.253
      beam(b,oak,p(x,eave-.051,s*4.116),p(x,ridge-.068,0),.13,.176,0)
      if(s>0&&i%3===0)b.box(umber,f,x,eave-.141,0,.14,.133,7.613)
    }
    for(let j=0;j<15;j++){
      const v=(j+.5)/15
      const y=eave+(ridge-eave)*v+.094
      const z=4.109*(1-v)*s
      beam(b,[0x70462e,0x6a412b,0x7d5031,0x673e28][j%4],
        p(centre-4.098,y,z),p(centre+4.098,y,z),.291,.138,0)
    }
    for(const u of sides){
      const x=centre+4.103*u
      beam(b,red,p(x,eave-.038,4.209*s),p(x,ridge+.051,0),.146,.241)
      beam(trim.wood,stripe,p(x+u*.068,eave+.004,4.189*s),p(x+u*.068,ridge+.102,0),.041,.051,0)
    }
  }
  b.box(tar,f,centre,ridge+.158,0,8.467,.144,.339)
  for(const s of sides){
    const x=centre+s*3.731
    for(let j=-11;j<=11;j++){
      const n=j*.312,h=1.242-Math.abs(n)*.311
      if(s>0&&Math.abs(j)<9&&j%2)continue
      b.box(j%3?oak:pine,f,x,3.022+h*.5,n,.091,h,s>0?.251:.301)
    }
  }
  // Short weatherboards on the far side leave a slot of daylight.
  for(let i=0;i<6;i++)b.box(i%2?oak:umber,f,centre,.249+.203*i,-3.867,7.643,.197,.09)
  for(let i=0;i<4;i++)b.box(i%2?pine:oak,f,centre,2.382+.168*i,-3.867,7.643,.162,.09)
  for(const s of sides){
    const x=centre+s*3.761
    for(let i=0;i<4;i++)beam(b,i%2?oak:umber,p(x,.131+i*.197,-3.69),p(x,.131+i*.197,3.69),.108,.188,0)
    beam(b,red,p(x,.901,-3.74),p(x,.901,3.74),.161,.141)
    for(const v of [-2.341,.366,2.451]){
      b.box(tar,f,x-.067*s,.396,v,.119,1.038,.141)
      for(const h of [.171,.756])trim.iron.box(iron,f,x-.129*s,h,v,.032,.066,.071)
    }
  }
  for(const s of sides){
    const x=centre+s*3.739
    for(const v of sides){
      const n=v*3.783
      for(const y of [.591,2.083,2.731]){
        trim.iron.box(iron,f,x,y,n,.234,.066,.236)
        trim.iron.box(0x847255,f,x,y,n+v*.122,.043,.039,.037)
      }
    }
  }
  b.box(pine,f,centre,2.822,0,.731,.231,.689)
  trim.iron.post(iron,f.point(centre,0),2.608,2.736,.27,.273,10)
}

export function silt(x:number,n:number){
  const ridge=.298+.751*Math.exp(-((x+2.227)**2)*.451)
  return -.973+ridge*(1-((n-.224)/1.536)**2)+.052*sin(11*x+6*n)*cos(n*7)
}

export function mudBoat({body,trim}:YardWork){
  const f=lighter,p=f.pos,b=body.wood,put=dress(f)
  const width=(x:number)=>1.754-.722*(x/5.32)**4,top=(x:number)=>-.423+.261*(x/5.32)**4
  b.box(tar,f,0,-1.162,0,10.067,.151,2.249)
  for(const s of sides){
    for(let i=-5;i<5;i++){
      const x=i*1.064,u=x+1.064
      const a=p(x,top(x),s*width(x)),d=p(u,top(u),s*width(u))
      beam(b,pitch,a,d,.174,.152,0)
      const l=p(x,-1.58,s*.856),r=p(u,-1.58,s*.856)
      b.quad(i%2?oak:umber,a,d,r,l)
      beam(b,tar,a,l,.101,.177,0)
      beam(trim.wood,red,p(x,top(x)-.159,s*width(x)),p(u,top(u)-.159,s*width(u)),.101,.086,0)
    }
    b.box(umber,f,5.28*s,-.913,0,.189,1.424,2.089)
    b.box(oak,f,4.776*s,-.357,0,1.04,.122,2.113)
    b.post(tar,f.point(5.041*s,.821),-.421,.115,.111,.093,8)
    rod(b,pine,p(5.079*s,-.171,-.769),p(2.893*s,-.185,-1.681),.053,7)
  }
  // Irregular wet ridges left by the last few drops.
  const level=(i:number,j:number)=>{
    const x=-3.987+i*.476,n=j*.319
    return p(x,silt(x,n),n)
  }
  for(let i=0;i<16;i++)for(let j=-4;j<4;j++){
    const c=[0x554035,0x513b2e,0x563e31][Math.abs(i*11+j*5)%3]
    body.stone.quad(c,level(i,j),level(i+1,j),level(i+1,j+1),level(i,j+1),.213,.164)
  }
  for(const s of sides){
    const i=s>0?16:0
    for(let k=0;k<24;k++){
      const a=k<8?level(i,k-4):level(k-8,4*s)
      const d=k<8?level(i,k-3):level(k-7,4*s)
      body.stone.quad(0x513c31,a,d,[d[0],-.944,d[2]],[a[0],-.944,a[2]])
    }
  }
  b.box(umber,f,0,-.988,0,8.327,.161,2.543)
  put('hawser',4.712,-.296,-.034,.374,.692)
  for(const s of sides)line(trim.wood,hemp,f.pos(-2.117-s*2.674,-.376,-1.459),
    hull.pos(8.456,.393,3.393*s),.029,.11)
}
