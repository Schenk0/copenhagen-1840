import {Color,Group,InstancedMesh,Matrix4} from 'three'
import {finishDomestic,leafy,rose} from '../backyards/domesticPlants'
import {box} from '../faelled/site'
import {floor,type Yard} from '../faelled/yard'
import {Batch,frame,random,type Frame,type V} from '../geometry'
import {grade} from '../glacis/site'
import {sides} from '../mason'
import {solid} from '../materials'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {prop} from '../world'
import {aisle,gardener,house as f} from './site'

const {sin,cos,PI}=Math
const unit=frame([0,0],1,0),y=aisle+grade
const oak=0x705238,plank=0x957047,shadow=0x4c3a2a
const ceramic=[0xbe6944,0x964f31,0xb77554,0xa65f43]

// Use one local mesh for each cutting. Pots and plants can vary
// independently in colour, habit and rotation within a single tray.
type Cutting={at:V;turn:number;w:number;h:number;tint:number}
function plant(parent:Group,name:string,b:Batch,rows:Cutting[]){
  const mesh=new InstancedMesh(b.mesh(new Group(),solid)!.geometry,solid,rows.length)
  mesh.name=name
  mesh.userData.streetInstances=true
  mesh.castShadow=mesh.receiveShadow=true
  const m=new Matrix4(),rotation=new Matrix4(),colour=new Color()
  for(const [i,{at,turn,w,h,tint}]of rows.entries()){
    m.makeScale(w,h,w)
    m.premultiply(rotation.makeRotationY(turn)).setPosition(...at)
    mesh.setMatrixAt(i,m)
    mesh.setColorAt(i,colour.setHex(tint))
  }
  parent.add(mesh)
}

function pot(){
  const b=new Batch()
  turnings(b,0xcf8260,unit,0,0,[[0,.079],[.147,.109],[.149,.119],
    [.186,.122],[.189,.108],[.168,.104]],12)
  b.post(0x51362c,[0,0],.158,.17,.1,.106,12)
  return b
}

function geranium(light:boolean){
  const b=new Batch(),p=unit.pos,main=light?0xf9d1c0:0xc83832,shade=light?0xc88072:0x912531
  // Rounded leaves with a scalloped lip below the flower heads.
  for(let i=0;i<11;i++){
    const a=2.4*i,t=i/11,l=.171-.096*t,h=.081+.112*t
    const centre=p(l*cos(a),h,l*sin(a))
    rod(b,0x50672f,[0,0,0],centre,.004,3)
    const edge=(j:number,u:number)=>{
      const q=PI*j/4,r=u*(.064+.008*sin(3*q+i))
      return p(l*cos(a)+r*cos(q),h+u*(.011+.027*cos(q-a)),l*sin(a)+r*sin(q))
    }
    for(let j=0;j<8;j++){
      const tone=j%3===0?0x658237:i%2?0x416027:0x597432
      b.tri(tone,centre,edge(j,1),edge(j+1,1))
    }
  }
  // An umbel is made up of individual flowers at different angles.
  for(const s of sides){
    const x=s*.074,h=.286+s*.042,z=-s*.036
    const heart=p(x,h,z)
    rod(b,0x697532,[0,0,0],heart,.006,4)
    for(let k=0;k<8;k++){
      const a=k*2.4,r=k===0?0:k<4?.029:.045
      const u=x+r*cos(a),v=z+r*sin(a),d=h+.044-.0048*k
      const bud=p(u,d,v)
      const petal=(j:number)=>{
        const q=j*PI/4+.389*k,size=j%2?.023:.03
        return p(u+size*cos(q),d+.012-r*.387*cos(q-a),v+size*sin(q))
      }
      b.tri(shade,heart,bud,p(u+.012,d-.003,v+.012))
      for(let j=0;j<8;j++)b.tri(j%3?main:shade,bud,petal(j),petal(j+1))
    }
  }
  return b
}

