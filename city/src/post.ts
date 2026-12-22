import {stable} from './teams'
import * as T from 'three'
import { along, Batch, dist, type Frame, random } from './geometry'
import { paint } from './materials'
import { post, court, mailAngle } from './courts'
import { Work, sides, legend, shifted } from './mason'
import { type Exterior, type YardWork, buildWing } from './wing'
import { rod, raised, course } from './moulding'
import { boundary, pediment, obstacle } from './precinct'
import { dress } from './models'
import { mailCoach, barrow } from './carts'
import { resident } from './crowd'
import { straw } from './gutter'
import { dormer } from './pitched'

const white=0xdbc7a6
const pale=0xc4b194
const green=0x40493e
const slate=0x594e43
const crest=0x6d573f

function carvedStone(b:Work,f:Frame,u:number,h:number,n:number){
  const at=f.point(u,n)
  const profile=[[0,.184],[.086,.199],[.158,.098],[.223,.092],[.244,.143],
    [.319,.197],[.428,.236],[.504,.233],[.631,.152],[.681,.098],[.709,.141],
    [.758,.154],[.78,.057],[.934,.012]]
  for(let i=1;i<profile.length;i++){
    const [y,r]=profile[i-1],[t,s]=profile[i]
    b.stone.post(i===2?0xa38e79:white,at,h+y,h+t,r,s,10)
  }
}

function formalEntry({body,trim}:YardWork,face:Frame,w:number,u:number){
  const {pos}=face
  const sill=5.667
  for(const s of sides){
    for(const x of [u+s*2.514,u+s*(w*.5-.336)]){
      const o=x>1&&x<w-1
      const w0=o?.436:.577
      raised(body.stone,0xb6a184,face,x,7.34,.009,w0,12.158,.175,.038)
      raised(trim.stone,0xcab491,face,x,7.34,.171,w0-.12,11.704,.044,.023)
      body.stone.box(0x9f907c,face,x,.689,.077,w0+.132,1.386,.291)
      course(trim.stone,pale,face,x-w0/2-.121,x+w0/2+.121,13.417,[[-.356,.029],[-.356,.232],[-.317,.263],[-.197,.242],[-.054,.369],[.069,.373],[.092,-.041]])
      body.stone.box(white,face,x,1.376,.138,w0+.124,.146,.327)
    }
    const a=u+s*1.912
    carvedStone(trim,face,a,sill+.122,.339)
    body.stone.box(0xb7a182,face,a,5.266,.214,.722,.835,.526)
    raised(trim.stone,pale,face,a,5.26,.473,.583,.624,.071,.031)
    // The stone swag below the middle window is held at two bosses.
    for(let i=0;i<17;i++){
      const p=(j:number)=>pos(u+s*(j*.086),6.112-.268*Math.sin(Math.PI*j/17),.287)
      rod(trim.stone,0xc6b191,p(i),p(i+1),.093-.019*Math.cos(i*.38),7)
    }
    const x=u+s*1.452
    rod(trim.stone,white,pos(x,6.074,.039),pos(x,6.074,.356),.148,9)
    rod(trim.stone,white,pos(x,6.074,.321),pos(x+s*.11,5.77,.267),.067,7)
    dress(face)('oil',u+s*2.514,2.806,.193,0,.953)
  }
  course(body.stone,white,face,u-2.37,u+2.37,sill,[[-.133,-.071],[-.133,.372],[-.092,.417],[-.056,.566],[.042,.571],[.124,.601],[.139,-.04]])
  raised(body.stone,pale,face,u,5.248,.053,3.664,.817,.409,.037)
  legend(trim,face,u,5.25,.515,3.387,.511,['KONGELIG POSTGAARD'])
  pediment(body,face,u,14.064,.143,2.983,1.942,white,0xb69b77)
  const at=pos(u,14.76,.481)
  rod(trim.stone,0xe0ceab,pos(u,14.76,.093),at,.515,24)
  for(const s of sides){
    const l=pos(u+s*.476,14.631,.257),r=pos(u+s*1.295,14.426,.209)
    rod(trim.stone,pale,r,l,.128,7)
    for(let j=0;j<7;j++){
      const x=u+s*(.6+j*.11)
      const y=14.638-j*.033
      rod(trim.stone,white,pos(x,y,.294),pos(x+s*.15,y+.18,.319),.058,4)
    }
  }
  // An unlettered heraldic shield avoids projecting the later royal cypher back into 1840.
  for(const s of sides){
    trim.stone.quad(crest,pos(u,14.319,.486),pos(u+s*.292,14.679,.489),pos(u+s*.341,14.981,.487),pos(u,14.986,.506))
  }
}

