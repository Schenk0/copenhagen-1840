import type {Plan} from '../courts'
import {along,dist,type Frame,type P,type V} from '../geometry'
import {sash,sides,wall} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {glass} from '../windows'
import type {YardWork} from '../wing'
import {axis,deck,depth,gate,plate,plot,pt,rise,width,workshop} from './plan'

const oak=0x63442f,tar=0x46362a,iron=0x423e37,paint=0x496054,cream=0xe6d6b3
const earth=0xc59163,brick=0xa96040

// Keep the roof inside the taper of the party walls. Only the two
// eaves overhang. The hand-laid ridge and the flue break the sky line.
function roof({body,trim}:YardWork,[a,b,c,d]:Plan,h:number,rise:number,tile:number){
  const half=(a:P,b:P):P=>[(a[0]+b[0])/2,(a[1]+b[1])/2]
  const u=half(a,d),v=half(b,c)
  const crest=along(u,v),length=dist(u,v),high=h+rise
  const p=crest.pos
  for(const [a0,b0,topL,topR] of [[a,b,u,v],[c,d,v,u]]){
    const f=along(a0,b0),w=dist(a0,b0)
    const run=Math.abs((topL[0]-a0[0])*f.dz-(topL[1]-a0[1])*f.dx)
    const drop=.218*rise/run
    const low=(x:number)=>f.pos(x,h-drop,.218)
    const span=Math.hypot(dist(a0,topL)+.22,rise)
    const l:V=[topL[0],high,topL[1]],r:V=[topR[0],high,topR[1]]
    body.roof.quad(tile,low(0),l,r,low(w),w/2.09,span/1.984)
    body.wood.box(tar,f,w/2,h-drop-.05,.093,w,.119,.265)
    course(body.wood,oak,f,0,w,h-drop,[[-.218,-.022],[-.218,.071],[-.153,.093],[-.094,.187],[-.07,.185]])
    for(const [x,top] of [[0,l],[w,r]] as const)rod(body.wood,tar,low(x),top,.061,4)
    rod(trim.iron,0x645d50,low(0),low(w),.061,7)
  }
  for(const [q,a0,b0] of [[u,d,a],[v,b,c]]){
    const g=along(a0,b0),w=dist(a0,b0)
    body.get('red').tri(0xb17e5b,g.pos(0,h,0),[q[0],high,q[1]],g.pos(w,h,0),[0,0],[w*.16,rise*.31],[w*.32,0])
  }
  const caps=Math.ceil(length/.376)
  for(let i=0;i<caps;i++){
    const x=i*length/caps
    rod(body.wood,i%3?tile:brick,p(x,high,.004),p(x+length/caps-.004,high,.004),.088,8)
  }
  const x=length*.207
  body.get('red').box(0xa5664d,crest,x,high+.123,0,.549,1.779,.497)
  body.stone.box(0x9b8064,crest,x,high+.847,0,.588,.11,.547)
  body.get('red').box(0x925439,crest,x,high+.983,0,.644,.159,.593)
  body.stone.box(0x332c28,crest,x,high+1.068,0,.447,.014,.361)
}

function openLight({body,trim}:YardWork,f:Frame,o:Hole,id:number,c:number){
  const {x,y,w,h}=o,p=f.pos
  const l=x-w*.5,r=x+w*.5,n=-.137
  recess(body.stone,f,o,0xbca68d,-n)
  glass(body.panes,c,id,p(l,y,n),p(l,y+h,n),p(r,y+h,n),p(r,y,n),-1,true,1)
  body.stone.box(0xa89b83,f,x,y-.041,.018,w+.18,.084,.331)
  for(const a of [l,x,r])body.wood.box(c,f,a,y+h*.5,n+.038,.054,h,.113)
  for(const b of [y,y+h*.659,y+h])body.wood.box(c,f,x,b,n+.043,w,.063,.104)
  // The left half of the lower casement is swung out on two pintles.
  const wing=along(f.point(l+.034,n+.092),f.point(l-.125,.46))
  const span=w*.5-.056,high=h*.659-.075
  const at=(u:number,v:number)=>wing.pos(u,y+.041+v,0)
  body.get('crownGlass').quad(0xc3cbc0,at(0,0),at(0,high),at(span,high),at(span,0),1,3)
  for(const u of [0,span])trim.wood.box(c,wing,u,y+.041+high*.5,0,.047,high,.047)
  for(let j=0;j<=3;j++)trim.wood.box(c,wing,span/2,y+.041+j*high/3,0,span,j%3?.021:.044,.038)
  rod(trim.iron,iron,p(x-.1,y+.066,-.071),at(span,.048),.011,5)
}

function lights(work:YardWork,f:Frame,holes:Hole[],id:number,c:number){
  for(const [i,o] of holes.entries()){
    if(i===1)openLight(work,f,o,id+i,c)
    else sash(work.body,work.trim,f,{...o,width:o.w,id:id+i,frame:c})
  }
}

