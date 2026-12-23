import {type Frame} from '../geometry'
import {rod} from '../moulding'
import {type Tower, type Opening, line,panel,surround} from './masonry'

// Each opening doubles as a source of daylight for the interior bake.
// Mullions sit ahead of the glass so their shadows reach the landings.
export function glass(w:Tower,g:Frame,h:Opening,n:number,panes=4,tint=0x675e51){
  const p=line(h)
  const {x,y,r,spring,rise=r}=h
  const b=w.dress.wood
  const lower=h.round?spring-r:y
  panel(w.windows,0xffffff,g,p,n-.012)
  panel(w.body.get('crownGlass'),0xc7d2ca,g,p,n)
  surround(b,tint,g,h,n,[[0,-.077],[0,.087],[-.074,.087],[-.086,.053],[-.086,-.072],[0,-.077]])
  for(let i=1;i<panes;i++){
    const u=2*i/panes-1
    const radius=(rise*rise+r*r)/(2*r)
    const arc=Math.sqrt(Math.max(0,radius*radius-(Math.abs(u)*r+radius-r)**2))
    const top=spring+arc
    const low=h.round?spring-arc:lower
    const size=i*2===panes?.059:.031
    b.box(tint,g,x+u*r,(low+top)*.5,n+.014,size,top-low,.063)
  }
  if(h.round){
    for(let i=1;i<panes;i++){
      const v=2*i/panes-1
      b.box(tint,g,x,spring+v*r,n+.012,2*r*Math.sqrt(1-v*v),.036,.067)
    }
    return
  }
  const rows=Math.max(1,Math.round((spring-y)/.487))
  for(let i=0;i<=rows;i++){
    b.box(tint,g,x,y+(spring-y)*i/rows,n+.024,2*r,!(i%rows)?.078:.028,.051)
  }
  if(r>.694)for(const s of [-1,1]){
    rod(b,tint,g.pos(x,spring,n+.022),g.pos(x+s*r*.702,spring+rise*.655,n+.022),.025,5)
  }
}
