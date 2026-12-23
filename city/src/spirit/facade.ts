import {along,dist,type Frame,type P} from '../geometry'
import {cornice,sash,shutters,sides,wall,type Wall} from '../mason'
import {course,rod} from '../moulding'
import {mould,outline,pointed,sphere,tongue} from '../trinity/carving'
import {type Chapel,brass,cream,grey,iron,pier,rake} from '../latin/craft'
import {leaf} from '../latin/openings'
import {lettering} from '../latin/inscriptions'
import {ashlar,drab} from './lights'

export type Face={
  id:number
  high:number
  rows:[number,number][]
  shade:number
  sash:number
  trim:number
  door?:number
  paint?:number
  shutters?:number[]
  trade?:boolean
  surround?:boolean
  family?:Wall
}

function stoop(w:Chapel,f:Frame,x:number,k:number,h:number){
  const count=h>.48?4:3
  for(let i=0;i<count;i++){
    const d=(i+.5)*.251,y=h-h*i/count
    w.body.stone.box(i%2?0xa89885:0x958373,f,x,y*.5,d,k+.037*i,y,.274)
    w.trim.stone.box(ashlar,f,x,y-.038,d+.121,k+.047*i,.07,.061)
  }
  for(const s of sides){
    const u=x+s*(k*.5-.061)
    const p=(n:number,y:number)=>f.pos(u,y,n)
    const reach=.251*(count-.427)
    const high=h+.907
    rod(w.trim.iron,iron,p(.08,high),p(reach,.971),.025,7)
    rod(w.trim.iron,iron,p(reach,h/count-.032),p(reach,.972),.029,7)
    tongue(w.fine.iron,iron,along(f.point(u,0),f.point(u,1)),reach,.971,0,
      [[0,0],[.074,.018],[.109,.092],[.081,.153],[.026,.144],[.003,.094],[.04,.071]],.018)
    sphere(w.fine.iron,brass,f,u,.962,reach,.046,8)
    if(count===4){
      rod(w.trim.iron,iron,p(.122,h),p(.122,high),.026,7)
      rod(w.fine.iron,iron,p(.122,high-.226),p(reach,.744),.014,6)
    }
  }
}

function door(w:Chapel,f:Frame,x:number,d:number,h:number,style:Face){
  const {body,trim,fine}=w,school=style.id===143
  const sill=school?.633:.427
  const c=style.paint??0x4b5148,e=style.trim,p=f.pos
  const jamb=school?.237:.123
  const y=school?3.147:Math.min(2.813,h-.377)
  body.wood.box(0x30271d,f,x,h*.5,-.211,d*2+.024,h,.137)
  for(const s of sides){
    const u=x+s*d
    body.stone.quad(ashlar,p(u,.007,-.181),p(u,h,-.181),p(u,h,.03),p(u,.007,.03))
    trim.stone.box(e,f,u+s*jamb*.5,(h+sill)*.5,.053,jamb,h-sill+.026,.196)
    trim.stone.box(e,f,u+s*.029,(h+sill)*.5,.113,.054,h-sill+.031,.153)
    trim.stone.box(0xae9a80,f,u+s*jamb*.5,sill*.66,.057,jamb+.081,sill*1.381,.273)
    trim.wood.box(c,f,u-s*.023,(h+sill)*.5,-.091,.058,h-sill,.103)
    if(school)leaf(w,f,x+.477*d*s,-.113,sill,.943*d,y-sill-.029,c,3)
    const a=school?.118:d-.173
    if(school||s===1){
      trim.iron.box(iron,f,x+a*s,sill+1.052,.051,.097,.238,.042)
      sphere(fine.iron,brass,f,x+a*s,sill+1.07,.103,.057)
      outline(fine.iron,brass,f,x+a*s,sill+.984,.133,.05,.077,.009,14)
    }
  }
  if(!school)leaf(w,f,x,-.116,sill,2*d-.114,y-sill-.023,c,3)
  body.wood.box(c,f,x,y,-.089,d*2,.087,.193)
  trim.stone.box(e,f,x,h+.078,.047,d*2+jamb*2+.043,.157,.211)
  course(trim.stone,e,f,x-d-jamb-.071,x+d+jamb+.071,h+.097,[
    [0,.003],[.034,.137],[.084,.233],[.127,.254],[.157,-.073],
  ])
  body.get('crownGlass').quad(0xc0ad8e,p(x-d,y,-.123),p(x-d,h,-.123),p(x+d,h,-.123),p(x+d,y,-.123),4,1)
  for(let i=-2;i<=2;i++)rod(trim.wood,c,p(x+i*d*.36,y,-.089),p(x+i*d*.36,h,-.089),.017,5)
  const plate=school?.39:.301
  trim.wood.box(0x3e392c,f,x,h+.093,.165,plate,.146,.067)
  lettering(fine.iron,cream,f,x,h+.053,.211,String(style.id),.081,plate-.039)
  stoop(w,f,x,d*2+.319,sill)
}

