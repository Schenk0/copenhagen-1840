import {aired} from '../slot79/windows'
import type {Frame} from '../geometry'
import {sides} from '../mason'
import {glass,mezzanine,stateRoom} from '../windows'
import type {YardWork} from '../wing'
import {ash,lintel,pale,recess,sandstone,type Hole,type Finish} from './masonry'

// The palace photograph shows whole groups of light sashes on the sunny
// front. The particular height and distribution of shades are staging.
function suncloth(work:YardWork,f:Frame,o:Hole,id:number,t:number){
  const {x,y,w,h}=o,p=f.pos,b=work.body.stone
  const l=x-w*.5,r=x+w*.5,top=y+h,low=y+h*(.12+(id%7)*.069)
  b.quad(0x302a23,p(l,y,t-.17),p(l,top,t-.17),p(r,top,t-.17),p(r,y,t-.17))
  for(const u of [l,r])b.quad(0x453e33,p(u,y,t-.18),p(u,top,t-.18),p(u,top,t),p(u,y,t))
  b.quad(0x574b3e,p(l,y,t),p(l,y,t-.17),p(r,y,t-.17),p(r,y,t))
  const fold=(i:number,v:number)=>p(l+w*i/12,v,t-.069-(i%2)*.022)
  for(let i=0;i<12;i++)
    b.quad(i%2?0xd4c4a4:0xe9dec2,fold(i,low),fold(i,top),fold(i+1,top),fold(i+1,low))
  b.box(0x98704d,f,x,low,t-.081,w,.052,.049)
}

// Deeper architraves, a sheltered dark return and an unpainted stone
// stool distinguish the palace sashes from the simpler adjoining ranges.
export function casement(work:YardWork,f:Frame,o:Hole,id:number,finish:Finish,paint=0xefe7d2,shade:boolean|'open'=false){
  const {x,y,w,h}=o,{body,trim}=work,{pos}=f
  const l=x-w*.5,r=x+w*.5,top=y+h,low=h<2.1
  const deep=finish==='attic'?.223:.381,t=-deep+.03
  recess(body.stone,f,o,0x998770,deep)
  if(shade==='open')aired(work,f,o,id,paint,t)
  else if(shade){
    suncloth(work,f,o,id,t)
    body.get('crownGlass').quad(0xcfdad7,pos(l,y,t),pos(l,top,t),pos(r,top,t),pos(r,y,t),4,6)
  }else glass(body.panes,paint,id,pos(l,y,t),pos(l,top,t),pos(r,top,t),pos(r,y,t),low?mezzanine:stateRoom)
  body.stone.box(sandstone,f,x,y-.067,.005,w+.389,.127,.493)
  if(finish!=='attic'){
    for(const s of sides){
      // One bevel returns into the recess. The narrow dark fillet
      // between the two light bands survives the shade in the court.
      const at=(d:number,n:number,t:number)=>pos(x+s*(w*.5+d),t,n)
      const contour=[[0,-.013],[0,.109],[.038,.141],[.073,.143],[.091,.108],[.142,.108],[.176,.062],[.176,-.012]]
      for(let j=1;j<contour.length;j++){
        const [u,a]=contour[j-1],[v,b]=contour[j]
        body.stone.quad(j===4?0x998770:j===2||j===6?0xffefcf:pale,
          at(u,a,y-.014),at(u,a,top+.139),at(v,b,top+.139),at(v,b,y-.014))
      }
    }
    body.stone.box(pale,f,x,top+.068,.077,w+.419,.135,.194)
    trim.stone.box(ash,f,x,y-.152,.045,w+.324,.039,.334)
    trim.stone.box(pale,f,x,y-.039,.211,w+.463,.073,.178)
    if(finish!=='plain')lintel(work,f,x,top,w,pale,finish==='lower')
    if(finish==='pediment'){
      const half=w*.5+.369
      const at=(u:number,dy:number,n:number)=>pos(x+u,top+.375+dy,n)
      body.stone.tri(0xac9f87,at(-half,0,.026),at(0,.66,.026),at(half,0,.026))
      for(const s of sides){
        const edge=[[0,.019],[.012,.228],[.067,.341],[.123,.351],[.158,.477],[.255,.466],[.256,-.034]]
        for(let i=1;i<edge.length;i++){
          const [a,d]=edge[i-1],[b,n]=edge[i]
          body.stone.quad(i===1?ash:pale,at(s*half,a,d),at(s*half,b,n),at(0,.66+b,n),at(0,.66+a,d))
        }
      }
    }
  }
  if(shade==='open')return
  // Three visible faces per bar. The glass closes the back and the
  // ends sit inside the rebates. Keep the main cross at a distance for
  // the clear glazing that shows real folds behind it.
  function bar(u:number,v:number,s:number,d:number,z:number,vertical:boolean){
    const b=shade&&s>.06?body.stone:trim.wood
    const a=vertical?u-s/2:u-d/2,r=2*u-a
    const h=vertical?v-d/2:v-s/2,q=2*v-h,n=t+z
    b.quad(paint,pos(a,h,n),pos(a,q,n),pos(r,q,n),pos(r,h,n))
    if(vertical)for(const x of [a,r])trim.wood.quad(paint,pos(x,h,n),pos(x,q,n),pos(x,q,t),pos(x,h,t))
    else for(const y of [h,q])trim.wood.quad(paint,pos(a,y,n),pos(r,y,n),pos(r,y,t),pos(a,y,t))
  }
  for(const u of [l+.04,x,r-.04])bar(u,y+h*.5,u===x?.096:.08,h,.059,true)
  for(const v of [y+.031,y+h*(low?.5:.6667),top-.036])bar(x,v,.076,w,.071,false)
  for(const u of [l+w*.25,l+w*.75])bar(u,y+h*.5,.024,h,.038,true)
  if(!low)for(const j of [1,2,3,5])bar(x,y+h*j/6,.026,w,.042,false)
}
