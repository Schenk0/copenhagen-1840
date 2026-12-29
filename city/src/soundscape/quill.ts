import {random,type P} from '../geometry'
import {penStroke,pageStroke} from '../ledger'
import {centre as press,pressCycle} from '../wahl/press'
import type {Hit} from './work'

const scratches=['nib0','nib1','nib2','nib3','nib4','nib5','nib6','nib7'] as const

export function bookshop(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  const rng=random(118)
  const strokes=new WeakMap<P,number>()
  let lastPage=-1,nib=0

  function writing(q:P,time:number,checking:boolean){
    if(checking){
      const leaf=pageStroke(time)
      if(leaf!==undefined&&leaf!==lastPage){
        lastPage=leaf
        hit(leaf%5?'paperEdge':'leaf',near(q,5.2)*.36,bearing(q),.91+rng()*.106,0,q)
      }
    }
    // A leaf carries across the room. Beyond the counter a quill
    // should quickly disappear under the table conversation.
    const gain=near(q,3.54)
    if(!gain)return
    const mark=penStroke(time)
    if(mark===undefined||mark===strokes.get(q))return
    strokes.set(q,mark)
    nib=(nib+1+Math.floor(rng()*(scratches.length-1)))%scratches.length
    const light=mark%6===1||mark%7===2
    hit(scratches[nib],gain*((light?.037:.068)+rng()*.029),bearing(q),.782+rng()*.334,0,q)
  }

  // The press takes the load gradually. The return is shorter and the
  // loose bar knocks against the spindle when the binder changes grip.
  function binding(clock:number,last:number){
    if(last<0||clock-last>=.19||clock<last)return
    const crossed=(t:number)=>Math.floor((clock-t)/pressCycle)!==Math.floor((last-t)/pressCycle)
    const sound=crossed(.76)?'strain':crossed(4.5)?'timber':crossed(9.365)||crossed(12.69)?'turnscrew':null
    if(sound)hit(sound,near(press,8)*(sound==='turnscrew'?.139:.173),bearing(press),.766+rng()*.252,0,press)
    if(crossed(3.13)||crossed(11.51))hit('board',near(press,7)*.115,bearing(press),.635+rng()*.152,0,press)
  }
  return {writing,binding}
}
