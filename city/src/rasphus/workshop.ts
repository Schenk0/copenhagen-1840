import {along,dist,type Frame} from '../geometry'
import {plankDoor,shifted,wall} from '../mason'
import {course} from '../moulding'
import {panel} from '../nikolaj/masonry'
import {elevation,type Works} from './building'
import {annagade,canal,depth,face,house,pt,south,width} from './site'
import {dormer,pitch,stack} from './tile'

function framed(w:Works,g:Frame,span:number,top:number,bays:number){
  const c=0x796149,b=w.main.wood
  const gap=span/bays
  for(let i=0;i<=bays;i++){
    const x=i===0?.077:i===bays?span-.077:i*gap
    b.box(c,g,x,top*.5,.014,.134,top-.438,.087)
  }
  for(const y of [.51,3.587,3.796,top-.25])b.box(c,g,span*.5,y,.023,span,.174,.107)
  for(const y of [2.77,6.171]){
    for(let i=0;i<bays;i++){
      const l=i*gap
      b.box(c,g,l+gap*.5,y,.013,gap,.114,.081)
    }
  }
}

// The low eaves and irregular openings west of the Frispinderi
// belong to a much older timber-framed range on the canal.
function oldHouses(w:Works){
  const [a,b]=house.east,g=house.garden,d=10.556
  const span=b-a,eave=6.874
  const rows=[
    {bottom:1.423,height:1.202,width:1.079,bars:true,palette:0x624b36},
    {bottom:4.549,height:1.441,width:1.139,bars:true,palette:0x67543f},
  ]
  elevation(w,canal,span,11,{start:a,eave,tone:0xceb184,
    rows,omit:(j,i)=>j===1?[5,6].includes(i):[3,9,10].includes(i),
    trim:0,plinth:false})
  const front=shifted(canal,a,0)
  framed(w,front,span,eave,11)
  const doors=shifted(front,0,.082)
  plankDoor(w.main,doors,span*3.5/11,1.083,.412,2.284,0x64503b)
  plankDoor(w.main,doors,span*10.5/11,1.04,.123,2.072,0x634932)
  const side=face(a,depth-d,a,depth)
  elevation(w,side,d,4,{eave,tone:0xbba78b,rows,trim:0})
  framed(w,side,d,eave,4)
  panel(w.main.get('render'),0xd6c6a9,side,[[0,eave],[d*.5,eave+4.574],[d,eave]])
  for(const u of [d*.241,d*.5,d*.76]){
    const h=u===d*.5?4.433:2.107
    w.main.wood.box(0x76513b,side,u,eave+h*.5,.013,.144,h,.103)
  }
  const inward=face(b,depth-d,a,depth-d)
  elevation(w,inward,span,11,{eave,tone:0xc3ac85,rows,id:144,trim:0})
  elevation(w,face(b,depth,b,depth-d),d,4,{eave,tone:0xb4a381,rows,id:151,trim:0})
  panel(w.main.get('render'),0xd6c6a9,face(b,depth,b,depth-d),[[0,eave],[d*.5,eave+4.574],[d,eave]])
  pitch(w,shifted(canal,0,.254),{x:a-.177,length:span+.367,depth:d+.508,eave,rise:4.633,tile:0xa36146})
  for(const u of [a+1.814,b-3.114])stack(w,canal,u,-d*.5,eave+4.71,0xcbab82,.771)
  dormer(w,canal,a+13.973,eave+.087,-.61,0x664630)

  // Low connecting wall and the small lean-to behind its wicket.
  const link=shifted(canal,b,0)
  const wide=g-b
  wall(w.main.get('render'),0xb7a27f,link,0,wide,-.048,4.142)
  wall(w.main.get('render'),0xac906a,link,0,wide,-.048,4.142,-.617)
  w.main.stone.box(0xa58c70,link,wide*.5,4.163,-.32,wide,.187,.865)
  plankDoor(w.main,link,wide*.713,.984,.115,2.1,0x70472e)
  const h=3.869
  w.main.get('render').box(0xb69267,link,wide*.43,h*.5,-3.124,wide*.78,h,5.51)
  pitch(w,link,{x:.233,length:wide*.853,depth:6.113,eave:h,rise:2.737,tile:0x99533f,hip:2.818})
}

function spinning(w:Works){
  const reach=width-house.garden,span=width-house.south[1],eave=6.754
  const cells=[
    {bottom:1.39,height:1.234,width:1.089,bars:true},
    {bottom:4.429,height:1.407,width:1.116,bars:true},
  ]
  const opts={eave,rows:cells,tone:0xcfba93,trim:0xb8a78d}
  elevation(w,canal,reach,5,{...opts,start:house.garden,omit:(j,i)=>j===0&&[1,3].includes(i)})
  elevation(w,annagade,depth,22,{...opts,id:201,omit:(j,i)=>j===0&&[8,11,15,16].includes(i)})
  elevation(w,south,span,18,{...opts,tone:0xbc976f,id:233,omit:(j,i)=>j===0&&i===12})
  elevation(w,face(house.garden,10.691,house.garden,depth),depth-10.691,17,opts)
  elevation(w,face(house.south[1],10.691,house.garden,10.691),span-reach,14,{...opts,id:267})
  elevation(w,face(house.south[1],0,house.south[1],10.691),10.691,3,opts)
  const long=shifted(annagade,0,.267),short=shifted(south,0,.267)
  pitch(w,long,{x:-.291,length:depth+.582,depth:reach+.534,eave,rise:5.278,hip:5.429,tile:0x985e45})
  pitch(w,short,{x:5.174,length:span-4.905,depth:11.225,eave:eave-.031,rise:4.922,hip:5.391})
  for(const u of [8.829,24.21,43.219,52.37])stack(w,annagade,u,-reach*.5,eave+5.517)
  for(const u of [16.412,36.597])stack(w,south,u,-5.511,eave+5.03)
  for(const u of [12.431,29.638,46.368])dormer(w,annagade,u,eave+.166,-.514)
  for(const u of [19.43,29.231,39.286])dormer(w,south,u,eave+.151,-.503)
  plankDoor(w.main,canal,house.garden+reach*1.5/5,1.157,.183,2.55,0x614736)
  plankDoor(w.main,annagade,8.5*depth/22,1.31,.221,2.555,0x6a4830)
  plankDoor(w.main,south,12.5*span/18,1.455,.151,2.379,0x67452d)
  course(w.main.stone,0x988675,annagade,0,depth,3.55,[[-.081,0],[-.08,.111],[.026,.111],[.085,.057],[.085,0]])
}

function mill(w:Works){
  const h=6.214
  const corners=[pt(20.78,21.726),pt(33.261,21.726),pt(33.261,36.236),pt(20.78,36.236)]
  for(const [i,a] of corners.entries()){
    const b=corners[(i+1)%corners.length]
    elevation(w,along(b,a),dist(a,b),5,{eave:h,rows:[{bottom:3.294,height:1.742,width:1.12,bars:true}],
      tone:0xa77952,kind:'red',trim:0xb29973,id:73+i*19})
  }
  const roof=face(20.52,21.47,20.52,36.4)
  pitch(w,roof,{x:0,length:15.039,depth:12.994,eave:h,rise:5.371,tile:0x875342,hip:5.931})
  stack(w,roof,7.438,-6.497,h+5.521,0xb79571)
}

export function workshops(w:Works){
  oldHouses(w)
  spinning(w)
  mill(w)
}
