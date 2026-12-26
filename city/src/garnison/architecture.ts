import type {Group} from 'three'
import {along,dist,type Frame,type P} from '../geometry'
import type {Wing} from '../courts'
import {face,span} from '../frederiksstad/site'
import {Chapel,brass,cream,gable,gilt,ivory} from '../latin/craft'
import {sides,plankDoor,wall} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {board} from '../nytorv/trade'
import {pitched} from '../pitched'
import {vase} from '../spirit/ornament'
import {sphere,turnings} from '../trinity/carving'
import {glass} from '../windows'
import {buildWing,type Exterior} from '../wing'
import {brun,inn,palace,school,thott} from './courts'
import {pt,turn} from './site'

const buff=0xccae84,pink=0xc59479,ash=0xb5a491,linen=0xe7d5b9,slate=0x5c5350
const doors=[0x4a5345,0x623326,0x3e5557,0x514138,0x775134]
const tiles=[0xa54e33,0x8c4c37,0xaa5941,0x814537,0x985139]
const colours=[0xc0ad8e,0xd1a665,0xcac0a6,0xc48e6e,0xb5ac97,0xcdab7d]

// Use the regular cut window reveals on street elevations. Side ranges
// have simpler glazing and joinery, in particular on their upper floors.
function outbuilding(w:Chapel,b:Wing,id:number,levels:number){
  const {body,trim}=w
  const p=b.p,tile=tiles[id%5],door=doors[(id*3)%5]
  const height=levels*3.037+.718+.123*(id%3),colour=colours[id%6]
  const brick=id%4===0
  const skin=body.get(brick?'straw':'render')
  for(let i=0;i<4;i++){
    const a=p[i],d=p[(i+1)%4],len=dist(a,d),f=along(a,d),point=f.pos
    const bays=Math.max(2,Math.floor(len/3.062))
    const space=len/bays
    wall(skin,brick?0xe0c091:colour,f,0,len,.451,height)
    wall(body.stone,0x897462,f,0,len,-.05,.451)
    body.wood.box(0x756047,f,len/2,height-.155,.074,len,.158,.17)
    const doorBay=(id+i)%bays
    for(let j=0;j<bays;j++){
      const x=space*(j+.5)
      for(let k=0;k<levels;k++){
        if(k===0&&!(i%2)&&(j===doorBay||j===doorBay+5)){
          const wide=(id%3===1&&j===doorBay)
          if(wide){
            for(const s of sides)plankDoor(trim,f,x+s*.613,1.153,.117,2.638,door)
            body.wood.box(0x4e3924,f,x,2.83,.106,2.721,.187,.242)
            for(const s of sides)for(const y of [.533,2.246]){
              trim.iron.box(0x36322e,f,x+s*.938,y,.169,.487,.062,.047)
            }
          }else plankDoor(trim,f,x,1.194,.164,2.473,door)
          continue
        }
        const u=.585,y=k*3.037+1.045,top=y+1.649
        glass(body.panes,linen,id*19+i*37+j*3+k,point(x-u,y,.036),point(x-u,top,.036),
          point(x+u,top,.036),point(x+u,y,.036),-1,true)
        const sash=id%5===3?0x676650:linen
        for(const v of [-1,0,1])trim.wood.box(sash,f,x+u*v,(top+y)/2,.069,.056,top-y,.08)
        for(const h of [y,top-.611,top])trim.wood.box(sash,f,x,h,.074,2*u,.055,.092)
        body.stone.box(ash,f,x,y-.041,.071,u*2+.184,.124,.236)
        if(k===0&&i===0&&id%4===1){
          for(const s of sides){
            const u=x+s*.908
            trim.wood.box(door,f,u,y+.828,.1,.521,1.631,.065)
            for(const h of [y+.292,y+1.371])trim.wood.box(door,f,u,h,.147,.469,.074,.042)
          }
        }
      }
    }
  }
  const stacks=pitched(body,p,height,2.479+.214*(id%5),tile,.27)
  for(const a of span(b)>26?[.186,.818]:[.219+id%3*.261])stacks(a,brick?buff:colour,.742)
}

