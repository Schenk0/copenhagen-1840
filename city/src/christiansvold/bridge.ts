import {type Work,sides} from '../mason'
import {beam,ring} from '../timbers'
import {raised,rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {barrier,prop} from '../world'
import {amager as f} from './site'
import {outer} from './crossing'

const red=0x8c412d,wood=0x6a392a,iron=0x372f2a
// In the drawing of the bridge the overhead frame spans two fixed
// panels and a much narrower pair of swinging gates.
function grille(w:Work,n:number){
  const b=w.wood
  const p=(u:number,y:number,d=0)=>f.pos(u,y,n+d)
  for(const s of sides){
    const u=s*3.112,v=s*4.344
    for(const x of [u,v]){
      b.box(red,f,x,2.489,n,.261,4.981,.29)
      b.box(wood,f,x,.672,n,.312,1.211,.369)
      for(const h of [.644,1.216,3.456,4.594]){
        w.iron.box(iron,f,x,h,n,.331,.113,.391)
        for(const d of sides)w.iron.box(0x655749,f,x,h,n+.201*d,.091,.077,.042)
      }
      raised(b,wood,f,x,2.426,n+.131,.213,1.881,.058,.022)
      raised(b,0x964a34,f,x,2.426,n+.179,.153,1.741,.049,.022)
    }
    for(const h of [.28,1.208,2.573,4.806])
      b.box(red,f,(u+v)*.5,h,n,1.367,.152,.117)
    for(let i=1;i<=5;i++)
      b.box(red,f,u+.206*s*i,2.474,n,.069,4.432,.089)
    // The short side returns brace the high posts beyond the handrail.
    beam(b,wood,p(v,3.731),p(v,1.112,2.317),.144,.151)
    beam(b,red,p(v,4.121),p(v,2.723,2.318),.15,.187)
    for(let i=1;i<=9;i++){
      const d=i*2.318/9,h=4.114-d*.603
      beam(b,i%2?red:0x9a4933,p(v,1.119,d),p(v,h,d),.076,.089,.003,f)
    }
    beam(b,wood,p(v,.12,2.32),p(v,2.941,2.32),.192,.174,.008,f)
    beam(b,wood,p(v,1.154,0),p(v,1.154,2.32),.183,.147)
    const a=2.963*s
    for(const h of [.308,1.234,2.527]){
      beam(b,wood,p(a,h,-.127),p(s*3.33,h,-3.04),.101,.144)
      w.iron.post(iron,f.point(a,n-.139),h-.148,h+.149,.063,.071,7)
    }
    for(let i=0;i<15;i++){
      const x=a+s*.027*i,t=n-.143-.204*i
      b.box(red,f,x,1.46,t,i===14?.143:.072,2.381,i===14?.169:.075)
    }
    rod(w.iron,iron,p(a+ .375*s,1.281,-3.094),p(a+.402*s,1.297,-3.198),.051,8)
    ring(w.iron,iron,f,a+.4*s,1.217,n-3.237,.093,.017)
    beam(b,wood,p(a,.339,-.176),p(s*3.351,2.48,-2.974),.111,.131)
    beam(b,0x783323,p(u,3.679,.041),p(1.94*s,4.794,.041),.221,.181)
    barrier([f.point(a,n-.051),f.point(a+s*.354,n-3.056)],'rail')
    barrier([f.point(a,n),f.point(v,n)],'rail')
  }
  b.box(red,f,0,4.922,n,8.933,.278,.26)
  b.box(wood,f,0,5.118,n,9.079,.124,.34)
  for(let i=0;i<30;i++){
    const at=(j:number)=>p(2.98*Math.cos(Math.PI*j/30),3.124+1.666*Math.sin(Math.PI*j/30))
    beam(b,red,at(i),at(i+1),.213,.184)
  }
  // Three pale accents hang below the red arch in Both's drawing.
  // Leave over four metres of daylight above the road at each one.
  for(const s of [-1,0,1]){
    const x=1.266*s,h=3.124+1.666*Math.sqrt(1-(x/2.98)**2)
    turnings(b,0xd1bb93,f,x,n,[[h-.464,0],[h-.388,.137],[h-.265,.187],
      [h-.177,.154],[h-.147,.201],[h-.104,.208],[h-.06,.124],[h+.041,.113]],10)
    b.box(wood,f,x,h-.061,n,.396,.161,.271)
    const u=s*3.11
    turnings(b,wood,f,u,n,[[5.164,.191],[5.28,.189],[5.336,.099],[5.434,.133],[5.654,0]],8)
    w.iron.box(iron,f,u,4.966,n,.231,.462,.373)
  }
}

export function approach(w:Work){
  const b=w.wood
  for(let i=0;i<9;i++){
    const n=6.273+6.506*i
    w.get('red').box(0xb19475,f,0,-1.074,n,8.942,1.673,1.273)
    w.stone.box(0x9d8c76,f,0,-.353,n,9.183,.216,1.498)
    for(const s of sides)for(const d of sides)
      beam(b,0x694e37,f.pos(s*4.291,-1.098,n+.613*d),f.pos(s*4.291,-.139,n+1.674*d),.17,.169)
  }
  for(const s of sides){
    const u=4.901*s
    b.box(wood,f,u,.499,1.549,.432,1.164,.413)
    w.stone.box(0x796c60,f,u,-.313,.882,1.06,2.659,2.862)
    w.stone.box(0xb49b7d,f,u,1.086,.864,1.223,.248,2.936)
    // Step down to the bank on either side of the dressed abutment.
    for(let j=0;j<4;j++){
      const l=2.992-.544*j
      const x=s*(5.327+l*.5)
      w.stone.box(0x645344,f,x,.106+j*.226,.297,l,.223,.741)
      for(let k=0;k<3;k++){
        const a=s*(5.326+(k+.5)*l/3)
        raised(w.stone,(j+k)%2?0x9b8a73:0x887763,f,a,.108+j*.226,.586,l/3-.01,.222,.169,.018)
      }
    }
    for(let j=0;j<4;j++){
      const y=.171+j*.23
      raised(w.stone,j%2?0x988772:0x887362,f,u,y,2.243,1.078,.223,.124,.021)
    }
    for(let j=0;j<4;j++){
      const d=.587*j+.097
      raised(w.stone,j%2?0xb19c85:0xa89278,f,s*(5.617+d),.994-j*.226,.597,.618,.186,.234,.022)
    }
  }
  grille(w,42.796)
  // Low stone shoulders distinguish the two ends of the angled span.
  // Leave the winches and the raised barrier at the Bomhus in silhouette.
  for(const end of [0,outer.length])for(const s of sides){
    const toward=end===0?1:-1
    const u=s*(outer.width*.5+.421)
    const n=end+toward*2.485
    const l=u-.579,r=u+.579,stop=end+toward*5
    prop([outer.point(l,end),outer.point(r,end),outer.point(r,stop),outer.point(l,stop)])
    w.stone.box(0x756950,outer,u,-.628,n,1.016,2.214,4.994)
    for(let i=0;i<5;i++){
      const y=end+(i+.5)*toward
      w.stone.box(i%2?0xa29076:0x95816d,outer,u,.53,y,1.159,.174,.992)
      w.stone.box(0x7d705c,outer,u,.365,y,1.041,.146,.968)
    }
    const x=s*(outer.width*.5+.16)
    const top=end+toward*5.113
    beam(b,wood,outer.pos(x,-1.842,top),outer.pos(x,.784,top),.322,.315,.019,outer)
    for(const h of [.481,.712])w.iron.box(iron,outer,x,h,top,.358,.072,.362)
    beam(b,wood,outer.pos(x,-1.241,top),outer.pos(x,-.183,top+toward*1.786),.18,.167)
  }
}
