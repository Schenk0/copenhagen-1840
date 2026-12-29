import * as T from 'three'
import { Batch, type Frame, random } from './geometry'
import { paint } from './materials'
import { type Model,dress,dimensions } from './models'
import { rod } from './moulding'

export type Trade = 'butcher' | 'produce' | 'dealer'

// Shadows from articles standing on a board. Sunlight is cast by the meshes.
const shade=paint(64,64,ctx=>{
  const m=ctx.createRadialGradient(32,32,1,32,32,32)
  m.addColorStop(0,'#050302a9')
  m.addColorStop(.39,'#05030286')
  m.addColorStop(.69,'#05030220')
  m.addColorStop(1,'#05030200')
  ctx.fillStyle=m
  ctx.fillRect(0,0,64,64)
})
const ao=new T.MeshBasicMaterial({map:shade,transparent:true,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-.6})
export function counter(shadows:Batch,f:Frame,y:number,n:number){
  const put=dress(f)
  return (name:Model,x:number,z=0,turn=0,k=1,tint=0xffffff)=>{
    put(name,x,y,n+z,turn,k,0,0,tint)
    const [w,,d]=dimensions[name]
    const a=w*k*.69,b=d*k*.72
    function at(u:number,v:number){
      return f.pos(x+u*Math.cos(turn)-v*Math.sin(turn),y+.0024,n+z+u*Math.sin(turn)+v*Math.cos(turn))
    }
    shadows.quad(0xffffff,at(-a,-b),at(-a,b),at(a,b),at(a,-b))
  }
}

export function shadeCounters(parent:T.Group,b:Batch){
  b.mesh(parent,ao,false)
}