function town(w:Chapel,b:Wing,id:number,colour:number,bays:number,levels=3,name='',paint=0x414c3f){
  const wood=doors[id%5],width=span(b),second=b.gate?5.362:4.554,high=second+(levels-2)*3.204+2.883
  const rows: P[]=[[1.278,3.588],...Array.from({length:levels-1},(_,i):P=>[second+i*3.204,second+2.079+i*3.204])]
  const front:Exterior={family:'render',colour,cap:linen,sash:0xe9ddc9,bays,rows,
    door:b.gate?[]:[1],wood,surrounds:true,cellar:true}
  const back:Exterior={...front,family:'straw',sash:0xd9cdae,surrounds:false,door:[0,bays-1],shutter:[1,bays-2]}
  const roof={high,rise:3.913,hip:.241,tile:tiles[id%5],dormers:width>23?[.226*width,.774*width]:[width*.5],
    stacks:width>19?[.135,.865]:[.179]}
  buildWing(w,b,{front,back,entry:b.gate?{spring:3.013,rise:.907,colour:wood}:undefined,roof},id*43)
  const f=face(b)
  if(!name){
    w.body.stone.box(cream,f,width*.5,second-.425,.078,width,.172,.205)
    return
  }
  const gate=b.gate?.[0]??width/2
  board(w,f,gate,4.658,Math.min(width-.883,Math.max(4.752,.353*name.length)),name,paint,.628)
  const rear=along(b.p[2],b.p[3])
  board(w,rear,width-gate,4.591,Math.min(width-.883,.335*name.length+.923),name,wood,.588)
  const put=dress(f)
  for(const s of sides)put('sconce',gate+s*2.821,2.673,.129,0,1.326)
}

// A paired shell and a drooping trunk under the garlands on Gyldenløve's house.
function elephant(w:Chapel,f:Frame,x:number,h:number){
  const stone=w.trim.stone
  sphere(stone,cream,f,x,h,.257,.231,8,.266)
  const p=f.pos
  for(const s of sides){
    sphere(stone,linen,f,x+s*.232,h-.026,.236,.127,7,.21)
    sphere(w.fine.stone,ash,f,x+s*.115,h-.031,.464,.033,6)
    rod(w.fine.stone,ivory,p(x+s*.115,h-.123,.378),p(x+s*.156,h-.213,.555),.031)
    rod(w.fine.stone,ivory,p(x+s*.156,h-.213,.555),p(x+s*.157,h-.188,.648),.018)
  }
  let a=p(x,h,.431)
  for(const [u,z,d] of [[-.063,.488,.073],[-.273,.507,.064],[-.358,.574,.052],[-.339,.676,.047],[-.269,.699,.038]]){
    const b=p(x,h+u,z)
    rod(stone,cream,a,b,d,7)
    a=b
  }
}

function railing(w:Chapel,f:Frame,span:number,y:number,n:number){
  const {trim,body}=w
  for(const top of [y,y+.936])body.stone.box(cream,f,0,top,n,span,.177,.513)
  const count=Math.floor(span/.365)
  for(let i=0;i<count;i++){
    const x=span*((i+.5)/count-.5)
    turnings(trim.stone,linen,f,x,n,[[y+.076,.104],[y+.242,.129],[y+.589,.064],[y+.804,.114],[y+.892,.105]],5)
  }
}

function crest(w:Chapel,f:Frame,h:number,half:number,c:number){
  const put=dress(f)
  gable(w.body,f,0,h,.276,half,2.649,c,1.221)
  w.body.stone.box(c,f,0,h-.19,.146,2*half,.617,.683)
  for(const s of sides){
    put('festoon',s*1.737,h+1.193,.397,0,[.914,1.167,.851])
    put('draped',s*3.307,h+.329,.395,Math.PI+s*.737,1.083)
    put('shellKey',s*4.771,h+.292,.317,0,.561)
  }
  sphere(w.trim.stone,linen,f,0,h+1.118,.381,.802,10,.89)
  sphere(w.trim.stone,0x805047,f,0,h+1.092,.452,.731,10,.793)
  for(const s of sides)rod(w.trim.iron,brass,f.pos(-.361,h+1.07+s*.181,1.159),f.pos(.361,h+1.07+s*.181,1.159),.041)
  put('giltCrown',0,h+1.861,.638,0,.592)
}

