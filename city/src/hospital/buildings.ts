import type {Group} from 'three'
import {through} from '../archway'
import type {Wing} from '../courts'
import {axis,face,pt,span} from '../frederiksstad/site'
import {along,dist,type Frame,type P} from '../geometry'
import {Chapel,brass,cream} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {archFace,bead,plankDoor,sides,wall} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {board} from '../nytorv/trade'
import {ionicColumn,pilaster} from '../order'
import {pediment} from '../palace/masonry'
import {pitched} from '../pitched'
import {rectangle} from '../placement'
import {sphere} from '../trinity/carving'
import {glass} from '../windows'
import {buildWing,type Exterior} from '../wing'
import {prop} from '../world'
import {birth,cadets,fences,library,surgery,tavern,wardsAlm} from './courts'
import {turn} from './site'

const buff=0xd0b184,peach=0xc38f72,grey=0xb9ac9c,ivory=0xe6d9bf,lead=0x5c5753
const brown=0x59432f,green=0x46534c,ochre=0xc69b61,rust=0x9e5438
const doors=[0x4c5a51,0x714537,0x375355,0x625037,0x62453a]
const colours=[0xc3b091,0xd1a665,0xcac0a6,0xc48e6e,0xb5ac97,0xcdab7d]
const tiles=[0xa54e33,0x844c37,0xaa5941,0x704739,0x985139]

export function finish(w:Chapel,parent:Group,name:string,x:number,n:number){
  const at=pt(x,n)
  w.body.finish(parent,name,at,391)
  w.trim.finish(parent,name+' · snedkerarbejde',at,126)
  w.fine.finish(parent,name+' · ornamenter',at,96)
}

// The working ranges share the city glass shader with the formal
// street fronts. A thin wooden cross and sill suffice on the rear walls.
function service(w:Chapel,q:Wing,id:number,levels:number){
  const {body,trim}=w
  const p=q.p,high=levels*3.108+.86+.113*(id%3),paint=doors[id%5]
  const skin=body.get(id%5===3?'straw':id%7===0?'red':'render')
  const colour=id%7===0?0xc38667:colours[id%6]
  for(let i=0;i<4;i++){
    const a=p[i],b=p[(i+1)%4],f=along(a,b),l=dist(a,b),at=f.pos
    const bays=Math.max(2,Math.round(l/3.103)),pitch=l/bays
    wall(body.stone,0x96806b,f,0,l,-.058,.422)
    wall(skin,colour,f,0,l,.422,high)
    body.wood.box(brown,f,l/2,high-.114,.061,l,.137,.157)
    for(let j=0;j<bays;j++){
      const x=pitch*(j+.5)
      const door=!(i%2)&&(j===id%bays||j===bays-2&&bays>6)
      if(door){
        const wide=id%4===0
        if(wide){
          for(const s of sides)plankDoor(trim,f,x+.627*s,1.187,.061,2.669,paint)
        }else plankDoor(trim,f,x,1.231,.152,2.477,paint)
        body.wood.box(brown,f,x,2.722,.115,wide?2.674:1.442,.157,.246)
      }
      for(let k=door?1:0;k<levels;k++){
        const l=x-.592,r=x+.592,y=1.054+k*3.108,h=y+1.674
        glass(body.panes,ivory,id*17+i*31+j*4+k,at(l,y,.018),at(l,h,.018),at(r,h,.018),at(r,y,.018),-1,true)
        for(const z of [-1,0,1])trim.wood.box(ivory,f,x+.574*z,y+.828,.053,.058,1.694,.074)
        for(const z of [y,h-.604,h])trim.wood.box(ivory,f,x,z,.054,1.209,.067,.078)
        body.stone.box(grey,f,x,y-.044,.079,1.374,.109,.203)
        if(id%5===2&&!i&&!k)for(const d of sides)trim.wood.box(paint,f,x+.915*d,y+.836,.087,.552,1.726,.066)
      }
    }
  }
  const stack=pitched(body,p,high,2.323+.279*(id%4),tiles[id%5],.32)
  for(const a of span(q)>21?[.226,.802]:[.34])stack(a,colour,.722)
}

