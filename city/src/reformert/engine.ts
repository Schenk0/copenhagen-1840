import {along,dist,type Frame} from '../geometry'
import {hip} from '../hip'
import type {Workshop} from '../latin/craft'
import {arch,archFace,sides,wall} from '../mason'
import {rod} from '../moulding'
import {archTop,mould,outline,pointed} from '../trinity/carving'
import {granite,iron} from './lights'
import {engine,pt} from './site'

const brick=0xb36a4e,eave=4.126,spring=2.24,r=1.094
function doors({body,trim,fine}:Workshop,f:Frame,x:number){
  const n=-.213,p=f.pos,b=body.get('red')
  const at=pointed(f,x,spring,r,r)
  archTop(b,brick,at,0,eave)
  mould(b,0x864435,at,[[0,n],[0,0]])
  arch(trim.stone,0x9a533a,archFace(f,x,spring,r,r),0,.211,-.014,.044,17,1)
  wall(body.wood,0x392c1f,f,x-r,x+r,0,spring+r,n-.021)
  const head=(u:number)=>p(x+u,spring+Math.sqrt(r*r-u*u),n)
  for(const s of sides){
    const u=x+s*r
    b.quad(0x854332,p(u,0,0),p(u,spring,0),p(u,spring,n),p(u,0,n))
    for(let i=0;i<7;i++){
      const l=s*(i*r/7+.006),d=s*((i+1)*r/7-.005)
      body.wood.quad(i%3===0?0x986a31:0x9d7033,p(x+l,.041,n),head(l),head(d),p(x+d,.041,n))
    }
    trim.wood.box(0x82572d,f,x+s*.041,1.687,n+.029,.062,3.271,.066)
    for(const y of [.398,2.073]){
      trim.iron.box(iron,f,x+s*.69,y,n+.043,.849,.076,.056)
      trim.iron.box(iron,f,u-s*.045,y,n+.052,.066,.213,.072)
      for(const k of [.357,.647,.938])fine.iron.box(iron,f,x+s*k,y,n+.077,.027,.028,.021)
    }
    trim.iron.box(iron,f,x+s*.149,1.173,n+.051,.107,.18,.043)
    rod(trim.iron,iron,p(x+s*.149,1.178,n+.061),p(x+s*.149,1.178,n+.138),.019)
    outline(fine.iron,iron,f,x+s*.149,1.111,n+.135,.068,.071,.015,10)
    body.stone.box(granite,f,x+s*(r+.099),.219,.003,.195,.442,.444)
  }
  body.stone.box(granite,f,x,.036,-.006,2*r,.073,.486)
}

// Delff's 1800 engine house was entered from the street. Leave the
// churchyard side blind, with a plinth and the same brick cornice.
export function engineHouse(w:Workshop){
  const b=w.body.get('red')
  for(let i=0;i<4;i++){
    const a=engine[i],d=engine[(i+1)%4],f=along(a,d),l=dist(a,d)
    if(i===0){
      let left=0
      for(const u of [1.874,5.126]){
        wall(b,brick,f,left,u-r,0,eave)
        doors(w,f,u)
        left=u+r
      }
      wall(b,brick,f,left,l,0,eave)
    }else{
      wall(b,brick,f,0,l,0,eave)
      w.body.stone.box(granite,f,l/2,.132,0,l,.264,.098)
      for(const x of [l*.222,l*.778]){
        w.trim.iron.box(0x463730,f,x,3.282,.013,.087,.433,.041)
        w.trim.iron.box(iron,f,x,3.266,.034,.252,.047,.021)
      }
    }
    for(const [h,y,out] of [[3.767,.107,.092],[3.892,.145,.151],[4.019,.107,.228]]){
      b.box(h<3.82?0x9e543d:brick,f,l/2,h,.029,l+out,y,out)
    }
  }
  hip(w.body,engine,[pt(35.28,-3.46),pt(37.72,-3.46)],[0,1,1,0],eave,2.158,0xab5537)
}