function balconies(w:Chapel,f:Frame,h:number,wide:number){
  const {body,trim}=w
  body.stone.box(cream,f,0,h,.729,wide,.303,1.476)
  for(const s of sides){
    const x=s*(wide/2-.224)
    body.stone.box(linen,f,x,h-.231,.533,.415,.518,1.312)
    const pt=(a:number,b:number)=>f.pos(x,h+a,b)
    rod(body.stone,linen,pt(-.91,.068),pt(-.243,1.102),.151,8)
    for(const dy of [.287,1.163])trim.iron.box(0x3e332a,f,x,h+dy,.716,.058,.068,1.317)
    for(let j=0;j<7;j++)trim.iron.box(0x3e332a,f,x,h+.726,j*.189+.183,.027,.88,.03)
  }
  for(const dy of [.287,1.163])trim.iron.box(0x3e332a,f,0,h+dy,1.36,wide-.37,.066,.059)
  for(let i=-12;i<=12;i++){
    const x=(wide-.448)*i/24
    trim.iron.box(0x3e332a,f,x,h+.727,1.36,.034,.903,.034)
    if(i%3===0)sphere(trim.iron,brass,f,x,h+1.218,1.36,.051,6)
  }
}

function mansion(w:Chapel,b:Wing,kind:'thott'|'brun'|'schimmelmann',bays:number,id:number){
  const rococo=kind==='schimmelmann',baroque=kind==='brun',classical=kind==='thott'
  const {body,trim}=w
  const high=rococo?13.935:baroque?10.968:11.921,width=span(b),pitch=width/bays
  const colour=rococo?0xe1b870:baroque?0xbc9e88:0xe2d6c1
  const rows:P[]=rococo?[[1.524,4.181],[5.857,9.047],[10.732,12.737]]:[[1.848,4.407],[6.457,9.471]]
  const front:Exterior={family:'render',colour,sash:0xece7da,bays,rows,surrounds:true,
    cap:0xe8dbc4,cellar:true,wood:0x435047,door:classical?[]:[Math.floor(bays/2)]}
  const back:Exterior={...front,door:[2,bays-3],surrounds:false,sash:0xe4ddca}
  const side:Exterior={...front,bays:5,door:[]}
  const roof={high,rise:baroque?5.911:6.413,hip:.419,tile:baroque?0x804d3d:slate,
    dormers:[.203,.304,.696,.797].map(k=>k*width),stacks:[.135,.279,.722,.863]}
  buildWing(w,b,{front,back,end:side,otherEnd:side,entry:b.gate?{spring:3.263,rise:1.074}:undefined,roof},id)
  const f=turn(face(b),width/2,0,1,0),put=dress(f)
  const second=rococo?5.309:5.991
  for(const [h,c] of [[1.433,linen],[second,cream],[high-.883,cream]]){
    course(body.stone,c,f,-width/2,width/2,h,[[-.17,.003],[-.142,.177],[-.018,.214],[.035,.311],[.119,.303],[.122,-.04]])
  }
  for(let i=0;i<=bays;i++){
    const x=width*(i/bays-.5)+(i===0?.37:i===bays?-.37:0)
    const grand=classical||rococo&&Math.abs(x)<pitch*2
    const top=grand?high-1.742:high-1.032
    if(!classical||Math.abs(x)>2.362){
      const base=grand&&rococo?second+.132:1.514
      const size=grand?.729:.543
      body.stone.box(grand?cream:linen,f,x,(top+base)/2,.114,size,top-base,.334)
      for(const h of [base+.129,top-.096])trim.stone.box(cream,f,x,h,.162,size+.167,.211,.429)
      if(grand)put('corinthian',x,top-.171,.069,0,.828)
      if(!grand||rococo){
        const y=rococo?second:top
        for(let l=1.53;l<y-.279;l+=.529)trim.stone.box(linen,f,x,l+.224,.262,size+.131,.475,.121)
      }
    }
    if(i===bays)continue
    const u=pitch*(i+.5-bays/2)
    if(i!==Math.floor(bays/2)||baroque){
      put('festoon',u,second-.452,.224,0,[(pitch-.348)/3.45,.99,.857])
      if(baroque)elephant(w,f,u,second-.787)
    }
    if(rococo){
      put('shellKey',u,9.864,.158,0,.812)
      trim.stone.box(cream,f,u,10.122,.096,2.351,.121,.317)
      if(i%2===0)gable(trim,f,u,10.147,.151,1.034,.384,cream,.471)
    }
  }
  if(!baroque)crest(w,f,high-.077,pitch*2.493,linen)
  if(classical){
    put('shellKey',0,4.721,.216,0,1.275)
    for(const s of sides){
      const g=turn(f,s*pitch*3.916,0,1,0)
      railing(w,g,2.994*pitch,high+.223,.073)
      for(const i of [2.531,3.471,4.471,5.327]){
        const x=s*i*pitch
        body.stone.box(linen,f,x,high+.605,0,.871,1.167,.971)
        body.stone.box(cream,f,x,high+1.214,0,1.046,.162,1.182)
        if(i===3.471)put(s>0?'mercury':'neptune',x,high+1.293,0,Math.PI+s*.312,.966)
        else vase(w,f,x,high+1.314,0,1.847,cream)
      }
    }
  }else if(rococo){
    balconies(w,f,5.143,5.721)
    for(const s of sides){
      for(const u of [2.431,5.544]){
        const x=s*u
        body.stone.post(cream,f.point(x,.684),.068,4.921,.349,.281,12)
        put('ionic',x,4.553,.693,0,.83)
        for(const h of [.171,.449,4.912])body.stone.box(linen,f,x,h,.684,.929,.266,.929)
      }
    }
    body.stone.box(linen,f,0,5.043,.621,12.425,.335,1.238)
    for(const x of [-4.16,4.16])put('festoon',x,4.227,.179)
  }else{
    gable(body,f,0,high,.16,5.37,2.278,linen,1.144)
    put('shellKey',0,high+.557,.154,0,1.734)
    for(const x of [-2.939,2.939])put('festoon',x,high+.807,.199,0,.694)
    for(const s of sides)for(let i=0;i<5;i++){
      const g=turn(face(b),s<0?0:width,-(i+.5)*dist(b.p[0],b.p[3])/5,0,s<0?1:-1)
      dress(g)('festoon',0,second-.458,.165,0,.876)
      elephant(w,g,0,second-.764)
    }
  }
  if(!b.gate)for(let i=0;i<3;i++)body.stone.box(ash,f,0,.08+i*.137,.143+(2-i)*.266,2.24-i*.107,.156,.355)
}