function yardClock(main:Work,f:Frame,x:number,h:number){
  const {pos}=f
  const dial=paint(768,768,g=>{
    g.translate(384,384)
    g.fillStyle='#252a26'
    g.fillRect(-384,-384,768,768)
    g.fillStyle=g.strokeStyle='#e2be78'
    for(const [r,w] of [[342,5],[336,2],[258,3],[216,5],[208,1]]){
      g.beginPath()
      g.arc(0,0,r,0,2*Math.PI)
      g.lineWidth=w
      g.stroke()
    }
    const hours=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']
    g.textBaseline='middle'
    g.textAlign='center'
    g.font='bold 59px Georgia, serif'
    for(let i=0;i<60;i++){
      g.save()
      g.rotate(i*Math.PI/30)
      if(i%5===0)g.fillText(hours[i/5],0,-285,119)
      g.fillRect(-2.2,-335,4.4,i%5===0?19:13)
      g.restore()
    }
  },14)
  const frame=(r:number,n:number,i:number)=>{
    const a=2*Math.PI*i/64
    return pos(x-r*Math.sin(a),h+r*Math.cos(a),n)
  }
  const circle=new Batch()
  const uv=(i:number):[number,number]=>[.5+.499*Math.sin(Math.PI*i/32),.5+.499*Math.cos(Math.PI*i/32)]
  for(let i=0;i<64;i++){
    circle.tri(0xffffff,pos(x,h,.151),frame(1.047,.151,i),frame(1.047,.151,i+1),[.5,.5],uv(i),uv(i+1))
    main.stone.quad(white,frame(1.123,.0,i),frame(1.123,.212,i),frame(1.123,.212,i+1),frame(1.123,0,i+1))
    main.wood.quad(0x705038,frame(1.123,.212,i),frame(.974,.217,i),frame(.974,.217,i+1),frame(1.123,.212,i+1))
    rod(main.iron,0xd7b576,frame(.971,.209,i),frame(.971,.209,i+1),.024)
  }
  circle.mesh(main.group,new T.MeshStandardMaterial({map:dial,side:T.DoubleSide,roughness:.472}))
  for(const [angle,r,n] of [[8.75*Math.PI/6,.618,.226],[1.5*Math.PI,.841,.274]]){
    const q=(s:number,t:number)=>pos(x-s*Math.sin(angle)+t*Math.cos(angle),h+s*Math.cos(angle)+t*Math.sin(angle),n)
    rod(main.iron,0xddb16b,q(-.136,0),q(r,0),.026,7)
    main.iron.quad(0xf1ce7b,q(r*.294,0),q(r*.677,.089),q(r,0),q(r*.677,-.089))
  }
  rod(main.iron,0xe0bb76,pos(x,h,.153),pos(x,h,.324),.073,12)
}