type Dress={
  levels?:number
  lead?:boolean
  paint?:number
  plain?:boolean
  doors?:number[]
  ends?:boolean
  pediment?:number
  rows?:P[]
  roof?:number
}
function town(w:Chapel,b:Wing,id:number,c:number,bays:number,opt:Dress={}){
  const l=span(b),f=face(b),levels=opt.levels??3
  const rows=opt.rows??([[1.664,3.911],[5.438,8.235],[9.633,11.538],[12.815,14.686]] as P[]).slice(0,levels)
  const h=rows[rows.length-1][1]+1.104
  const wood=opt.paint??doors[id%5]
  const front:Exterior={family:'render',colour:c,cap:ivory,sash:0xe9dfca,bays,rows,
    door:opt.doors??(b.gate?[]:[0]),wood,surrounds:!opt.plain,cellar:true}
  const back:Exterior={...front,family:'straw',sash:0xd9cdae,surrounds:false,door:[0,bays-1],shutter:[1,bays-2]}
  const end=opt.ends?{...back,bays:4,door:[],shutter:[0]}:undefined
  const dormers=l<6?[]:l>17?[.193*l,.807*l]:opt.pediment?[]:[l/2]
  buildWing(w,b,{front,back,end,otherEnd:end,entry:b.gate?{spring:3.165,rise:.899,colour:wood}:undefined,
    roof:{high:h,rise:opt.roof??4.314,hip:.366,tile:opt.lead?lead:tiles[id%5],dormers,stacks:l>17?[.154,.818]:[.211]}},id*43)
  w.body.stone.box(cream,f,l*.5,4.657,.027,l,.174,.196)
  if(opt.pediment)pediment(w,f,l*.5,h,opt.pediment,opt.pediment*.212,2.314,cream)
  return {f,l,h}
}

function plaque(w:Chapel,b:Wing,name:string){
  const x=b.gate?.[0]??span(b)*.5
  const width=Math.min(x*2-.151,.342*name.length+.887)
  board(w,face(b),x,4.837,width,name,green,.612)
}

function quoins(w:Chapel,f:Frame,length:number,h:number,tone:number){
  for(const a of sides){
    for(let i=0;i<h/.578;i++){
      const l=i%2?.538:.71
      w.body.stone.box(tone,f,length*.5+(length-l)*.5*a,.29+i*.578,.045,l,.539,.143)
    }
  }
}

function maternity(parent:Group){
  const w=new Chapel()
  for(let i=0;i<3;i++){
    const q=birth[i]
    const {f,l,h}=town(w,q,i+74,[buff,0xd7cbb0,peach][i],i===2?5:7,
      {lead:i!==0,plain:i!==2,paint:i===2?0x3e403b:green})
    if(i===2){
      const put=dress(f)
      for(let j=-1;j<=1;j++){
        const x=l*(.5+j/5)
        const y=8.615
        if(j===0)pediment(w,f,x,y,2.276,.667,.25,cream)
        else {
          const hood=archFace(f,x,y-.072,1.117,.581)
          for(const a of [0,.148])bead(w.trim.stone,cream,hood,a,.082,.107)
          put('shellKey',x,y+.373,.119,0,.645)
        }
        put('festoon',x,5.067,.129,0,[.493,.732,.826])
      }
      for(const s of sides)pilaster(w.body,w.trim,f,l*(.5+.309*s),4.758,h-.273,cream)
    }
    quoins(w,f,l,i===2?h:4.156,0xc8b79c)
  }
  plaque(w,birth[2],'FØDSELS STIFTELSE')
  for(let i=3;i<5;i++)town(w,birth[i],74+i,ochre,9,{levels:2,plain:true,roof:3.523})
  birth.slice(5).forEach((q,i)=>service(w,q,49+i,[2,3,2,2,1,1,1,2,1][i]))
  finish(w,parent,'Fødselsstiftelsen',162,63)
}

