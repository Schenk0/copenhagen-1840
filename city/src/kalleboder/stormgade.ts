import {face} from '../holmen/yard/plan'
import {office,warehouse} from '../holmen/yard/houses'
import {sides} from '../mason'
import {dress} from '../models'
import {pediment} from '../palace/masonry'
import {pitched} from '../pitched'
import {statue} from '../rosenborg/crest'
import {attics} from '../soelvgade/masonry'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {dark,entry,finial,frontage,green,iron,ivory,ochre,pier,quarters,rose,stone,tile} from './masonry'
import {assembly,cabinet,dependencies,eastCabinet,greenhouses,meetingHouses,natural,sisters,westCabinet,widow} from './site'

function convent(w:YardWork){
  const high=12.78,rows:[number,number][]=[[1.249,2.656],[5.551,2.719],[9.682,2.044]]
  const {f,w:span}=widow
  for(let j=0;j<4;j++){
    const side=face(widow,j)
    frontage(w,widow,j,{count:j%2?3:18,high,paint:0xc2aa87,rows,sash:0xe6ddc8,cap:0xd9c298})
    w.body.stone.box(0xd1b995,side.f,side.w*.5,4.677,.035,side.w,.211,.125)
  }
  entry(w,widow)
  const put=dress(f)
  for(const s of sides){
    const x=span/2+s*span/6
    pier(w,f,x,1.121,high,.343,0xb59b75)
    for(let i=0;i<6;i++){
      const u=x+s*(i+.5)*span/18
      w.body.stone.box(0xb9a382,f,u,11.876,.068,1.647,.163,.152)
    }
    const u=span/2+s*2.01
    put('lantern',u,2.767,.303,0,.974)
    sphere(w.trim.stone,stone,f,u,4.693,.221,.157)
  }
  put('festoon',span/2,4.784,.261,0,.735)
  const chimney=pitched(w.body,widow.p,high,5.01,0xb55231,.393)
  for(const u of [.071,.366,.632,.929])chimney(u)
  quarters(w,sisters,{bays:13,high:7.184,paint:0xcaaa7d,wall:'straw',doors:[2,8],dormers:[4,13,23,31],sash:green})
  office(w,greenhouses[0],{bays:7,one:true,door:3,wood:true,eave:3.74,rise:3.01,paint:0xbba175,chimney:[.262]})
  quarters(w,greenhouses[1],{bays:11,one:true,high:4.7,paint:rose,wall:'red',doors:[2,7],chimneys:[.141,.879]})
}

function museum(w:YardWork){
  const {body,trim}=w
  const {f,w:span}=cabinet
  const high=13.146,rows:[number,number][]=[[1.384,2.552],[5.694,3.376],[10.49,1.683]]
  const cap=0xd4c09a
  for(let j=0;j<4;j++){
    frontage(w,cabinet,j,{high,rows,count:j%2?4:13,paint:0xbb9e77,sash:0xcfac6a,
      grand:!j,cap})
    const s=face(cabinet,j)
    body.stone.box(cap,s.f,s.w/2,4.761,.084,s.w,.306,.279)
    body.stone.box(cap,s.f,s.w/2,9.697,.036,s.w,.153,.207)
  }
  entry(w,cabinet,3.11,.872,false,0x95602e)
  const sculpture={body,detail:trim,relief:trim}
  for(const s of sides){
    for(let j=0;j<3;j++){
      const x=span*(.5+s*(2.5+j)/13)
      pier(w,f,x,4.841,high,.491,cap)
      body.stone.box(0xb5a180,f,x,high+.527,.122,.928,.931,.826)
      statue(sculpture,f,x,high+.994,.105,1.941)
      dress(f)('festoon',x,9.741,.272,0,.519)
    }
    for(let i=0;i<5;i++){
      const x=span/2+s*span*(2+i)/13
      trim.stone.box(0xbfa478,f,x,4.232,.119,1.694,.227,.258)
      trim.stone.box(cap,f,x,9.951,.177,1.832,.085,.38)
    }
    finial(w,f,span*(.5+s*.476),high+.414,.074)
    dress(f)('lantern',span/2+s*2.586,2.802,.242,0,1.092)
  }
  body.stone.box(cap,f,span/2,high+.412,.047,span+.211,.646,.693)
  body.stone.box(0xb09d82,f,span/2,high+.688,.128,span+.299,.236,.721)
  pediment(w,f,span/2,high+.591,10.461,2.666,3.514,cap)
  dress(f)('festoon',span/2,high+1.191,.238,0,1.312)
  attics(w,cabinet,high,6.17,4.138,4,true,0x4c4946,[span/2])
  quarters(w,westCabinet,{bays:13,doors:[7,10],high:7.276,paint:0xc0ad8e,dormers:[5,16,23],sash:dark})
  quarters(w,eastCabinet,{bays:12,doors:[1,8],high:8.826,paint:0xc8a264,dormers:[5,18,26,32],sash:ivory})
  office(w,natural,{paint:0xd6c495,bays:11,door:5,eave:8.18,rise:4.46,roof:0x834234,chimney:[.185,.811]})
  for(const [j,h] of dependencies.entries()){
    if(j%3===0)warehouse(w,h,{bays:Math.max(3,Math.floor(h.w/3.15)),eave:4.812,rise:3.451,
      paint:0xc6a179,frame:green,ends:true,hatches:[1,3]})
    else office(w,h,{bays:Math.round(h.w/3.117),door:2,eave:j%2?7.894:4.267,rise:3.286,one:j%2===0,
      paint:[0xc4a16d,0xc0ae94,0x9d553d][j%3],wood:j%2===0,chimney:[.21,.784]})
  }
}

export function stormgade(w:YardWork){
  convent(w)
  museum(w)
}

export function passageHouse(w:YardWork){
  quarters(w,assembly,{bays:5,high:8.741,paint:0xa89783,doors:[],sash:0xdbcdb5,chimneys:[.173],dormers:[5.594]})
  w.body.stone.box(0xc0b29c,assembly.f,assembly.w*.5,4.133,.118,5.923,.236,.283)
  for(const s of sides)dress(assembly.f)('lantern',assembly.w*.5+s*2.106,2.373,.287,0,.911)
  for(const [i,h] of meetingHouses.entries()){
    if(i===2||i===5){
      quarters(w,h,{bays:i===2?11:15,high:i===2?7.421:8.124,doors:[1,10],paint:i===2?0xb5876b:0xc8b182,
        dormers:i===2?[4,11,26]:[4,14,22,32,40],wall:'straw'})
    }else if(i===3)warehouse(w,h,{eave:3.836,rise:2.182,bays:3,paint:0xcbb68e,hatches:[1],frame:iron})
    else office(w,h,{bays:i===4?8:5,door:2,backdoor:2,eave:i?4.186:7.486,rise:2.927,one:!!i,
      wood:i===4,paint:i===1?ochre:0xc5ac87,roof:tile})
  }
}