// A rebated ledged door. Keep the strap hinges and thumb latch on the
// moving leaf so the same fittings work on the gate folded into the run.
function door({body,trim}:YardWork,f:Frame,x:number,y:number,w:number,h:number,c:number){
  const wood=trim.wood
  const count=Math.ceil(w/.178)
  body.wood.box(tar,f,x,y+h/2,0,w,h,.044)
  for(let i=0;i<count;i++){
    wood.box(i===2?0x69543d:c,f,x+w*((i+.5)/count-.5),y+h/2,.037,w/count-.005,h-.018,.044)
  }
  for(const s of sides){
    body.wood.box(oak,f,x+s*(w/2+.043),y+h/2,.021,.096,h+.036,.132)
    const a=y+h/2+s*h*.364
    trim.iron.box(iron,f,x-w*.271,a,.077,w*.471,.048,.03)
    trim.iron.box(iron,f,x-w*.51,a,.09,.055,.148,.061)
    for(const t of [.131,.35])rod(trim.iron,0x584c41,f.pos(x-w*t,a,.086),f.pos(x-w*t,a,.109),.012,5)
  }
  body.wood.box(oak,f,x,y+h+.053,.031,w+.243,.117,.144)
  dress(f)('latch',x+w*.323,y+.976,.067,0,.774)
}

function passage(work:YardWork){
  const {body,trim}=work,{l,r,head}=gate
  const p=axis.pos
  const plaster=body.get('render')
  for(const u of [l,r]){
    const f=along(pt(u,0),pt(u,-depth))
    wall(plaster,0xc9ae87,f,0,depth,-.035,head)
    if(u===l){
      door(work,f,3.531,.052,.934,2.058,paint)
      body.stone.box(0x8c8272,f,3.531,.026,.067,1.103,.061,.163)
    }
    const length=u===l?2.994:depth
    body.stone.box(0x877463,f,length*.5,.156,0,length,.352,.078)
    if(u===l)body.stone.box(0x877463,f,4.382,.156,0,.636,.352,.078)
    for(const x of [.074,2.38,depth-.069]){
      body.wood.box(oak,f,x,head*.5,0,.141,head,.167)
      trim.stone.box(0x95816d,f,x,.167,0,.183,.348,.198)
    }
  }
  body.wood.quad(oak,p(l,head,0),p(l,head,-depth),p(r,head,-depth),p(r,head,0))
  for(let i=0;i<=6;i++){
    const d=.089+i*(depth-.178)/6
    trim.wood.box(tar,axis,(l+r)/2,head-.054,-d,r-l,.115,.118)
  }
  const leaf=along(pt(r-.047,-1.467),pt(r-.047,-.127))
  door(work,leaf,.67,.056,1.092,2.142,0x655a43)
  const sill=along(pt(l,0),pt(r,0))
  body.stone.box(0x766f64,sill,(r-l)*.5,.008,-.074,r-l,.052,.248)
  raised(trim.wood,oak,axis,(l+r)/2,head+.103,-.012,r-l+.338,.198,.162,.024)
  for(const [a,b] of [[0,l],[r,width]]){
    body.stone.box(0x7d705e,axis,(a+b)/2,.395,.013,b-a,.827,.14)
    body.wood.box(tar,axis,(a+b)/2,.834,.036,b-a,.119,.149)
  }
  for(const x of [.816,2.384]){
    const low=.154,high=.626
    body.wood.box(0x2a2923,axis,x,(low+high)/2,.093,.916,high-low,.042)
    for(const h of [low,high]){
      trim.stone.box(0xac947a,axis,x,h,.123,1.016,.081,.13)
    }
    for(let i=-3;i<=3;i++)trim.iron.box(iron,axis,x+i*.118,.39,.143,.024,.459,.028)
  }
}