function finish(parent:Group,w:Chapel,name:string,p:P){
  w.body.finish(parent,name,p,373)
  w.trim.finish(parent,name+' · gesimser',p,134)
  w.fine.finish(parent,name+' · ornamenter',p,103)
}

export function manors(parent:Group){
  const t=new Chapel()
  mansion(t,thott[0],'thott',11,678)
  town(t,thott[1],102,0xcebaa0,9,3)
  town(t,thott[2],93,0xd2bfa7,7,3)
  town(t,thott[3],12,0xbd9861,3)
  for(const [i,b] of thott.slice(4).entries())outbuilding(t,b,915+i,[2,1,2,2,1][i])
  finish(parent,t,'Det Thottske Palæ',pt(-411,245))

  const m=new Chapel()
  town(m,inn[0],37,0xe0cdaf,5,3,'KGL. KONSTMUSEUM')
  town(m,inn[1],61,0xaf936e,7)
  town(m,inn[2],46,pink,11,3,'STADT HAMBORG',0x773623)
  town(m,inn[3],35,0xd9c39d,7)
  town(m,inn[4],38,0xc7ac6e,5,4)
  for(const [i,b] of inn.slice(5).entries())outbuilding(m,b,87+i,[2,1,2,2,1,2,2,1,2][i])
  finish(parent,m,'Stadt Hamborg',pt(-266,249))

  const b=new Chapel()
  mansion(b,brun[0],'brun',9,261)
  town(b,brun[1],40,0xc0a28c,7,2)
  town(b,brun[2],55,0xd2b184,21,2)
  town(b,brun[3],78,0xc1ac94,9)
  for(const [i,h] of brun.slice(4).entries())outbuilding(b,h,47+i,[1,2,2,1,2,2,1][i])
  finish(parent,b,'Det Brunske Palæ',pt(-138,251))

  const r=new Chapel()
  mansion(r,palace[0],'schimmelmann',13,210)
  for(const i of [1,2])town(r,palace[i],39+i,0xd7b16e,7,2)
  for(const [i,h] of palace.slice(3).entries())outbuilding(r,h,71+i,[2,1,2,2,1,2][i])
  finish(parent,r,'Det Schimmelmannske Palæ',pt(-167,149))

  const s=new Chapel()
  town(s,school[0],62,buff,5,3,'GARNISONS SKOLE')
  town(s,school[1],44,0xd0a76e,7)
  for(const [i,h] of school.slice(2).entries())outbuilding(s,h,119+i,[1,2,1,1,2,2,2,1,1,2][i])
  finish(parent,s,'Garnisonens skolegård',pt(-261,88))
}
