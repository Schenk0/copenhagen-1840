import {along,dist,type Frame} from './geometry'
import {sides} from './mason'
import {rod} from './moulding'
import {brass,chalk,ivory} from './nyhavn/lodging/joinery'
import {recess,type Hole} from './palace/masonry'
import type {YardWork} from './wing'

// A pair of narrow, outward-opening casements under the fixed upper
// lights. In the front room the centre pair is open to the street.
export function casement({body,trim}:YardWork,f:Frame,o:Hole,depth:number,open=false){
  const {x,y,w,h}=o
  const p=body.get('crownGlass')
  recess(body.get('whitewash'),f,o,ivory,depth)
  const rail=y+h*.672
  body.stone.box(0xbdaa8e,f,x,y-.057,-.051,w+.173,.112,.424)
  body.wood.box(chalk,f,x,y-.036,-.338,w+.123,.072,.401)
  trim.wood.box(ivory,f,x,y-.093,-depth,w+.131,.052,.086)
  for(const s of sides){
    const u=x+s*(w*.5-.048),v=x+s*.027
    const a=along(f.point(u,-.134),open?f.point(u-s*.15,.321):f.point(v,-.134))
    const span=dist(f.point(u,-.134),f.point(v,-.134))
    const b=along(f.point(u,-.134),f.point(v,-.134))
    body.wood.box(white,f,u+s*.024,y+h*.5,-depth*.5,.054,h,depth-.078)
    trim.wood.box(chalk,f,u+s*.079,y+h*.5,-depth,.088,h+.062,.073)
    function pane(g:Frame,base:number,head:number,rows:number){
      const {pos}=g
      p.quad(0xd0dacf,pos(0,base,0),pos(0,head,0),pos(span,head,0),pos(span,base,0),1,rows)
      for(const k of [.015,span-.015])body.wood.box(chalk,g,k,(base+head)*.5,0,.033,head-base,.047)
      for(let j=0;j<=rows;j++){
        const edge=!j||j===rows
        body.wood.box(chalk,g,span*.5,base+(head-base)*j/rows,0,span,edge?.04:.018,edge?.05:.034)
      }
    }
    pane(a,y+.058,rail-.042,3)
    pane(b,rail+.042,y+h-.056,1)
    for(const z of [.126,.917]){
      rod(trim.iron,brass,a.pos(.014,y+z,.028),a.pos(.014,y+z+.102,.028),.012,7)
    }
    trim.iron.box(brass,a,span-.028,y+.63,s*.029,.022,.103,.015)
    rod(trim.iron,brass,a.pos(span-.028,y+.639,s*.031),a.pos(span-.073,y+.677,s*.063),.008,6)
  }
  for(const v of [y+.031,rail,y+h-.027])body.wood.box(ivory,f,x,v,-.142,w,.063,.117)
  body.wood.box(ivory,f,x,(rail+h+y)*.5,-.138,.061,h+y-rail,.126)
  if(!open)body.wood.box(ivory,f,x,(rail+y)*.5,-.138,.057,rail-y,.103)
}

const white=0xe6e1d2