function serviceYards(work:YardWork){
  const {trim}=work
  const coach=court(16.305,19.584)
  mailCoach(coach,mailAngle-Math.PI/2+.209)
  const east=along(post.wing.p[2],post.wing.p[3])
  const west=along(post.office.p[0],post.office.p[1])
  const parcels=dress(west)
  parcels('table',10.17,.002,.524,.014)
  parcels('books',10.216,.792,.529,-.72,.929)
  parcels('flagon',9.757,.805,.524)
  parcels('lantern',10.606,.804,.407,-1)
  parcels('stool',9.23,0,.676,.38)
  parcels('chest',12.356,0,.503,Math.PI*.514,.947)
  parcels('case',12.165,.436,.481,-.187)
  parcels('sack',12.5,.013,1.12,-.76,.933)
  parcels('bundle',11.695,.006,.624,.53)
  parcels('tub',22.4,.001,.49,.59)
  parcels('broom',22.47,0,.376,.17,1,.19,-.24)
  parcels('pail',22.852,0,.803,1.6,.89)
  parcels('oil',8.905,2.578,.041)
  obstacle(west,9.972,.531,1.76,.866)
  obstacle(west,12.325,.736,1.656,1.131)
  dress(east)('oil',5.447,2.618,.04)
  dress(east)('wheel',5.443,.006,.34,1.571,1,0,-.191)
  resident(west.point(10.176,1.438),-2.206,5,'tend')
  resident(west.point(6.946,1.821),1.726,2,'talk')
  resident(west.point(8.164,1.984),-1.955,6,'wait')
  resident(court(15.212,22.047),1.675,3,'watch')
  resident(court(16.88,16.566),-2.92,5,'wait')
  const rear=along(post.stalls.p[2],post.stalls.p[3])
  const store=dress(rear)
  for(const [u,d] of stable){
    const x=64.42-d
    obstacle(rear,x,18.614-u,.812,2.312)
    obstacle(rear,x,.527,2.13,.21)
    for(const side of sides){
      const a=x+side*.86
      trim.wood.box(0x65513d,rear,a,.615,.576,.127,1.223,.134)
      trim.iron.box(0x473d35,rear,a,1.112,.576,.147,.106,.157)
      rod(trim.wood,0x776044,rear.pos(a,.58,.576),rear.pos(a-side*.301,1.109,.576),.049)
    }
    rod(trim.wood,0x705038,rear.pos(x-1.026,1.107,.576),rear.pos(x+1.026,1.107,.576),.066,10)
    for(const dx of [-.429,-.366,-.312]){
      rod(trim.iron,0x544235,rear.pos(x+dx,1.106,.576),rear.pos(x+dx+.017,1.106,.576),.081,9)
    }
  }
  store('ladder',2.688,.021,.373,1.571,.958)
  store('pail',3.159,.006,.643,-.718,.916)
  store('wheel',20.124,.006,.387,1.571,1,.016,-.21)
  store('tub',5.67,0,.614,1.15,1.26)
  store('tub',6.435,.004,.604,.23,1.194)
  store('cask',21.379,0,.619,.461)
  store('cask',22.215,0,.676,-.3,.979)
  store('case',21.621,0,1.349,.13,1.078)
  obstacle(rear,21.8,.949,1.414,1.31)
  obstacle(rear,6.052,.541,1.46,.75)
  const r=random(731411)
  for(let i=0;i<28;i++)straw(trim.get('chips'),rear,r()*24,1.128+r()*3.526,1.092,r)
  for(const i of [1,6,9,13,16,19,24])store('sorrel',i,.006,.189,i,.6+r()*.56)
  barrow(court(4.44,56.35),mailAngle-.57,'cargo')
  const side=along(post.alley.p[0],post.alley.p[1])
  dress(side)('sorrel',2,.008,.179,2,.81)
  for(let i=0;i<9;i++)straw(trim.get('chips'),side,r()*12,.293+r()*1.224,1.602,r)
  resident(court(14.784,50.681),1.113,3,'wait')
  resident(court(5.842,50.216),-.142,4,'watch')
  for(const i of [2,5])legend(trim,west,(i+.5)*23.76/8,2.706,.159,1.261,.309,[i>4?'PAKKEPOST':'BREVPOST'])
}