function basement(w:Chapel,f:Frame,x:number,width:number,h:number){
  const y=(h-.226)*.5
  w.body.wood.box(0x2d2726,f,x,y+.092,.027,width,2*y,.072)
  for(const s of sides)w.trim.stone.box(ashlar,f,x+s*(width*.5+.039),y+.091,.062,.083,2*y+.076,.142)
  for(let j=1;j<8;j++){
    const p=x+width*(j/8-.5)
    w.trim.iron.box(iron,f,p,y+.093,.091,.026,2*y,.043)
  }
  w.trim.iron.box(iron,f,x,y+.093,.081,width,.044,.052)
  w.trim.stone.box(grey,f,x,h-.074,.073,width+.272,.134,.199)
}

function downpipe(w:Chapel,f:Frame,x:number,h:number){
  const c=0x5d5648,p=(n:number,y:number)=>f.pos(x,y,n)
  rod(w.trim.iron,c,p(.095,.327),p(.095,h-.574),.058,9)
  rod(w.trim.iron,c,p(.095,h-.591),p(.314,h-.162),.058,9)
  rod(w.trim.iron,c,p(.314,h-.188),p(.316,h-.018),.076,9)
  rod(w.trim.iron,c,p(.095,.362),p(.361,.109),.066,9)
  w.trim.stone.box(0x82766c,f,x,.021,.655,.256,.079,.971)
  for(const s of sides)w.fine.stone.box(grey,f,x+s*.098,.055,.641,.051,.076,.984)
  for(let j=.49;j<h-.71;j+=1.961){
    w.trim.iron.box(iron,f,x,j,.034,.186,.078,.099)
    rod(w.trim.iron,iron,p(.095,j-.026),p(.095,j+.022),.071)
  }
}

// Each bay has its own wall reveals. Shop windows are cut all the
// way through to leave room for a modelled display behind real panes.
export function frontage(w:Chapel,start:P,end:P,bays:number,style:Face,part=0){
  const l=dist(start,end),f=along(start,end),gap=l/bays
  const {body,trim}=w
  const {shade,sash:paint,high,rows}=style
  const c=style.trim
  const b=body.get(style.family??'render')
  const s=style.trade?.547:rows[0][0]-.299
  const x0=style.door===undefined?-1:(style.door+.5)*gap
  for(let j=0;j<bays;j++){
    const u=j*gap,v=u+gap,x=(u+v)*.5
    const base=style.door===j
    let level=base?-.043:s
    if(!base){
      wall(body.stone,style.trade?0x8e7c68:0x8c8275,f,u,v,-.068,s)
      body.stone.box(0xac9f87,f,x,s-.017,.022,gap,.107,.116)
      if(s>.639)basement(w,f,x,Math.min(.911,gap*.443),s-.083)
    }
    for(const [k,[y,top]] of rows.entries()){
      const commercial=style.trade&&k===0
      const d=base&&k===0?(style.id===143?.761:.536)
        :commercial?Math.min(gap*.393,.964):Math.min(gap*.281,style.id===143?.708:.659)
      const low=k===0&&base?level:y
      wall(b,shade,f,u,v,level,low)
      wall(b,shade,f,u,x-d,low,top)
      wall(b,shade,f,x+d,v,low,top)
      if(base&&k===0)door(w,f,x,d,top,style)
      else if(!commercial){
        const id=style.id*17+part*131+j*5+k
        const surround=k===1&&style.surround
        sash(body,trim,f,{x,y,width:2*d,h:top-y,frame:paint,small:k===0||style.id>129,
          trim:surround?c:undefined,arch:surround&&j===Math.floor(bays*.5)&&bays%2===1,id})
        if(k===0&&style.shutters?.includes(j))shutters(trim,f,x,y,2*d,top-y,style.paint??0x666451)
      }
      level=top
    }
    wall(b,shade,f,u,v,level,high)
  }
  cornice(body,f,l,high,c,style.trade)
  if(rows.length>1){
    const h=rows[1][0]-.37
    body.stone.box(c,f,l*.5,h,.05,l,.135,.172)
    trim.stone.box(c,f,l*.5,h+.071,.082,l,.054,.204)
  }
  if(part===0||part===3){
    downpipe(w,f,.217,high)
    w.trim.drain(f,l,x0,style.id)
  }
  return {f,l,gap}
}

