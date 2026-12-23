import * as T from 'three'
import {Batch,along,dist,random,type P} from '../../geometry'
import {grassHeads} from '../../rosenborg/grass'
import {Row} from '../../rosenborg/plants'
import {local} from '../../rosenborg/walks'
import {texture} from '../../surfaces'
import {runoff} from '../../traffic'
import type {YardWork} from '../../wing'
import field from '../../../assets/rosenborg/grass_ground.webp'
import tufts from '../../../assets/rosenborg/grass_ground-n.webp'
import {at} from '../garden/plan'
import {across,axis,court,end,limit,margin,recess,studio} from './site'

// Marstrand looks down from a window over small patches of grass
// flanking a stone threshold. Continue the granite into the court.
export function pavement(work:YardWork){
  const {body}=work
  const rnd=random(779)
  const turf=new Batch(),seed=grassHeads()
  const grass=new Row(body.group,'Charlottenborg · græs',seed.geo,seed.material,541,false)
  const path=(a:P,b:P,w=.197)=>{
    const f=along(a,b),length=dist(a,b)
    const n=Math.ceil(length/(w<.31?1.26:1.118))
    const stones=body.stone
    const colour=[0xa99f8a,0xc0ad93,0xb6ab99,0xa3967d,0x9d9582]
    let prev=0
    for(let j=1;j<=n;j++){
      const u=j===n?length:(j+.273*rnd()-.138)*length/n
      stones.box(colour[Math.floor(5*rnd())],f,(u+prev)*.5,-.012+.009*rnd(),0,u-prev-.014,.086,w)
      prev=u
    }
  }
  for(const [a,b] of [[margin+.372,axis-2.764],[axis+2.764,limit-.372]]){
    const l=end+.611,r=recess-.451
    const p=(u:number,d:number)=>at(u,d)
    const plot=[p(l,a),p(r,a),p(r,b),p(l,b)]
    turf.surface(0x879256,plot,()=>.024,([x,z])=>[x*.549,z*.549])
    for(let i=0;i<4;i++)path(plot[i],plot[(i+1)%4],.179)
    for(let j=0;j<258;j++){
      const [x,z]=local(p(l+.271+rnd()*(r-l-.522),a+.262+rnd()*(b-a-.516)))
      grass.add(x,z,rnd()*6.28,.698,.329+rnd()*.413,0xc5c37f,1.52,.033)
    }
  }
  turf.mesh(body.group,new T.MeshStandardMaterial({map:texture(field,true),normalMap:texture(tufts),roughness:.921,side:T.DoubleSide,vertexColors:true}),false)
  grass.upload()
  for(const n of [axis-.703,axis+.703])path(at(end-.261,n),at(court-.513,n),.431)
  path(at(court-.513,axis),at(studio-1.742,axis),.771)
  for(const d of [margin+1.721,limit-1.731]){
    path(at(court+1.73,d),at(across-1.68,d),.267)
    path(at(across+1.68,d),at(studio-1.669,d),.267)
  }
  for(const u of [court+1.73,studio-1.667]){
    for(const [a,b] of [[margin+1.721,axis-.39],[axis+.39,limit-1.731]]){
      path(at(u,a),at(u,b),.255)
    }
  }
  for(const u of [across-.643,across+.643]){
    for(const [l,r] of [[43.811,axis-.476],[axis+.476,96.73]])path(at(u,l),at(u,r),.286)
  }
  runoff([at(court+1.517,margin+1.57),at(across,margin+1.558),at(studio-1.547,margin+1.599)])
  runoff([at(court+1.532,limit-1.58),at(across,limit-1.557),at(studio-1.453,limit-1.587)])
}
