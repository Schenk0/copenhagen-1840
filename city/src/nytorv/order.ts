import {type Frame,type P} from '../geometry'
import {type Chapel,cream} from '../latin/craft'
import {shifted,sides} from '../mason'
import {dress} from '../models'
import {course,raised} from '../moulding'
import {turnings} from '../trinity/carving'
import {cornice} from './site'

// The brown cement of the present court belongs to the 1846–53 repairs.
// Hansen’s stucco and the limewash over Bremen stone are kept separate.
export const sky=0xc6c7bc,clay=0xcac5b5,ash=0xbcb19c,edge=0xe5dfcf,wash=0xeee8d7
export const stained=0xa29785,pink=0xbfaa90,slab=0x9a8d7c,basalt=0x73695d
export const seam=0x716352,lead=0x545851,teak=0x483224,ink=0x333832,green=0x414841
export const roof=0x87523e

export function ionic(w:Chapel,f:Frame,x:number,low:number,high:number,s:number,large=false){
  const {body,trim}=w
  const p=f.point(x,0),b=body.stone
  const h=low+s*.503,neck=high-s*.572
  const size=1.02*s
  b.box(ash,f,x,low+.086*s,0,size,.172*s,size)
  b.post(ash,p,low+.161*s,h,.422*s,.397*s,24)
  const base:P[]=[
    [.158,.462],[.184,.477],[.209,.492],[.246,.495],[.279,.471],[.288,.413],[.302,.406],[.319,.399],
    [.337,.407],[.347,.435],[.362,.436],[.365,.394],[.392,.392],[.417,.415],[.422,.441],[.449,.453],
    [.475,.446],[.49,.418],[.506,.414],[.521,.39],
  ]
  turnings(trim.stone,edge,f,x,0,base.map(([a,r])=>[low+a*s,r*s]),large?36:20)
  // Smooth giant shafts in the square. The fillets and flutes are on
  // the pilasters behind them. The slight entasis survives at distance.
  const floor=(y:number)=>h+(neck-h)*y
  const rings:P[]=[[h,.393*s],[floor(.26),.391*s],[floor(.477),.383*s],[floor(.774),.363*s],[neck,.341*s]]
  turnings(body.get('whitewash'),large?0xe4ddca:edge,f,x,0,rings,large?40:20)
  b.post(edge,p,neck-.013,neck+.468*s,.338*s,.396*s,20)
  b.box(edge,f,x,high-.072*s,0,1.015*s,.144*s,.981*s)
  dress(f)('ionic',x,neck,0,0,s)
}

export function anta(w:Chapel,f:Frame,u:number,low:number,high:number,width:number){
  const {body,trim}=w
  const h=low+.734,neck=high-.657
  const d=width*.5
  body.stone.box(ash,f,u,low+.311,.086,width+.312,.617,.476)
  course(trim.stone,edge,f,u-d-.17,u+d+.17,low,[
    [.159,-.13],[.169,.341],[.226,.414],[.297,.433],[.36,.391],[.426,.318],[.456,.293],
    [.498,.333],[.541,.343],[.579,.305],[.609,.302],[.637,.317],[.688,.311],[.747,.291],
  ])
  body.stone.box(edge,f,u,(h+neck)*.5,.052,width,neck-h+.137,.273)
  for(const s of sides)trim.stone.box(edge,f,u+s*(d-.046),(h+neck)*.5,.217,.092,neck-h+.094,.093)
  const interval=(width-.167)/7
  for(let i=0;i<7;i++){
    const x=u+(i-3)*interval
    const a=interval*.429
    for(let j=0;j<5;j++){
      const point=(k:number,t:number)=>f.pos(x+a*(2*k/5-1),t,.267-.061*Math.sin(k*Math.PI/5))
      trim.stone.quad(wash,point(j,h),point(j,neck),point(j+1,neck),point(j+1,h))
    }
    trim.stone.box(edge,f,x+.5*interval,(h+neck)*.5,.229,.031,neck-h,.069)
  }
  body.stone.box(edge,f,u,neck+.329,.152,width+.239,.659,.374)
  course(trim.stone,edge,f,u-d-.174,u+d+.174,neck,[
    [-.029,.073],[-.029,.259],[.046,.347],[.091,.352],[.127,.277],[.177,.398],
    [.297,.413],[.337,.457],[.439,.526],[.491,.493],[.559,.52],[.661,.52],[.663,-.03],
  ])
}

// The continuous upper edge and shadow-line of the principal wings.
// Returns into the flanking alleys and round the corners on Kattesundet.
export function crown(w:Chapel,f:Frame,left:number,right:number,h=cornice,blocks=true){
  const {body,trim}=w
  const x=(left+right)*.5,d=right-left
  body.stone.box(edge,f,x,h-.213,.132,d,.449,.361)
  course(body.stone,edge,f,left-.041,right+.041,h,[
    [-.849,-.03],[-.847,.067],[-.803,.082],[-.771,.141],[-.706,.156],[-.648,.266],
    [-.54,.291],[-.524,.347],[-.446,.364],[-.394,.67],[-.322,.708],[-.264,.723],
    [-.234,.756],[-.187,.817],[-.107,.823],[-.067,.888],[.094,.888],[.153,-.184],
  ])
  body.iron.box(lead,f,x,h+.129,.506,d+.112,.071,.811)
  for(const y of [-1.724,-1.941])course(trim.stone,edge,f,left,right,h+y,[
    [-.054,-.031],[-.053,.091],[.034,.112],[.042,.149],[.083,.147],[.113,-.04],
  ])
  if(blocks){
    const count=Math.max(1,Math.round(d/.657))
    for(let i=0;i<count;i++){
      const u=left+d*(i+.5)/count
      trim.stone.box(edge,f,u,h-.548,.418,.234,.273,.569)
      trim.stone.box(wash,f,u,h-.414,.439,.323,.067,.616)
      trim.stone.box(cream,f,u,h-.659,.388,.251,.071,.447)
    }
  }
}

export function plinth(w:Chapel,f:Frame,a:number,b:number,h=.491){
  const x=(a+b)*.5,l=b-a
  w.body.stone.box(slab,f,x,h*.5-.031,.021,l,h+.12,.227)
  const count=Math.ceil(l/1.82)
  for(let i=0;i<count;i++){
    raised(w.trim.stone,[0xa29482,0x918675,0x9d8c77][i%3],f,a+l*(i+.5)/count,h*.51,.066,l/count-.014,h-.038,.113,.024)
  }
  course(w.trim.stone,ash,f,a,b,h,[[0,-.071],[0,.195],[.076,.224],[.147,.206],[.201,-.047]])
}

export function steps(w:Chapel,f:Frame,h:number,half:number,start:number,count:number,run:number,low=0){
  const g=shifted(f,0,start)
  for(let i=0;i<count;i++){
    const y=low+h*(1-i/count),depth=run/count,n=(i+.5)*depth
    const shade=[0xaa9985,0xa3917c,0xa79177][i%3]
    w.body.stone.box(shade,g,0,y-.167,n,half*2,.334,depth+.003)
    course(w.trim.stone,ash,g,-half,half,y,[
      [-.076,n],[-.076,n+depth*.5+.013],[-.047,n+depth*.5+.044],
      [-.009,n+depth*.5+.044],[.002,n+depth*.5+.03],[.002,n],
    ])
    const cuts=Math.ceil(half*2/1.876)
    for(let j=0;j<cuts;j++){
      const x=-half+half*2*(j+(i%2?.761:.312))/cuts
      w.trim.stone.box(seam,g,x,y-.031,n,.009,.071,depth+.023)
    }
  }
}
