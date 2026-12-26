import ledger from '../data/thresholds.json'
import type {Front} from './designs'
import {resident} from './crowd'
import {dimensions,dress,type Model} from './models'
import {stand} from './placement'
import type {Activity} from './people'

// Staged uses of the street, keyed by stable parcel seed. The selected
// window is on the free side of the door, away from walks and cart tracks.
const plan:Partial<Record<number,number[]>>=ledger
export function threshold(seed:number){
  const row=plan[seed]
  if(!row)return
  const [bay,trade,visitors,canvas]=row
  return {bay,trade,visitors,canvas:!!canvas}
}

const cloth=[0xfff1de,0xdedbc5,0x899aa5,0xc0ad8e,0x9b5b4c,0xefe9d2]

export function neighboursAtWork(fronts:Front[]){
  for(const {seed,bw,face:f,y,base,entry,w,awning} of fronts){
    const stall=threshold(seed)
    if(!stall||!entry)continue
    const {bay,trade,visitors}=stall
    const x=(bay+.5)*bw
    const put=dress(f),set=stand(f)
    const mirror=entry.x<w*.5?1:-1
    const pile=x+mirror*.985
    function position(u:number,n:number,target:number,v:number,outfit:number,action:Activity){
      const p=f.point(u,n),q=f.point(target,v)
      resident(p,Math.atan2(q[0]-p[0],q[1]-p[1]),outfit,action)
    }
    const a=seed%2===0
    const twist=(seed%7-3)*.035
    if(trade<0){
      if(trade===-2||trade===-5){
        set('tub',x,.535,twist)
        put('pail',pile,.01,.524,.43,.885)
        put('broom',x-.39,.012,.139,.04,1,0,.147)
      }else if(trade===-3){
        set('stool',x,.51,twist)
        put('basket',x,.442,.51,-.196)
        set('wicker',pile,.497,.241,.91)
      }else if(trade===-4){
        set('case',x,.364,twist)
        put(a?'bundle':'rugs',x,.354,.377,twist+.12)
        put('ladder',pile,.012,.429,twist)
      }else if(trade===-6){
        set('daisies',x,.579,twist,.916)
        put('plantpot',pile,.019,.376,twist,1.321)
        put('roseTray',x,.035,1.214,.22,.657)
      }else{
        set('cask',x,.534,twist,a?.86:1)
        if(a)set('sack',pile,.433,.061)
        else set('case',pile,.413,.094)
      }
      if(visitors)position(x-.369,1.54,x,.324,a?8:3,a?'stoop':'browse')
    }else{
      const grocery=trade===6||trade===7
      const tailor=trade===1||trade===2||trade===5||trade===9||trade===13
      const wine=trade===11||trade===12
      const metal=trade===14||trade===15
      const u=x+.782*mirror
      const offset=mirror*.32
      if(metal&&a){
        set('cask',x,.503,twist)
        put('utensils',x,.874,.514,.08,.72)
        put('wheel',pile,.017,.427,1.54,.833,0,.123)
      }else if(grocery&&seed%3===1){
        set('case',x,.465,twist)
        put(a?'greens':'eggs',x,.354,.454,twist,.855)
        set(a?'asparagus':'potatoes',pile,.587,-.133)
        set('wicker',x-offset,1.028,.252,.812)
      }else{
        set('table',x,.57)
        const height=dimensions.table[1]+.006
        const goods=(name:Model,dx:number,n:number,k=1,yaw=twist)=>
          put(name,x+dx,height,.57+n,yaw,k)
        if(grocery){
          goods(a?'balance':'oranges',-.13,-.077,.81)
          goods(a?'cheese':'rye',.349,.105,.937)
          goods(a?'onion':'coffeeCup',-.386,.202,.857)
          set(a?'greens':'sack',pile,.577,-.164,.831)
        }else if(tailor){
          goods('bolts',.226,0,.891)
          goods('rugs',-.251,-.037,.89,-.169)
          put('shawl',x-.25,height+.086,.914,.061,.803,0,-.041,cloth[seed%6])
          set('case',pile,.418,.141,.854)
        }else if(wine){
          goods('decanter',.19,-.092,1.082)
          goods('flagon',.341,.091)
          goods('flagon',-.337,-.07,1.151)
          goods('saucers',-.142,.121,.729)
          set('cask',pile,.663,twist,.923)
        }else if(trade===10||trade===4){
          goods('pitcher',-.311,-.094)
          goods('bowl',.202,.037)
          goods('coffeeCup',-.034,.106)
          goods('coffeeCup',.337,-.128)
          set('wicker',pile,.469,.187)
        }else if(metal){
          goods('utensils',-.074,-.005,.96)
          goods('potlid',.381,.106,.76)
          set('stool',pile,.613,.27)
        }else{
          goods('books',-.298,-.02)
          goods('ledger',.18,.109,.938)
          goods('inkstand',.249,-.196,.81)
          put('books',x-.294,height+.17,.536,.071)
          set('basket',pile,.481,twist,1.332)
        }
      }
      if(visitors===2){
        position(x-.877*mirror,.954,u,1.67,tailor?2:grocery?8:5,'talk')
        position(x+.236*mirror,1.768,x-.598*mirror,.894,[7,3,11,6,9,1][seed%6],a?'browse':'watch')
      }else if(visitors){
        position(x-.197*mirror,1.66,x+.248*mirror,.63,[5,6,7,3,11,8,2][seed%7],a?'stoop':'browse')
      }
    }
    if(!awning&&(trade===-5||trade===-2||trade===9)){
      const h=base+y*1.214
      put(a?'sheet':'towel',x,h,.186,0,[.867,1.293,1],0,twist*.42,cloth[seed%6])
    }
  }
}