export function merchandise(b:Batch,shadows:Batch,f:Frame,trade:Trade,n:number,seed:number,end:number,eaves:number){
  const {pos}=f
  const put=dress(f)
  const r=random(3821+seed*77)
  const h=.9075
  const stock=counter(shadows,f,h,n)
  const reversed=seed===10||seed===28
  const hand=seed%2===0&&!reversed?-1:1
  const side=Math.min(1.37,end-.39)
  const y=eaves-.105
  const hook=n-.142
  rod(b,0x44332a,pos(-end,y,hook),pos(end,y,hook),.017,8)
  for(const s of [-1,1]){
    b.box(0x5c4331,f,s*(end-.056),y,n-.104,.043,.069,.17)
    b.box(0x6a4833,f,s*(end-.056),y,hook,.08,.037,.058)
    rod(b,0x473c2b,pos(s*(end-.056),y,n-.103),pos(s*(end-.16),y-.123,n-.033),.009)
  }
  function hang(name:'links'|'gammon'|'braid'|'shawl',x:number,turn:number,k:number,tint=0xffffff){
    put(name,x,y+.015-dimensions[name][1]*k,hook,turn,k,0,0,tint)
  }
  if(trade==='dealer'){
    const fabric=[0xfffdfb,0xd4eaff,0xd6ffef,0xfcf1c7,0xffdcd7]
    const cloth=(j:number)=>fabric[(seed+j)%5]
    hang('shawl',hand*(end-.34),.043,.97,cloth(3))
    hang('shawl',hand*(end-.743),-.04,.82,cloth(4))
    if(seed%3===0)hang('shawl',-hand*side,.06,1.08,cloth(1))
    switch(seed%3){
      case 0:
        stock('books',-1.11,.104,.18)
        stock('candles',-1.32,-.087,.1,1.11)
        stock('candles',-1.049,-.139,.34,.82)
        if(seed===0){
          // Leave one board clear for the picture. His thumb hooks
          // behind the rail when he tips it up from the counter.
          stock('rugs',-.738,.029,-.065,.97,cloth(4))
        }else{
          stock('rugs',-.525,.029,-.141,1.14,cloth(4))
          stock('books',.074,.042,-.13,1.08)
          put('books',.077,h+.182,n+.04,.159,.91)
        }
        stock('pitcher',.545,-.05,-.36,1.04)
        stock('ladle',.58,.129,1.09)
        stock('pan',.954,.004,-.51,1.16)
        stock('ewer',1.31,-.088,1.133,1.171)
        stock('candles',1.34,.097)
        break
      case 1:
        stock('potlid',-1.16,-.084,-.23,1.18)
        stock('ladle',-1.188,.141,1.58)
        stock('bowl',-.71,.016,.43,1.18)
        put('bowl',-.726,h+.055,n+.023,.151,1.01)
        stock('ewer',-.357,-.09,.46,1.24)
        stock('ewer',-.251,.131,-.33,.81)
        stock('candles',-.08,.07)
        stock('candles',.039,-.054,-.52,1.21)
        stock('rugs',.495,.014,.032,1.08,cloth(1))
        stock('pitcher',1.089,-.082,.16,1.47)
        stock('bowl',1.238,.146,.489,.72)
        stock('hamper',.941,.13,.312,.86)
        break
      default:
        stock('rugs',-1.246,-.01,-.123,1.1,cloth(1))
        stock('books',-.754,.009,.139,.976)
        stock('saw',-.184,-.118,-.083,1.06)
        stock('knife',-.353,.123,.039)
        stock('axe',.117,.089,.148,.821)
        stock('ewer',.731,-.145,-.073)
        stock('candles',.805,.13,.122,1.065)
        stock('rugs',1.185,.015,.071,1.19,cloth(3))
    }
  }else if(trade==='butcher'){
    for(const s of [-1,1]){
      const x=s*(side+.073*(r()-.5))
      hang(s===hand || seed%5===0?'gammon':'links',x,r()*.73-.3,.91+r()*.21)
      if(s===hand || seed%4===0){
        hang(seed%3===0?'gammon':'links',x-s*.329,r()-.48,.843+r()*.139)
        if(seed%3!==0)hang('links',x-s*.548,r()*.53-.25,.777+r()*.104)
      }
    }
    // Leave room for the seller's serving hand at the two reversed benches.
    const block=reversed?1.04:hand*.89
    const board=reversed?.544:hand*.228
    stock('block',block,-.026,seed)
    put('bacon',block,h+.212,n-.021,.12*hand)
    stock('knife',block+hand*.391,-.042,1.413,1.43)
    stock('bacon',reversed?.462:hand*.279,.076,hand*.078,1.109)
    stock('board',board,-.136,-.012,.794)
    put('knife',board-hand*.012,h+.032,n-.127,-.23,1.156)
    stock('balance',-hand*.718,.01,-hand*.023,.926)
    if(seed%3)stock('bowl',-hand*side,.051,r(),1.062)
    else stock('ewer',-hand*side,.089,.178,1.134)
    put('pail',-hand*(end-.47),.02,n-.69,seed,.882)
  }else{
    const x=hand*(end-.394)
    for(let i=0;i<2+seed%2;i++)hang('braid',x-hand*i*.207,r()*6,.78+r()*.42)
    if(seed%2===0)stock('sack',-hand*side,.01,.785,.848)
    else stock('roekurv',-hand*side,.007,.28,.958)
    stock('radishes',-hand*.774,-.002,r(),1.08)
    stock('leeks',hand*.02,.112,hand*.138,1.074)
    stock('radisebundt',hand*.077,-.13,3.124,.924)
    if(seed%3!==1){
      stock('spidskaal',hand*.629,.064,r()*6,.969)
      stock('cabbage',hand*.835,-.107,r()*6,.864)
      stock('spidskaal',hand*.918,.134,r()*6,.747)
    }else stock('balance',hand*.693,.036,-.018,.848)
    stock(seed%2?'rye':'roots',hand*side,.01,-.085,.924)
    stock('onion',-hand*.476,.077)
    stock('onion',-hand*.394,.134,.582)
    put('bundle',hand*(end-.481),.005,n-.62,1.12*seed)
  }
  // The shelves can be seen through the gaps between hanging goods.
  const lower=counter(shadows,f,1.0425,-n+.227)
  const upper=counter(shadows,f,1.616,-n+.174)
  for(const s of [-1,1]){
    const x=s*(end-.424)
    upper('ewer',x,.006,r()*6,1.137)
    if(seed%3!==2||s===1){
      upper('flagon',x-s*.209,-.036,r(),1.016)
      upper('flagon',x-s*.335,.022,r(),.88)
    }
    if(trade==='produce')lower(s>0?'cabbage':'sack',x,-.01,r(),.836)
    else if(trade==='butcher') lower('bowl',x,.017,r(),1.06)
    else lower(s>0?'books':'potlid',x,.02,.08,.992)
    lower(s<0?'rugs':'basket',x-s*.575,.0,.051,.907)
    if(r()>.399)upper('hamper',x-s*.719,-.012,seed,1.113)
  }
}
