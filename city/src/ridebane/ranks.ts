import type {Group} from 'three'
import {along} from '../geometry'
import {shifted,sides,Work} from '../mason'
import {arcade} from './arcade'
import {rank,depth,inner,span,reach,midway,pier,length} from './rankPlan'
import {upper,backing,returnWall,backstreet} from './elevation'
import {vaults} from './vaults'
import {mansard} from './mansard'
import {pt} from './site'
import {post,rack} from '../stald79/kit'
import {cabriolet} from '../stald79/cabriolet'

export function ranks(parent:Group){
  for(const s of sides){
    const a=rank(s)
    const w={body:new Work('honed'),trim:new Work('honed')}
    const {body,trim}=w
    const f=shifted(a.f,-pier*.5,0)
    const outside=along(f.point(length,-reach),f.point(0,-reach))
    const id=s<0?1767:1811
    arcade(w,a)
    vaults(w,a)
    upper(w,f,id,s<0)
    backing(w,shifted(f,0,-depth),id+164)
    backstreet(w,outside,id+83,s<0)
    for(const t of sides){
      const x=t<0?0:length
      const end=along(f.point(x,t<0?-reach:0),f.point(x,t<0?0:-reach))
      returnWall(w,end,t)
    }
    body.stone.box(0x95836f,f,length*.5,-.106,-depth*.5,length,.331,depth)
    const b=body.get('graniteSetts')
    const p=f.pos
    b.quad(0xdac6a7,p(0,.068,0),p(0,.068,-depth),p(length,.068,-depth),p(length,.068,0),length*.794,depth*.863)
    for(const n of [-.02,-.527,-depth+.383])
      trim.stone.box(0xbcab91,f,length*.5,.049,n-.014,length,.071,.232)
    mansard(w,f,id+401)
    if(s<0)rack(w.trim,shifted(post,3.319,-.848),0,0x384f6a)
    else cabriolet(w)
    const centre=pt(s*(inner+5.183),midway)
    body.finish(parent,s<0?'Ridehuset':'Hofteatret',centre,478)
    trim.finish(parent,'Arcades and riding houses',centre,152)
  }
}
