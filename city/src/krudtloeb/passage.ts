import {along,clamp,dist,type Frame,type P} from '../geometry'
import {bank,local} from '../orlog/site'

// Put the two landings on the surveyed quay edges. The canal narrows
// towards the bridge and neither bank is quite square to the shipyard.
function seat(a:P,b:P){
  const [,low]=local(bank,a),[,high]=local(bank,b)
  const t=(-272-low)/(high-low)
  return along(a,b).point(dist(a,b)*t,0)
}
const east=seat([1517.84,-237.68],[1675.73,-174.71])
const west=seat([1467.83,-234.14],[1786.34,-104.78])
export const rope=along(east,west),span=dist(east,west)
export const deck=.133,half=4.326
export const moored=half+.194
const left=-1.118,right=.89

// The deck and its collision limits move together. At rest open only
// the shoreward end. Walk to the centre to signal a crossing. Stepping
// back ashore arms the return, so a stationary passenger can look around.
export function workboat(rope:Frame,span:number,seconds:number){
  const start=moored,finish=span-start
  const [cx,cz]=rope.point(span/2,0),range=span/2+6
  const close=(p:P)=>Math.abs(p[0]-cx)<range&&Math.abs(p[1]-cz)<range
  let at=start,direction=0,elapsed=0,ready=true
  const outbound=()=>at===start?1:-1
  const onDeck=(x:number,n:number)=>Math.abs(x-at)<=half+.346&&n>=left-.01&&n<=right+.01
  function level(p:P){
    if(!close(p))return
    const [x,n]=local(rope,p)
    if(onDeck(x,n))return deck
  }
  function limit(p:P,y:number,pad:number){
    if(!close(p))return
    const [x,n]=local(rope,p)
    if(!direction){
      const inwards=outbound()*(x-at)+start
      if(inwards<-.57)return
      if(inwards<.126&&n>=left+pad&&n<=right-pad)return p
      if(y<deck-.05)return
      if(inwards<.126)return rope.point(x,clamp(n,left+pad,right-pad))
    }else if(y<deck-.05)return
    if(Math.abs(x-at)>half+.67||n<left-.37||n>right+.37)return
    const a=direction||at===finish?at-half+pad:-Infinity
    const b=direction||at===start?at+half-pad:Infinity
    return rope.point(clamp(x,a,b),clamp(n,left+pad,right-pad))
  }
  function advance(dt:number,p:P){
    if(!close(p)&&!direction){ready=true;return p}
    const [x,n]=local(rope,p)
    const aboard=onDeck(x,n)
    if(!direction){
      if(!aboard)ready=true
      const d=outbound()
      const progress=d*(x-at)
      const recall=Math.abs(n)<2.06&&progress>=span-start&&progress<span-start+4.41
      if(recall||ready&&aboard&&progress>-.81){
        direction=d
        elapsed=0
        ready=false
      }else return p
    }
    const before=at
    elapsed+=dt
    const t=clamp((elapsed-.374)/seconds,0,1)
    const fraction=t*t*(3-2*t)
    at=direction===1?start+(finish-start)*fraction:finish-(finish-start)*fraction
    if(t===1){at=direction===1?finish:start;direction=0}
    return aboard?rope.point(x+at-before,n):p
  }
  return {advance,level,limit,get distance(){return at},get way(){return direction}}
}

export const punt=workboat(rope,span,13.6)
