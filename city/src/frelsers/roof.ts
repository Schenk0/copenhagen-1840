import {along,type Frame,type P} from '../geometry'
import {shifted,sides} from '../mason'
import {rod} from '../moulding'
import {blue,copper,type Frelsers} from './fabric'
import {church,core,eaves,half,low,ridge,square} from './site'

const tile=0x424044, glaze=0x4c4946, lead=0x61746a
const lip=eaves+.113
const hip=half+1.231, corner=square+1.214

function dormer(w:Frelsers,g:Frame,y:number){
  const b=w.roof.wood,sheet=w.roof.get('sheet')
  const r=.647,h=y+1.235,t=h+.76
  const p=g.pos
  b.box(0x282522,g,0,y+.524,-.141,1.284,1.453,.271)
  b.box(0x6a4830,g,0,y+.624,.01,.964,.911,.112)
  b.tri(lead,p(-r,h,.077),p(0,t,.077),p(r,h,.077))
  for(const s of sides){
    b.box(blue,g,.532*s,y+.598,.035,.121,1.266,.151)
    sheet.tri(lead,p(r*s,y-.113,0),p(r*s,h,.031),p(r*s,h,-1.873),[0,0],[0,1.32],[1.893,1.32])
    sheet.quad(copper,p((r+.169)*s,h-.092,.237),p(0,t,.237),p(0,t,-2.729),p((r+.169)*s,h-.092,-2.729),2.95,1.137)
    rod(w.dress.iron,copper,p((r+.169)*s,h-.093,.237),p(0,t,.237),.069)
  }
  b.box(lead,g,0,y+.046,.11,1.361,.137,.233)
  b.box(lead,g,0,h-.049,.084,1.475,.147,.219)
  for(const h0 of [.275,.92])w.dress.iron.box(0x282620,g,-.28,y+h0,.077,.518,.058,.032)
}

// The steep glazed-tile fields meet at a cross. A shallower copper
// valley folds into it from each corner of the original fifty-alen square.
export function roofs(w:Frelsers){
  const b=w.roof.roof,sheet=w.roof.get('sheet')
  for(const [i,{g,extent}] of church.entries()){
    const depth=extent+1.21,run=depth-hip
    const p=(u:number,n:number,y=lip)=>g.pos(u,y,n-extent)
    const at=(u:number,n:number)=>g.point(u,n-extent)
    const peak=p(0,i===2?square:run,ridge),mid=p(0,0,ridge)
    const fall=Math.hypot(hip,ridge-lip),uv=(x:number,y:number):P=>[x*.474,y*.461]
    rod(w.roof.iron,glaze,mid,peak,.157,8)
    if(i!==2)b.tri(tile,p(-hip,depth),peak,p(hip,depth),uv(-hip,0),uv(0,fall),uv(hip,0))
    for(const s of sides){
      const edge=p(hip*s,depth),shoulder=p(hip*s,corner),out=p(corner*s,corner)
      if(i===2){
        // The belfry interrupts the western hip. Bed the two little
        // returns just below its louvres instead of roofing the tower.
        const y=low-.223,drop=Math.hypot(y-lip,hip-core)
        const left=p(s*core,square,y),right=p(s*core,extent,y)
        const front=p(0,extent,lip+1.43)
        b.tri(tile,mid,peak,left,uv(0,fall),uv(square,fall),uv(square,drop))
        b.tri(tile,mid,left,shoulder,uv(0,fall),uv(square,drop),uv(corner,0))
        b.tri(tile,left,shoulder,right,uv(square,drop),uv(corner,0),uv(extent,drop))
        b.tri(tile,right,edge,shoulder,uv(extent,drop),uv(depth,0),uv(corner,0))
        b.tri(tile,front,p(0,depth),edge,uv(0,1.874),uv(0,0),uv(hip,0))
        b.tri(tile,front,edge,right,uv(0,1.874),uv(hip,0),uv(core,drop))
        rod(w.roof.iron,lead,edge,right,.131)
        rod(w.roof.iron,lead,left,right,.111)
        rod(w.roof.iron,lead,front,right,.119)
      }else{
        b.tri(tile,shoulder,mid,peak,uv(corner,0),uv(0,fall),uv(run,fall))
        b.tri(tile,shoulder,peak,edge,uv(corner,0),uv(run,fall),uv(depth,0))
        rod(w.roof.iron,glaze,peak,edge,.116,8)
      }
      sheet.tri(copper,out,mid,shoulder,[corner,0],[0,Math.hypot(corner,ridge-lip)],[hip,0])
      rod(w.roof.iron,lead,mid,shoulder,.072)
      if(s>0)rod(w.roof.iron,copper,mid,out,.092)
      for(let j=1;j<10;j++){
        const u=(hip+j*(corner-hip)/10)*s
        rod(w.dress.iron,copper,mid,p(u,corner),.027,4)
      }
      for(const [a,d] of [[edge,shoulder],[shoulder,out]])rod(w.roof.iron,lead,a,d,.139)
      const off=hip-1.026
      const lane=along(at(s*off,corner+3.578),at(s*off,corner+3.578-s))
      dormer(w,lane,lip+(ridge-lip)*(1-off/hip))
      const inner=5.478
      if(i!==2)dormer(w,along(at(s*inner,12.784),at(s*inner,12.784-s)),lip+(ridge-lip)*(1-inner/hip))
      if(i!==2)dormer(w,shifted(g,s*5.024,.189),lip+(ridge-lip)*1.021/hip)
    }
    rod(w.roof.iron,lead,p(-hip,depth),p(hip,depth),.149)
    if(i!==2)dormer(w,shifted(g,0,-3.774),lip+(ridge-lip)*4.984/hip)
  }
}