function surgeryHouse(parent:Group){
  const w=new Chapel()
  const {f,l,h}=town(w,surgery[0],109,0xc5ac91,7,
    {lead:true,ends:true,doors:[3],plain:true,rows:[[1.569,4.086],[6.04,9.61],[10.674,11.86]]})
  const {body,trim}=w
  const middle=l*.5
  for(const s of sides){
    const u=middle+s*3*l/7
    quoins(w,turn(f,u-l/14+.012,0,1,0),l/7,h,0xd2c3ad)
    body.stone.box(cream,f,u,9.893,.167,2.793,.129,.463)
    for(const t of sides)trim.stone.box(cream,f,u+.856*t,7.814,.071,.168,3.848,.259)
    ionicColumn(body,trim,f,middle+s*1.374,.973,.461,4.131,cream,.738)
    for(let i=0;i<5;i++){
      const n=1.269-i*.233
      body.stone.box(0x9d8b7b,f,middle+s*1.997,.236,n,.518,.459,.262)
    }
  }
  for(let j=0;j<4;j++)body.stone.box(0xb9a894,f,middle,.071*(j+1),.862-j*.121,3.683,(j+1)*.142,1.819-j*.246)
  body.stone.box(cream,f,middle,4.748,.758,4.203,.387,1.784)
  pediment(w,turn(f,middle,1.573,1,0),0,4.973,4.314,.826,1.75,cream)
  prop(rectangle(f,middle,.864,4.339,1.711))
  body.stone.box(0xb99f80,f,middle,h+.214,.092,l+.318,.639,.396)
  lettering(trim.iron,brass,f,middle,h+.017,.301,'ACADEMIA CHIRVRGORVM REGIA',.387,20.441)
  for(const b of surgery.slice(1,3)){
    const g=face(b),spanWidth=span(b)
    through(body,trim,b,3.069,1.457,true,green)
    for(const s of sides){
      const x=(spanWidth*.5+1.806)*.5*s+spanWidth*.5
      for(let i=0;i<9;i++){
        body.stone.box(0xbda381,g,x,.257+i*.516,-2.106,spanWidth*.5-1.805,.499,4.212)
      }
    }
    body.stone.box(0xbda381,g,spanWidth/2,4.981,-2.106,spanWidth,.906,4.212)
    body.stone.box(cream,g,spanWidth/2,5.462,-2.106,spanWidth+.147,.176,4.599)
    for(const x of [1.01,spanWidth-1.01])sphere(trim.stone,cream,g,x,5.749,.011,.261)
  }
  town(w,surgery[3],29,0xc4bda9,7,{plain:true})
  town(w,surgery[4],92,0xcaa174,7,{levels:2,ends:true,paint:brown,plain:true})
  const old=turn(axis,187.698,139.846,-1,0)
  const portico=turn(old,0,1.171,1,0)
  for(const s of sides){
    body.wood.box(green,old,.597*s,1.543,.113,1.176,2.88,.147)
    for(const high of [.621,1.569,2.526])raised(trim.wood,0x596760,old,.597*s,high,.188,.912,.744,.061,.041)
    body.stone.box(cream,old,1.278*s,1.63,.151,.239,3.271,.511)
    body.wood.box(0x65583e,portico,1.498*s,1.636,0,.181,3.255,.193)
  }
  body.stone.box(grey,old,0,.092,.464,2.711,.189,.947)
  body.wood.box(green,old,0,3.279,.631,3.213,.209,1.632)
  pediment(w,portico,0,3.391,3.781,.833,1.373,cream)
  board(w,portico,0,3.189,3.122,'CAPEL',brown,.434)
  prop(rectangle(old,0,.621,3.181,1.294))
  for(const [i,q] of surgery.slice(5).entries())service(w,q,62+i,i===0?3:2)
  finish(w,parent,'Academia Chirurgorum Regia',161,159)
}

function hospice(parent:Group){
  const w=new Chapel()
  const warm=0xd6c197,edge=0xd3c6b1
  const rows:P[]=[[1.612,3.754],[5.368,7.401],[8.298,10.177],[11.524,12.974]]
  for(let i=0;i<5;i++){
    const q=wardsAlm[i],side=i%2===1,mid=i===2
    const {f,l,h}=town(w,q,184+i,warm,side?11:mid?5:3,{
      plain:true,lead:true,doors:[],rows:side?rows:rows.slice(0,3),pediment:side?0:mid?14.707:10.587,roof:side?3.25:5.931})
    if(side){
      const c=l*.5
      for(const s of sides){
        w.body.stone.box(edge,f,c+s*2.186,2.28,.071,.553,4.56,.251)
        w.body.stone.box(edge,f,c+s*2.193,4.854,.277,.409,1.072,.484)
        sphere(w.trim.stone,cream,f,c+s*2.193,5.497,.261,.271)
      }
      w.body.stone.box(edge,f,c,4.549,.242,5.414,.333,.703)
      dress(f)('shellKey',c,4.011,.287,0,.834)
      w.body.stone.box(edge,f,c,10.873,.053,l,.215,.242)
    }else{
      const bays=mid?5:3
      for(let j=0;j<=bays;j++)pilaster(w.body,w.trim,f,.331+(l-.662)*j/bays,4.741,h-.22,edge)
      if(mid){
        board(w,turn(f,0,.148,1,0),l/2,4.946,8.702,'ALMINDELIG HOSPITAL',brown,.581)
        dress(f)('giltCrown',l/2,h+.452,.156,0,1.181)
        for(const t of sides)dress(f)('festoon',l/2+t*2.077,h+.671,.147,0,[1.029,1.2,1])
      }
    }
  }
  wardsAlm.slice(5).forEach((q,i)=>service(w,q,12+i,[2,1,2,2,1,1,2][i]))
  finish(w,parent,'Almindelig Hospital',181,-32)
}

