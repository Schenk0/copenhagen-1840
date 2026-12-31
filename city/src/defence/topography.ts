import {clamp,dist,type P,type V} from '../geometry'

export const deck=5.287
export const mix=([x,z]:P,[u,v]:P,t:number):P=>[x+(u-x)*t,z+(v-z)*t]
export type Profile={lip:P;street:P;walk:P;rail:P;bank:P;atGate?:boolean}

// Keep the traced crests and both toes but carry the avenue between
// the shoulders of each bastion, leaving its centre to the miller.
export function profiles(brow:P[],turns:number[],foot:(i:number)=>P,ditch:(i:number)=>P){
  return brow.map((lip,i):Profile=>{
    const left=turns.filter(j=>j<=i).at(-1)!
    const right=turns.find(j=>j>=i)!
    const to=dist(lip,brow[left])
    const f=i===left?0:to/(to+dist(lip,brow[right]))
    const base=mix(brow[left],brow[right],f)
    const street=mix(foot(left),foot(right),f)
    return {lip,street,walk:mix(base,street,.332),rail:mix(base,street,.521),bank:ditch(i)}
  })
}

export function promenade(stations:Profile[],sign:number){
  const avenue=stations.map(s=>s.walk)
  const length=avenue.map((_,i)=>i?dist(avenue[i-1],avenue[i]):0)
  const walkLength=length.reduce((n,a)=>a+n,0)
  const stroll=(metres:number,offset=0)=>{
    let i=1
    while(i<length.length-1&&metres>length[i])metres-=length[i++]
    const t=clamp(metres/length[i],0,1)
    const [u,n]=mix(avenue[i-1],avenue[i],t)
    const a=avenue[i-1],b=avenue[i]
    return [u+sign*offset*(b[1]-a[1])/length[i],n-sign*offset*(b[0]-a[0])/length[i]] as P
  }
  return {avenue,walkLength,stroll}
}
function station(path:Profile[],i:number,t:number,field:(p:P)=>number,lift:(p:P)=>number){
  const a=path[i-1],b=path[i]
  const at=(k:Exclude<keyof Profile,'atGate'>)=>mix(a[k],b[k],t)
  const lip=at('lip'),bank=at('bank'),rail=at('rail'),street=at('street')
  const rise=!b.atGate&&i+1===path.length?Math.min(1,(1-t)*dist(a.walk,b.walk)/23.56):1
  const crest=deck+lift(at('walk'))
  const point=([x,z]:P,y:number):V=>[x,.021+(y-.021)*rise,z]
  const face=(r:number,h:number)=>point(mix(lip,bank,r),h+(crest-deck)*Math.min(1,h/deck))
  const heel=(r:number,h:number)=>point(mix(rail,street,r),h*crest/deck)
  // Undulations in the wide bastions die away under the mill yards,
  // the level walk and the moulded lip at the edge of the ditch.
  const span=dist(lip,rail)
  const interior=Array.from({length:31},(_,i)=>{
    const f=(i+1)/32
    const location=mix(lip,rail,f)
    const w=clamp((1-f)*span*.152-1.621,0,1)*clamp(f*span*.224,0,1)
    return point(location,crest+(w>0?w*field(location):0))
  })
  return [
    face(.999,.021),face(.87,.194),face(.791,.612),face(.36,6.385),face(.316,6.643),
    face(.124,6.827),face(.097,6.747),face(.024,5.386),point(lip,crest),
    ...interior,point(rail,crest),heel(.088,5.19),heel(.91,.286),heel(1,.021)
  ]
}

export function topography(field:(p:P)=>number,lift:(p:P)=>number){
  type Face={a:V;b:V;c:V;inv:number}
  const faces:Face[]=[]
  const bins=new Map<number,Face[]>()
  const key=(x:number,z:number)=>x*2048+z
  const cell=(m:number)=>Math.floor(m/16)
  function triangle(a:V,b:V,c:V){
    const det=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0])
    if(Math.abs(det)<.00001)return
    const face={a,b,c,inv:1/det}
    faces.push(face)
    const x1=cell(Math.max(a[0],b[0],c[0])),z1=cell(Math.max(a[2],b[2],c[2]))
    for(let x=cell(Math.min(a[0],b[0],c[0]));x<=x1;x++){
      for(let z=cell(Math.min(a[2],b[2],c[2]));z<=z1;z++){
        const index=key(x,z),bin=bins.get(index)
        if(bin)bin.push(face)
        else bins.set(index,[face])
      }
    }
  }
  function trace(path:Profile[]){
    let row=station(path,1,0,field,lift)
    for(let i=1;i<path.length;i++){
      const steps=Math.ceil(dist(path[i-1].lip,path[i].lip)/3.884)
      for(let j=1;j<=steps;j++){
        const next=station(path,i,j/steps,field,lift)
        for(let k=1;k<next.length;k++){
          triangle(row[k-1],row[k],next[k])
          triangle(row[k-1],next[k],next[k-1])
        }
        row=next
      }
    }
  }
  // The feet, grass, fences and the visible slope share one triangulation.
  function surface(u:number,n:number){
    const bin=bins.get(key(cell(u),cell(n)))
    if(!bin)return
    for(const {a,b,c,inv} of bin){
      const x=u-a[0],z=n-a[2]
      const t=(x*(c[2]-a[2])-z*(c[0]-a[0]))*inv
      if(t<-.00001||t>1.00001)continue
      const s=(z*(b[0]-a[0])-x*(b[2]-a[2]))*inv
      if(s>=-.00001&&t+s<=1.00001)return a[1]+(b[1]-a[1])*t+(c[1]-a[1])*s
    }
  }
  return {faces,trace,surface,triangle}
}
