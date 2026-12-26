import {resident} from '../crowd'
import {type Frame,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {lines} from '../holmen/yard/hull'
import type {House} from '../holmen/yard/plan'
import {rig} from '../holmen/yard/rig'
import {windlass} from '../holmen/yard/winch'
import {sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {beam,Docks} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {at,frigate,launches,masts,passages,ribs,stocks} from './site'

const tar=0x392f25,oak=0x6a4830,iron=0x4a4034,wood=0x936a42
const pitch=0x302a23,plank=0x906a42,buff=0xd5b881,red=0x823c2f

// A small clinker-built rowing boat resting keel-down on blocks.
// The sides follow six offsets, rising towards each end.
function boat({body,trim}:YardWork,f:Frame,length:number,width:number,id:number){
  const half=width*.5
  const p=f.pos
  const colour=[0x302b26,0x874838,0x3e5149,0x393e3d][id%4]
  const at=(u:number,t:number,d:number)=>{
    const x=length*u+(u-.5)*t
    const radius=half*(.207+.793*Math.sin(Math.PI*u)**.553)
    const rise=(u-.5)**2*1.697
    return p(x,.49+rise+t*1.881,d*radius*Math.sqrt(t))
  }
  for(const s of sides){
    for(let i=0;i<16;i++){
      const a=i/16,b=(i+1)/16
      const pt=(u:number,t:number)=>at(u,t,s)
      for(let j=0;j<5;j++){
        const l=j/5,r=(j+1)/5
        const c=j<2?oak:j===2?colour:j===3?buff:colour
        body.wood.quad(c,pt(a,l),pt(a,r),pt(b,r),pt(b,l),.712,.289)
        rod(trim.wood,j===3?buff:pitch,pt(a,r),pt(b,r),j===4?.068:.023,4)
      }
      if(i%2!==0)continue
      const u=a+.042
      if(s>0)beam(trim.wood,plank,at(u,.828,1),at(u,.828,-1),.262,.093)
      beam(trim.wood,oak,pt(u,.099),pt(u,.936),.099,.091)
      if(i%4===0)beam(body.wood,tar,p(length*u,.192,s*(half+.372)),pt(u,.576),.193,.177)
    }
  }
  for(const t of [0,1]){
    body.wood.tri(colour,at(t,1,1),at(t,1,-1),at(t,0,1))
    rod(body.wood,plank,at(t,.035,0),at(t,1.079,0),.141,6)
  }
  body.wood.box(tar,f,length*.5,.442,0,length,.236,.297)
  for(const x of [.23,.52,.73])body.wood.box(plank,f,x*length,.302,0,.47,.235,width)
}

function slipHouse(w:YardWork,h:House,count:number,open:number,index:number,mast=false){
  const {body,trim}=w
  const {f,depth}=h
  const p=f.pos
  const gap=h.w/count
  const high=mast?5.481:3.98,rise=gap*.371
  const bays=Math.ceil(depth/5.871)
  const colour=[0x6b513d,0x67432e,0x594333,0x795b42][index%4]
  for(let i=0;i<=count;i++){
    const x=i*gap
    body.wood.box(tar,f,x,high,-depth*.5,.239,.226,depth+.722)
    for(let j=0;j<=bays;j++){
      const n=-depth*j/bays
      body.wood.box(oak,f,x,high*.5,n,.239,high,.236)
      body.stone.box(0x736657,f,x,.231,n,.379,.512,.377)
      if(j===bays)continue
      for(const s of sides){
        const d=n-(s<0?0:depth/bays)
        beam(trim.wood,wood,p(x,high-1.144,d),p(x,high-.108,d+s*1.437),.142,.157,0)
      }
    }
    if(i===0||i===count){
      const side=at(f,x,0,Math.PI/2)
      wall(body.wood,colour,side,0,depth,-.089,high)
      const n=i?.067:-.067
      for(let k=0;k<depth;k+=.413)trim.wood.box(oak,side,k,high*.5,n,.037,high,.076)
    }
    if(!i)continue
    const mid=x-gap*.5
    for(const s of sides){
      const u=mid+s*(gap*.5+.074)
      body.roof.quad(mast?0xaa5634:0x9d482e,p(u,high,.427),p(mid,high+rise,.427),
        p(mid,high+rise,-depth-.394),p(u,high,-depth-.394),depth*.478,Math.hypot(gap*.5,rise)*.5)
      for(const n of [.347,-depth-.342])beam(body.wood,colour,p(u,high,n),p(mid,high+rise,n),.192,.231)
    }
    for(const n of [0,-depth]){
      body.wood.tri(colour,p(x-gap,high,n),p(mid,high+rise,n),p(x,high,n))
      body.wood.box(oak,f,mid,high-.113,n,gap,.326,.219)
      for(let j=-2;j<3;j++)trim.wood.box(tar,f,mid,high+rise*.44+j*.106,n+(n?-.031:.031),1.316,.064,.043)
    }
    const clear=i-1===open
    for(let j=1;j<bays;j++){
      const n=-depth*j/bays
      body.wood.box(wood,f,mid,high-.155,n,gap,.242,.185)
      if(!clear&&j%2)continue
      for(const s of sides){
        beam(trim.wood,oak,p(mid,high+rise-.163,n),p(mid+s*gap*.47,high-.054,n),.158,.183,0)
        beam(trim.wood,wood,p(mid+s*gap*.5,high-1.277,n),p(mid+s*(gap*.5-1.217),high-.205,n),.146,.149,0)
      }
    }
    const id=i+4*index
    for(const s of sides){
      const u=mid+s*gap*.273
      body.wood.box(oak,f,u,.091,-depth*.5,.261,.191,depth+.306)
      if(s>0)for(let j=0;j<depth;j+=2.761)trim.wood.box(tar,f,mid,.052,-j,gap*.782,.097,.241)
    }
    if(clear)continue
    const q=at(f,mid,-2.564,Math.PI*.5)
    const len=depth-4.762
    if(mast){
      for(let j=-2;j<3;j++){
        const y=.7+(j%2?.1:.46)
        rod(body.wood,j%2?plank:wood,q.pos(-.864+j*.573,y,j*1.082),q.pos(len+.743,y,j*1.082),.427,9)
      }
      for(const a of [.13,.432,.746,.898])body.wood.box(iron,q,a*len,.348,0,.53,.352,gap*.721)
    }else if(id%3===0||index===2||index===3){
      boat(w,q,Math.min(23.427,len),gap*.592,id)
    }else{
      const flip=id%2===0
      const n=flip?0:-depth
      wall(body.wood,colour,f,x-gap,x,.143,high-.227,n)
      wall(body.wood,colour,f,x-gap,x,.143,high-.227,flip?-depth:0)
      for(const s of sides){
        body.wood.box(tar,f,mid+.06*s,high*.5,.041,.096,high-.096,.142)
        beam(trim.wood,oak,p(mid+.12*s,.224,.056),p(mid+(gap*.5-.231)*s,high-.335,.056),.166,.149)
        for(const y of [.683,high-.652])trim.iron.box(iron,f,mid+s*(gap*.5-.681),y,.123,1.157,.092,.057)
      }
    }
  }
}

export function mastHouses(w:YardWork,i:number){
  slipHouse(w,masts[i],i?5:8,i?1:3,i,true)
}
export function armada(w:YardWork,i:number){
  slipHouse(w,launches[i],passages[i],1,i)
  const {f}=launches[i],gap=launches[i].w/passages[i]
  const put=dress(f)
  put('hawser',gap*.5,.011,.983,i*.653)
  put('cask',.739,.004,1.125)
  if(i===2||i===4||i===7){
    const u=gap*2.7
    onDuty(f.point(u-.592,2.053),f.point(u,.851),3,'stoop')
    put('case',u,.009,1.067)
    put('axe',u,.362,1.05,.218,.818)
    onDuty(f.point(u+1.013,1.183),f.point(u-.592,2.053),4,'watch')
  }
}

// The great slips show the sequence from an assembled keel, through
// the open rib cage, to upper works under canvas and lifting sheers.
export function shipbuilding(w:YardWork){
  const {body,trim}=w
  const way=new Docks()
  for(const [j,g] of [frigate,ribs,stocks.f].entries()){
    const f=j===2?g:at(g,3,0)
    const q=j===2?stocks:{...stocks,f,length:32.441,rise:6.715,half:4.963,edge:7.26,water:j?79:85,shore:39.236,
      bed:(u:number)=>1.447-.027*u}
    const {edge,bed,shore,water,bow,length}=q
    const p=f.pos
    groundContact(f.point(shore*.5,0),Math.atan2(f.dz,f.dx),shore,1.868*edge,.792)
    for(const s of sides){
      for(const n of [s*2.331,s*(edge-.391)])beam(way.pine,tar,p(0,bed(0),n),p(shore,bed(shore),n),.297,.257)
      beam(way.pine,tar,p(shore,bed(shore),2*s),p(water+.32,.106,2*s),.352,.328)
      beam(way.pine,oak,p(water,.155,2*s),p(water+6,-1.571,2*s),.334,.317)
    }
    for(let u=0;u<shore;u+=1.273){
      body.wood.box(oak,f,u,bed(u),0,.46,.281,edge*2)
      for(const n of [-edge+.36,edge-.36,0])body.wood.box(tar,f,u,bed(u)*.5,n,.341,bed(u),.428)
    }
    for(let u=shore;u<water;u+=1.896)body.wood.box(tar,f,u,.072,0,.416,.147,5.048)
    const point=lines(q)
    beam(way.pine,plank,p(bow,bed(bow)+.412,0),p(bow+length,bed(bow+length)+.412,0),.527,.641)
    beam(way.pine,wood,point(0,0,1),point(0,1,1),.438,.586)
    beam(way.pine,oak,point(1,0,1),point(1,1,1),.469,.534)
    const m=j?27:16
    for(let i=1;i<=m;i++){
      const t=i/m
      for(const d of sides){
        if(!j&&i%3!==0)continue
        for(let l=0;l<9;l++){
          beam(way.pine,i%2?plank:wood,point(t,l/9,d),point(t,(l+1)/9,d),.267,.236,0)
        }
        if(i%3===0){
          const u=bow+t*length
          beam(way.pine,oak,p(u,bed(u),d*(edge-.244)),point(t,.726,d),.211,.244)
        }
        if(j!==2)continue
        for(let k=0;k<(d===1?10:7);k++){
          const a=t-1/m,b=t,c=k*.096,e=c+.094
          const v=(x:number,y:number):V=>point(x,y,d,.128)
          body.wood.quad(k<4?wood:k===7?buff:pitch,v(a,c),v(b,c),v(b,e),v(a,e))
        }
      }
    }
    const u=17.459,n=edge+1.246
    const put=dress(f),set=stand(f)
    set('lumber',u,n,.031)
    put('deals',u,1.062,n,.042,.874)
    set('roundwood',u+4.627,n,.137)
    set('cask',u+7.967,n)
    onDuty(f.point(u-3.42,n),f.point(u-4.42,n),3,'talk')
    onDuty(f.point(u-4.42,n-.278),f.point(u-3.42,n),j?4:8,'watch')
    if(!j)windlass(w,at(f,1,0,Math.PI/2),0,bed(1))
    if(j!==2)continue
    rig(w,q,way.pine)
    for(const d of sides){
      const n=d*(edge-.736)
      const h=5.543
      for(let i=0;i<=11;i++){
        const x=6.112+i*3.296
        body.wood.box(oak,f,x,3.737,n,.227,6.124,.225)
        if(!i)continue
        beam(way.pine,oak,p(x-3.296,h-.141,n),p(x,h-1.894,n),.131,.168)
        body.wood.box(plank,f,x-1.648,h,n,3.281,.199,1.536)
        rod(trim.wood,wood,p(x-3.296,h+1.014,n),p(x,h+1.014,n),.026,5)
      }
      resident(f.point(23.92,n-.153*d),Math.atan2(-f.dz*d,f.dx*d),3,d>0?'stoop':'watch',h+.105)
    }
  }
  way.finish(w.body.group)
}