export function bare(w:Chapel,a:P,b:P,style:Face){
  const h=style.high,f=along(a,b),l=dist(a,b)
  wall(w.body.get(style.family??'render'),style.shade,f,0,l,-.093,h)
  w.body.stone.box(0x807566,f,l/2,.271,0,l,.713,.081)
}

export function attic(w:Chapel,f:Frame,x:number,h:number,wide:number,y:number,c:number,tile:number,count=2){
  const {body,trim}=w
  const g=body.get('render')
  const half=wide*.5,edge=wide*.364,p=f.pos
  const high=h+y,peak=high+edge
  const gap=wide/count
  for(let j=0;j<count;j++){
    const u=x-half+gap*(j+.5),d=Math.min(.59,gap*.322)
    for(const s of sides){
      const a=u+d*s,b=u+gap*.5*s
      pier(g,c,f,Math.min(a,b),Math.max(a,b),h-.042,high,-.132,.269)
    }
    pier(g,c,f,u-d,u+d,h-.027,h+.371,-.132,.269)
    pier(g,c,f,u-d,u+d,high-.418,high,-.132,.269)
    sash(body,trim,f,{x:u,y:h+.371,width:2*d,h:y-.789,id:1731+j,frame:0xe6ddc9})
  }
  g.tri(c,p(x-half,high,0),p(x,peak,0),p(x+half,high,0))
  body.stone.box(cream,f,x,high-.063,.066,wide+.177,.162,.291)
  const k:P[]=[[-.067,-.322],[-.04,.111],[.047,.17],[.084,.191],[.137,-.334]]
  rake(trim.stone,cream,f,[x-half-.119,high],[x,peak],k)
  rake(trim.stone,cream,f,[x,peak],[x+half+.119,high],k)
  for(const s of sides){
    const a=x+s*half
    g.tri(c,p(a,h,-.113),p(a,high,-.113),p(a,high,-3.334))
    body.roof.quad(tile,p(x,peak+.014,.21),p(x,peak+.014,-4.119),p(a,high,-3.168),p(a,high,.21),2.141,half*.556)
    rod(trim.wood,tile,p(x,peak+.038,.251),p(a,high,.251),.089,7)
  }
  rod(trim.wood,tile,p(x,peak+.056,.227),p(x,peak+.056,-4.406),.099,8)
}

export function fan(w:Chapel,f:Frame,x:number,h:number,r:number,c:number){
  const arch=pointed(f,x,h,r,.519),p=f.pos
  for(let j=0;j<12;j++){
    const a=arch(j/6-1,0,.043),b=arch((j+1)/6-1,0,.043)
    w.body.wood.tri(c,p(x,h,.021),a,b)
    if(j%2===0&&j)rod(w.trim.wood,cream,p(x,h,.049),a,.012)
  }
  mould(w.trim.stone,drab,arch,[[0,.03],[0,.106],[.021,.151],[.101,.15],[.121,.026]],16)
}