function twig(){
  const b=new Batch(),p=unit.pos
  rod(b,0x584e28,[0,0,0],p(.207,.301,0),.007,4)
  for(let i=0;i<9;i++){
    const t=.16+.096*i,a=i*2.399
    const l=.157-.004*i,h=.043+.014*sin(a+.45)
    const leaf=(reach:number,width:number,v:number)=>p(.207*t+cos(a)*l*reach-sin(a)*width,
      .301*t+h*reach+v,sin(a)*l*reach+cos(a)*width)
    for(const s of sides){
      const tint=s===1?0x416439:0x344c28
      b.tri(tint,leaf(0,0,0),leaf(.354,.043*s,.031),leaf(.637,0,.009))
      b.tri(tint,leaf(.637,0,.009),leaf(.354,.043*s,.031),leaf(.746,.034*s,.033))
      b.tri(i>6?0x75823d:tint,leaf(.637,0,.009),leaf(.746,.034*s,.033),leaf(1,0,-.013))
    }
  }
  return b
}

// Two rings of overlapping petals turn out towards the aisle.
function camellia(b:Batch,x:number,h:number,n:number,lift:number){
  const {pos}=f
  const point=(a:number,r:number,d:number)=>{
    const u=r*sin(a)
    return pos(x+r*cos(a),h+u+lift*d,n+d-lift*u)
  }
  for(const [open,count,depth,tone]of [[.071,7,0,0xd18c80],[.047,5,.029,0xeab6a0]]){
    const centre=point(0,0,depth-.024)
    for(let i=0;i<count;i++){
      const a=i*2*PI/count+x
      const tip=point(a,open,.018+depth)
      b.tri(tone,centre,point(a-.48,.84*open,depth+.005),tip)
      b.tri(tone,centre,tip,point(a+.51,.89*open,depth+.004))
    }
  }
}

function shelves({body,trim}:Yard,g:Frame,x:number,n:number,width:number,level:number,h:number){
  const top=level+h
  for(const s of sides){
    beam(body.wood,s<0?plank:oak,g.pos(x-width/2,top-.026,n+s*.131),g.pos(x+width/2,top-.026,n+s*.131),.254,.052,.005)
    for(let i=-1;i<=1;i++){
      const u=x+i*(width/2-.157)
      body.wood.box(oak,g,u,level+h/2-.087,n+s*.201,.083,h+.108,.08)
      if(s>0)trim.wood.box(oak,g,u,top-.11,n,.097,.097,.515)
      if(i)beam(trim.wood,plank,g.pos(u,level+.134,n+s*.189),g.pos(u-i*.49,top-.084,n+s*.19),.046,.072,0)
    }
  }
}