function classen(parent:Group){
  const w=new Chapel()
  const {body,trim}=w
  const {f,l,h}=town(w,library[0],183,0xd5c4a4,7,
    {rows:[[1.122,3.418],[5.031,8.279],[10.853,12.328]],doors:[1,5],plain:true,lead:true})
  const center=l*.5
  body.stone.box(cream,f,center,4.267,.64,l+.213,.416,1.812)
  body.stone.box(cream,f,center,h,.678,l+.41,.581,1.975)
  body.stone.box(grey,f,center,h+.521,.321,l*.467,.735,.441)
  for(let i=0;i<8;i++){
    const x=.476+(l-.952)*i/7
    ionicColumn(body,trim,f,x,1.022,4.381,h-4.624,0xddceb2,.92)
    if(i===7)continue
    const u=(i+.5)*l/7
    const top=archFace(f,u,8.251,.705,.711)
    bead(trim.stone,cream,top,.069,.055,.092)
    for(let j=0;j<12;j++){
      const a=j*Math.PI/12
      body.panes.tri(0x7d7f72,f.pos(u,8.237,.012),top(a,0,.012),top(a+Math.PI/12,0,.012))
    }
    for(const v of [-1,1])rod(trim.iron,0x343433,f.pos(x+.301,4.51+.901*(v<0?1:0),1.166),
      f.pos(x+2.331,4.51+.901*(v>0?1:0),1.166),.022)
    trim.iron.box(0x403c37,f,u,5.412,1.168,2.641,.078,.073)
  }
  board(w,f,center,3.86,7.694,'DET CLASSENSKE BIBLIOTHEK',green,.488)
  town(w,library[1],19,peach,5,{plain:true})
  town(w,library[2],38,grey,9,{paint:green,lead:true})
  town(w,library[6],55,ochre,13,{levels:2,plain:true})
  for(const [i,q] of library.entries())if(i>=3&&i!==6)service(w,q,35+i,[2,3,1][i%3])
  finish(w,parent,'Det Classenske Bibliothek',263,-42)
}

function navy(parent:Group){
  const w=new Chapel()
  const {f,l,h}=town(w,cadets[0],93,0xdac6a0,7,{lead:true,doors:[],ends:true,pediment:10.112,roof:5.637})
  for(const s of sides){
    for(const i of [1,3])pilaster(w.body,w.trim,f,l*(.5+s*i/14),4.818,h-.179,cream)
    dress(f)('festoon',l*.5+1.28*s,h+.331,.126,0,.835)
  }
  dress(f)('giltCrown',l*.5,h+.335,.188,0,.712)
  board(w,turn(f,0,.148,1,0),l*.5,4.892,8.57,'SØE CADET ACADEMIE',0x2d3e48,.676)
  town(w,cadets[3],151,ochre,7,{levels:2,plain:true,paint:green})
  town(w,cadets[4],142,0xc1ad8e,13,{plain:true,lead:true})
  for(const i of [1,2,5,6,7])service(w,cadets[i],184+i,i===7?1:2)
  finish(w,parent,'Søcadet Academie',335,105)
}

function inn(parent:Group){
  const w=new Chapel()
  const {f,l,h}=town(w,tavern[0],103,0xdac19e,7,{lead:true,pediment:9.751})
  for(let i=0;i<=7;i++)pilaster(w.body,w.trim,f,.359+i*(l-.718)/7,4.728,h-.368,ivory)
  for(const s of sides)dress(f)('festoon',l*.5+1.502*s,h+.388,.137,0,.706)
  dress(f)('mercury',l*.5,h+.179,.111,0,.614)
  board(w,turn(f,0,.148,1,0),l*.5,4.811,6.53,'TOLDBOD BØRSEN',brown,.587)
  town(w,tavern[1],154,0xd9c6a9,13,{plain:true,lead:true})
  town(w,tavern[2],157,0xd9c6a9,1,{plain:true,doors:[],lead:true})
  town(w,tavern[3],141,ochre,7,{plain:true})
  town(w,tavern[4],147,0xd0b6a2,7,{plain:true})
  for(const [i,q] of tavern.slice(5).entries())service(w,q,337+i,[2,1,2,3,1,1,2,2,1,1][i])
  finish(w,parent,'Toldbodbørsen',412,55)
}

function walls(parent:Group){
  const w=new Chapel()
  for(const [i,[a,b]] of fences.entries()){
    const f=along(a,b),l=dist(a,b)
    const formal=i===12||i===13
    const h=formal?3.217:i<9?2.139:2.471
    w.body.get('render').box(formal?0xd4c19e:0xbba581,f,l*.5,h*.5,0,l,h,.278)
    w.body.stone.box(grey,f,l*.5,h,0,l+.047,.148,.397)
    for(const u of [0,l]){
      w.body.stone.box(grey,f,u,h*.5,0,.418,h+.177,.433)
      w.trim.stone.box(cream,f,u,h+.062,0,.581,.171,.577)
      if(formal)sphere(w.body.stone,cream,f,u,h+.355,0,.254)
    }
  }
  finish(w,parent,'Hospitalernes mure',262,59)
}

export function buildings(parent:Group){
  maternity(parent)
  surgeryHouse(parent)
  hospice(parent)
  classen(parent)
  navy(parent)
  inn(parent)
  walls(parent)
}