export function postOffice(){
  const group=new T.Group()
  const body=new Work(),trim=new Work(),work={body,trim}
  const street=along(post.house.p[0],post.house.p[1])
  const w=dist(post.house.p[0],post.house.p[1])
  const door=post.house.gate[0]
  const red:Exterior={family:'red',colour:0xb47762,bays:7,post:true,cellar:true,
    surrounds:true,rows:[[1.69,4.74],[6.167,9.303],[10.732,12.683]],sash:0xe6d9bb}
  const office:Exterior={family:'render',colour:0xd9c699,wood:green,bays:8,rows:[[1.047,3.268],[4.756,6.954],[8.156,10.133]]}
  buildWing(work,post.house,{front:red,back:{...office,bays:9,rows:red.rows,blind:[2,6]},
    entry:{spring:3.328,rise:1.229,colour:green},roof:{high:14.071,rise:4.996,tile:slate,
    dormers:[5.926,21.432],stacks:[.014,.931]}},235)
  formalEntry(work,street,w,door)
  trim.drain(street,w,door,54)
  dormer(body,along(post.house.p[1],post.house.p[2]),5.26,14.071,-.669,886,true,slate)
  const high={high:10.997,rise:3.412,tile:0x9a583b,hip:.32}
  buildWing(work,post.office,{front:{...office,bays:8,door:[2,5]},roof:{...high,stacks:[.278,.925],dormers:[6,19.7]}},436)
  const side:Exterior={...office,bays:9,colour:0xd1c2a8,cellar:true,rows:[[1.297,3.318],[4.573,6.9],[8.24,10.018]]}
  buildWing(work,post.wing,{front:side,back:{...office,bays:8,door:[2,5]},
    roof:{...high,stacks:[.227,.897],dormers:[7.419,16.793]}},738)
  const lobby={...office,bays:1,rows:[office.rows[0]]}
  buildWing(work,post.vestibule,{front:{...lobby,closed:true},back:{...lobby,door:[0]},end:{...lobby,bays:2},
    roof:{high:4.723,rise:1.354,tile:slate}},104)
  const arch={...office,bays:9}
  const clockFront=along(post.clock.p[0],post.clock.p[1])
  buildWing(work,post.clock,{front:{...arch,centres:[1.638,4.52,8.49,10.804,13.18,15.41,17.713,21.385,24.253],blind:[4]},back:{...arch,door:[2,7]},
    entry:{spring:2.983,rise:.978,colour:0x6b4732},roof:{...high,stacks:[.294]}},946)
  yardClock(body,clockFront,13.18,5.985)
  const brown:Exterior={...office,family:'straw',colour:0xbba989,bays:8,rows:[[1.301,2.743],[4.167,5.553]],door:[1,3,5,7]}
  buildWing(work,post.stalls,{front:{...side,bays:10,colour:0xd8be8c},back:{...office,bays:9,door:[1,3,5,7]},
    roof:{...high,stacks:[.042,.805],dormers:[4.33,13.1,21.72]}},741)
  buildWing(work,post.barn,{front:{...brown,shutter:[0,2,4]},back:{...brown,door:[]},end:{...brown,bays:2,door:[]},
    roof:{high:6.446,rise:3.461,tile:0x995233,stacks:[.123,.789],dormers:[4,11.865,21.132]}},198)
  const corner=post.house.p[1],end=post.barn.p[2]
  const streetSide=along(corner,end)
  const all=dist(corner,end)
  for(let i=0;i<3;i++){
    const x=i*all/3
    trim.drain(shifted(streetSide,x,0),all/3,all/6,661+i)
  }
  dress(streetSide)('oil',2.228,2.884,.098)
  dress(streetSide)('oil',26.857,3.342,.094)
  dress(streetSide)('oil',54.848,3.085,.06)
  boundary(body,post.wall.p,3.871)
  boundary(body,post.alley.p,3.16)
  serviceYards(work)
  body.finish(group,'Den Kongelige Postgaard',court(13,33))
  trim.finish(group,'Royal post yard',court(13,33),82)
  return group
}
