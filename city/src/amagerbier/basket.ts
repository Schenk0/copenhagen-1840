import {type Group} from 'three'
import {piece,unit} from '../gadeliv/stage'
import {random,type V} from '../geometry'
import {rod} from '../moulding'

const {PI,sin,cos,sqrt}=Math
const wire=0xc9a66a
const straw=[0xbc8847,0xd4a660,0xca9353,0xb7823e,0xb98c52,0xd3a460]
const shaft=0x9d703d
const iron=0x4c4236

// An upside-down skep. The hollow stays visible when the pole tilts
// or the player looks over it. Bind the straw roll to the previous coil.
export function skep(parent:Group){
  return piece(parent,b=>{
    const coil=.042,rows=14
    const radius=(v:number)=>.264*sqrt(1-Math.max(0,1-v/rows)**3.23)
    const r=random(492)
    const at=(a:number,v:number,out:number):V=>{
      const w=Math.max(0,radius(v)+out+.002*sin(6*a+.66*v))
      const y=coil*(v-rows)+.0034*sin(a*4-.44*v)+.0023*cos(a*7+.79*v)
      return [cos(a)*w,y,sin(a)*w]
    }
    const bands=36
    const profile=[0,.011,.014,.011,0]
    for(let i=0;i<rows;i++){
      for(let j=0;j<bands;j++){
        const a=2*PI*j/bands,t=2*PI*(j+1)/bands
        const shade=straw[(i+Math.floor(2*r()))%straw.length]
        const bind=a+.056*i+.071*(r()-.5)
        const tie=(k:number,s:number)=>at(bind+.014*k+.018*s,i+k*.25,profile[k]+.0024)
        for(let k=0;k<4;k++){
          const v=i+k*.25,l=profile[k],h=profile[k+1]
          b.quad(k===0?0x946333:shade,at(a,v,l),at(t,v,l),at(t,v+.25,h),at(a,v+.25,h))
          if(i>1&&j%3===0)
            b.quad(i%2?wire:0xa27539,tie(k,-1),tie(k,1),tie(k+1,1),tie(k+1,-1))
        }
        // Stray pale and dark fibres catch light along each hand-tied roll.
        if(i>1){
          const s=.343+r()*.315
          b.tri(r()>.545?0xf8d78e:0x976323,at(a,i+s,.0145),
            at(t,i+s+.047,.0148),at(a,i+s+.061,.0145))
        }
        b.quad(i>11?0x986735:0x71431e,at(a,i,-.026),at(a,i+1,-.026),
          at(t,i+1,-.026),at(t,i,-.026))
        if(i===rows-1)b.quad(0xd0a457,at(a,i+1,0),at(t,i+1,0),at(t,i+1,-.026),at(a,i+1,-.026))
      }
    }
    b.post(0x835729,[0,0],-.603,-.536,.047,.085,14)
    // Tines and a light binding, with the pole extending below the lower hand.
    const heel:V=[.104,-.867,.05]
    rod(b,shaft,[.343,-1.875,.17],heel,.018,10)
    rod(b,iron,[.126,-.969,.062],heel,.023,8)
    for(const s of [-1,1]){
      const elbow:V=[.036,-.629,s*.108]
      const foot:V=[0,-.544,s*.179]
      const shoulder:V=[0,-.413,s*.244]
      rod(b,iron,heel,elbow,.013)
      rod(b,iron,elbow,foot,.012)
      rod(b,iron,foot,shoulder,.011)
      rod(b,iron,shoulder,[0,-.273,.274*s],.008)
    }
    for(const h of [-.322,-.335])for(let i=0;i<26;i++){
      const loop=(j:number)=>unit.pos(.273*cos(j*PI/13),h,.273*sin(j*PI/13))
      rod(b,0x765122,loop(i),loop(i+1),.006,5)
    }
  })
}

export function rake(parent:Group){
  return piece(parent,b=>{
    rod(b,shaft,[-1.42,-1.201,.593],[0,0,0],.017,9)
    rod(b,0x765032,[-.179,.036,-.018],[.175,-.033,.008],.026,7)
    for(let j=0;j<7;j++){
      const x=-.159+j*.053
      const h=-x*.19
      rod(b,0x875a30,[x,h,0],[x-.03,h-.098,-.174],.009,6)
    }
    // A linen binding where the shank meets the head.
    for(let i=0;i<4;i++){
      const y=-.067-.017*i
      rod(b,wire,[1.18*y,y,-.492*y],[1.18*(y-.013),y-.013,-.492*(y-.013)],.019,8)
    }
  })
}