export const outsideHeight=.372
export function flowers(w:Yard){
  const {body,trim}=w
  const pots:Cutting[]=[],red:Cutting[]=[],pink:Cutting[]=[],tips:Cutting[]=[]
  const r=random(185240)
  function bloom(f:Frame,x:number,n:number,h:number,k:number,pale:boolean){
    const turn=r()*6.283
    pots.push({at:f.pos(x,h,n),turn,w:k,h:k,tint:r()>.4?0xffefe3:0xdbccba})
    const t=k*(.817+.354*r())
    const tint=[0xfadcb6,0xf6f2e7,0xf5c5b9,0xd4e7c2][Math.floor(r()*4)]
    const row=pale?pink:red
    row.push({at:f.pos(x,h+.16*k,n),turn,w:t,h:t*(.85+.36*r()),tint})
  }

  for(const s of sides){
    for(let row=0;row<2;row++){
      const n=1.479+.679*row,high=.571+row*.337
      shelves(w,f,s*4.827,n,6.994,y,high)
      for(let j=0;j<12;j++){
        const x=s*(1.674+.572*j+.057*r())
        if(j>2&&r()<.138)continue
        bloom(f,x,n+.084*r(),y+high,.882+.364*r(),(Math.floor(j/3)+row+s)%3===0)
        if((row*7+j)%5===0){
          trim.wood.box(0xd0b279,f,x+.165,y+high+.117,n-.188,.02,.223,.018)
          trim.wood.box(0xe4c597,f,x+.165,y+high+.233,n-.191,.124,.063,.017)
        }
      }
    }
  }

  const outside=floor(gardener)
  shelves(w,gardener,0,-1.033,4.341,outside,outsideHeight)
  for(let j=-5;j<=5;j++)bloom(gardener,.387*j,-1.042+.067*r(),
    outside+outsideHeight,.763+.144*r(),Math.abs(j)===3)

  // A continuous bed behind the walk lets the camellias grow to
  // head height. A few late flowers remain after the Easter display.
  body.get('straw').box(0xb28965,f,0,y+.151,-1.259,17.146,.335,.268)
  body.stone.box(0xaa9678,f,0,y+.33,-1.259,17.153,.076,.294)
  body.stone.box(shadow,f,0,y+.169,-2.059,17.112,.248,1.35)
  for(const h of [1.764,2.597,3.719])trim.wood.box(oak,f,0,y+h,-2.6,17.223,.048,.048)
  function bush(x:number,n:number,bottom:number,height:number,shade:number){
    const top=bottom+height*.805
    const base=f.pos(x,bottom,n)
    body.wood.post(0x69492d,f.point(x,n),bottom-.053,top,.048,.019,6)
    const centre=f.pos(x,top,n)
    const reach=height*.223
    for(let i=0;i<10;i++){
      const a=2.4*i+x
      const scale=height*(.302+.167*r())
      const d=(.54+.43*r())*reach
      const dx=x+d*cos(a),z=n+d*.71*sin(a)
      const h=top-height*(.016+.039*i)
      const end=f.pos(dx,h,z)
      rod(trim.wood,0x766038,i>7?base:centre,end,.017-.0008*i,4)
      leafy(trim,f,dx,z,h-.28*scale,.766*scale,.731*scale,shade)
      tips.push({at:end,turn:a,w:scale,h:scale,tint:i%2?0xf9ffdc:0xd9e4ca})
      if((i===4||i===7)&&r()<.401)rose(trim,f,dx,z+.109,h+.146,.069,i>4?0xe5c1a8:0xc57370)
    }
  }
  for(let j=-5;j<=5;j++){
    const x=1.492*j+.085*r(),h=2.213+r()*1.269
    bush(x,-2.048+.173*r(),y+.259,h,j%2?0x96a660:0x8caa75)
    for(let k=0;k<5;k++)leafy(trim,f,x-.633+.317*k,-1.58-r()*.226,y+.272,.58,.346+r()*.181,0xbec592)
  }

  // Stoneware tubs at the porch and a row outside against the sills.
  function tub(x:number,n:number,h:number,k:number,i:number){
    const d=.448*k
    turnings(body.stone,ceramic[i%4],f,x,n,[[h,.193*k],[h+d*.76,.301*k],
      [h+d*.8,.327*k],[h+d,.341*k],[h+d,.289*k]],13)
    body.stone.post(shadow,f.point(x,n),h+d-.048,h+d-.016,.284*k,.281*k,12)
    bush(x,n,h+d-.017,k*1.253,i%2?0xafc784:0xb1b977)
  }
  for(const s of sides)tub(s*1.495,3.74,y,.817,s+1)
  for(let j=0;j<6;j++){
    const x=3.537+.949*j+.187*sin(j),n=4.208+.118*sin(2*j)
    tub(x,n,floor(f,x,n)-.038,[.864,1.121,.757,.68,1.11,1.189][j],j)
  }
  prop(box(f,5.99,4.24,5.687,.868))
  // Young plants fill the spaces below the crowns of the older ones.
  for(let j=0;j<10;j++){
    const x=1.492*(j-4.5),h=j===1?.976:.57+.716*r()
    trim.wood.post(oak,f.point(x,-1.757),y+.24,y+h+.264,.031,.011)
    for(let i=0;i<6;i++){
      const a=i*2.4,u=x+.248*cos(a),n=-1.736+.238*sin(a)
      const top=y+.337+h*(.286+.115*i)
      leafy(trim,f,u,n,top-.281,.721,.572,i%2?0x92b575:0x9eb878)
      if(i%2)tips.push({at:f.pos(u,top-.083,n),turn:a,w:.823,h:.747,tint:0xe6eac5})
    }
    if(j===1||j===6||j===8){
      for(let i=0;i<5;i++){
        const u=x-.21+.436*r(),top=y+.264+h*(.694+.273*r()),n=-1.379+.094*r()
        rod(trim.wood,0x535125,f.pos(x,top-.216,-1.741),f.pos(u,top,n-.016),.007,4)
        camellia(trim.get('chips'),u,top,n,.157+.083*i)
      }
    }
  }
  finishDomestic(trim)
  plant(trim.group,'Lerpotter',pot(),pots)
  plant(trim.group,'Skarlagen',geranium(false),red)
  plant(trim.group,'Rosenrødt',geranium(true),pink)
  plant(trim.group,'Camellie',twig(),tips)
}