function frameHouse(work:YardWork){
  const {body,trim}=work
  const {l,r,head}=gate
  const base=[.816,2.384].map(x=>({x,w:1.04,y:1.267,h:1.422}))
  const upstairs=[rise,2*rise].flatMap((y,i)=>[.79,2.28].map(x=>({x,w:.986,y:y+.614,h:i?1.587:1.738})))
  const upper:Plan=[plot[0],pt(deck.side,0),pt(deck.side,-depth),plot[3]]
  const panel=body.get('render')
  pierced(panel,axis,width,earth,rise,[...base,{x:(l+r)/2,y:-.09,w:r-l,h:head+.09}])
  pierced(panel,axis,deck.side,earth,plate,upstairs,rise)
  lights(work,axis,[...base,...upstairs],2870,cream)
  for(const u of [.079,1.552,3.073,width-.075]){
    body.wood.box(oak,axis,u,1.914,.033,.125,2.226,.115)
  }
  for(const y of [rise,2*rise]){
    const tone=y===rise?0x91452d:0x705038
    body.wood.box(oak,axis,deck.side*.5,y-.064,.014,deck.side,.181,.159)
    for(const u of [.079,1.552,3.073,deck.side-.074]){
      body.wood.box(oak,axis,u,y+1.421,.028,.123,2.812,.117)
      trim.wood.box(tar,axis,u,y-.061,.087,.134,.127,.067)
    }
    body.wood.box(oak,axis,1.528,y+.433,.018,2.959,.101,.092)
    door(work,axis,3.676,y+.021,.866,2.093,tone)
    for(const [u,s] of [[.132,1],[2.991,-1]]){
      rod(trim.wood,oak,axis.pos(u,y+.016,.041),axis.pos(u+.447*s,y+.422,.041),.073,4)
    }
  }
  // The repair on the plinth is still red where the lime has fallen.
  for(let j=0;j<4;j++)for(let i=0;i<4-j;i++){
    trim.get('red').box(i%2?0x994e32:0xae6848,axis,1.269+.163*i+.073*j,.061+.081*j,.089,.157,.075,.026)
  }
  const set=dress(axis)
  set('plantpot',2.584,1.27,.065,.09,.742)
  set('posy',2.583,1.411,.065,.741,.622)
  const elbow=axis.pos(.189,.295,.204)
  rod(body.iron,0x676056,axis.pos(.189,plate-.211,.204),elbow,.054,8)
  rod(body.iron,0x676056,elbow,axis.pos(.189,.108,.435),.054,8)
  trim.iron.post(iron,pt(.189,.204),.253,.324,.063,.063,8)
  for(const h of [.442,2.789,5.47,8.339])trim.iron.box(iron,axis,.19,h,.155,.137,.049,.169)
  passage(work)
  for(const [i,a] of plot.entries()){
    if(!i)continue
    const b=plot[(i+1)%4]
    const f=along(a,b),w=dist(a,b)
    if(i===2) pierced(panel,f,w,0xc39265,rise,[{x:width-(l+r)/2,w:r-l,y:-.09,h:head}])
    else wall(panel,earth,f,0,w,-.057,rise)
    const c=upper[i],d=upper[(i+1)%4],up=along(c,d)
    if(i===1){
      const holes=[rise,2*rise].map(y=>({x:2.324,y:y+1.183,w:.928,h:1.074}))
      pierced(panel,up,depth,0xdfbc88,plate,holes,rise)
      for(const [j,o] of holes.entries()){
        sash(body,trim,up,{...o,width:o.w,id:2877+j,frame:paint})
        body.wood.box(oak,up,depth/2,o.y-.347,.026,depth,.113,.103)
      }
    }else wall(panel,earth,up,0,dist(c,d),rise,plate)
  }
  const rear=along(upper[2],upper[3])
  for(const y of [rise,2*rise]){
    door(work,rear,3.196,y+.013,.893,2.053,paint)
    body.wood.box(oak,rear,1.998,y+2.446,.041,4.059,.132,.132)
    for(const x of [.093,1.351,2.533,3.913])body.wood.box(oak,rear,x,y+1.394,.036,.122,2.784,.115)
  }
  roof(work,upper,plate,2.348,0xa34f33)
}

// 285 has a rebuilt masonry ground storey below a light upper workshop.
function tradesman(work:YardWork){
  const {body,trim}=work
  const [a,b,c,d]=workshop,f=along(a,b),w=dist(a,b)
  const colour=0xc9bd9d,h=8.242,pitch=w/3
  const holes:Hole[]=[]
  for(let i=0;i<3;i++)for(let j=i?0:1;j<3;j++){
    holes.push({x:(j+.5)*pitch,y:[.766,3.36,5.922][i],w:i===2?1.157:.977,h:[1.499,1.588,1.631][i]})
  }
  pierced(body.get('render'),f,w,colour,h,holes)
  lights(work,f,holes,2850,paint)
  door(work,f,pitch*.5,.048,.926,2.148,0x526357)
  body.stone.box(0x8e816b,f,(w+pitch)*.5,.207,.023,w-pitch,.451,.124)
  for(const y of [2.717,5.327,7.877]){
    body.wood.box(0x67503c,f,w*.5,y,.034,w,.16,.149)
    course(trim.wood,0xbba580,f,0,w,y,[[.064,.026],[.067,.153],[.111,.128],[.127,.019]])
  }
  for(const x of [.068,pitch,pitch*2,w-.068]){
    body.wood.box(0x78604a,f,x,5.325,.024,.115,5.177,.116)
  }
  for(const [u,v] of [[b,c],[c,d],[d,a]])wall(body.get('render'),0xbc9f80,along(u,v),0,dist(u,v),-.02,h)
  roof(work,workshop,h,2.984,0x874631)
}

export function houses(work:YardWork){
  frameHouse(work)
  tradesman(work)
}
