import type {Front} from '../designs'
import {lights,windowWidth} from '../facade'
import {along,type Frame} from '../geometry'
import type {MarketCloth} from '../marketCloth'
import type {Work} from '../mason'
import {rod} from '../moulding'

// A roll of linen inside a closed sash. Keep the existing room visible
// below it and the casement rails in front of the cloth.
export function linenBlind({wood}:Work,cloth:MarketCloth,front:Front,bay:number,floor:number,drop:number){
  const {face,bw,h,seed,floors,base,sash}=front
  const {y,head}=lights(base,(h-base)/floors,floor,floors)
  const x=bw*(bay+.5),width=2*windowWidth(bw)-.081
  const length=(head-y)*drop,top=head-.032,n=-.118-.002*(seed%9)
  const spec={field:floor?0xe1d6b7:0xd9c7a6,trim:0xa79371,braid:0}
  cloth.patch(12,2,width,spec,(u,v)=>({
    p:face.pos(x+width*(u-.5),top-length*v,n+.012*Math.sin(u*26+bay)*v),
    grain:[u*width,v*length],slack:0,hem:length*(1-v)
  }))
  wood.box(0x876441,face,x,top-length,n+.012,width,.034,.036)
  if(floor>1)wood.box(sash,face,x,top-length*.5,n+.046,.067,length+.014,.049)
  const rails=seed%5===3?[.226,.441,.659,.82]:[.342,.659]
  for(const t of rails){
    if(t<1-drop||t===.659&&floor<2)continue
    wood.box(sash,face,x,y+(head-y)*t,n+.049,width,t===.659?.068:.026,.052)
  }
}

// Each piece is bunched over a rod. Start on its back, round the top,
// then let the folds fan out and blow clear of the bottom rail.
export function drape(cloth:MarketCloth,f:Frame,x:number,h:number,n:number,w:number,drop:number,field:number,trim:number){
  const {sin,cos,PI}=Math
  const narrow=w<.3
  const folds=narrow?1:Math.round(w*3)+1
  const phase=drop*12
  const spec={field,trim,braid:w>.52?4:0}
  cloth.patch(narrow?10:folds*6,12,w,spec,(u,v)=>{
    const fall=Math.max(0,1.5*v-.5)
    const turn=Math.min(1,3*v)*PI
    const flap=(sin(PI*(u*folds*2+.167*fall+.136*sin(7*u))+phase)+.39*cos(u*34+fall*2.7))*(narrow?.41:1)
    // At a window the hanging length turns back under the shelf.
    const back=Math.max(0,Math.min(1,(fall*drop-.492)*6))
    const billow=n===0?.079*sin(PI*fall)+.029*fall:.046*sin(PI*fall)-.078*back
    const spread=(u-.5)*w*(.784+.216*fall)+.026*fall*sin(4*fall+4*u)
    const fold=flap*(.014+.034*fall)
    const y=h+(.049+fold)*sin(turn)-fall*(drop+.028*flap+(narrow?.016:.051)*sin(u*6.4+phase))
    const z=n-(.049+fold)*cos(turn)+billow
    return {p:f.pos(x+spread,y,z),grain:[u*w,fall*drop+turn*.051],slack:fall*fall*.423,hem:(1-fall)*drop+(PI-turn)*.051}
  })
}

// A sample hung at right angles to the house can be seen up the street.
export function arm({wood,iron}:Work,cloth:MarketCloth,f:Frame,x:number,h:number,field:number,trim:number){
  const {pos}=f
  const metal=0x49382f
  const bar=along(f.point(x,0),f.point(x,1))
  iron.box(metal,f,x,h+.144,.092,.093,.821,.203)
  rod(iron,metal,pos(x,h+.453,.103),pos(x,h,1.354),.023)
  rod(wood,0x71472e,pos(x,h,.087),pos(x,h,1.598),.036,8)
  for(const n of [.196,1.315,1.54])rod(iron,0xae8044,pos(x,h,n-.045),pos(x,h,n+.045),.055,8)
  drape(cloth,bar,.86,h,0,1.208,1.477,field,trim)
}
