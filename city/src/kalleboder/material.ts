import {pile} from '../gammelholm/layout'
import {store as stack} from '../gammelholm/timber'
import {timberHall,warehouse} from '../holmen/yard/houses'
import {face,house} from '../holmen/yard/plan'
import {sides} from '../mason'
import {dress} from '../models'
import {seal} from '../soelvgade/masonry'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {green,hoist,iron,ivory,ochre,quarters} from './masonry'
import {cabins,civil,foreman,sheds,south,store,timber,workshop} from './site'

export function civilYard(w:YardWork){
  const high=5.794
  quarters(w,civil,{bays:21,paint:0xc39965,high,rise:5.815,doors:[4,16],rearDoors:[2,8,13,16,19],
    sash:0x534c40,chimneys:[.114,.378,.679,.937],one:true,dormers:[4.893,12.631,40.324,48.91],ends:true})
  hoist(w,civil,high,6.627,3.415,0xc39965)
  const {f,w:span}=civil
  seal(w,f,span/2,4.829,.372,.832)
  for(const s of sides)dress(f)('lantern',span/2+s*2.983,2.978,.316,0,1.083)
  quarters(w,workshop,{bays:14,paint:0xc3a377,high:5.039,rise:4.901,doors:[1,3,10,12],
    rearDoors:[2,4,10,12],sash:green,chimneys:[.081,.243,.661,.96],one:true,ends:true,
    wall:'straw',dormers:[4,13,29,37]})
  for(const [i,h] of cabins.entries()){
    if(i===1||i===2)timberHall(w,h,i===1?4:3,3.77,3.179,0x80613f)
    else warehouse(w,h,{bays:i?3:6,eave:i?4.583:4.167,rise:2.956,hatches:i?[1]:[0,2,4],
      paint:i?0xc2a376:0xa47155,frame:i?0x675342:green,ends:true})
  }
}

function timberStore(w:YardWork){
  // The tall, narrow black frames are counted independently of the paired shutters.
  const h=house(timber.p[2],timber.p[3],timber.depth)
  warehouse(w,h,{bays:15,paint:0xd2ab74,hatches:[0,2,5,8,11,13],rise:4.091,
    eave:4.571,ends:true,frame:0x4a4b41,plaster:true})
  const tar=0x594334
  for(const j of [0,2]){
    const {w:width,f}=face(h,j),d=width/45
    for(let i=0;i<=45;i++){
      const x=d*i
      if(i%3===0)w.body.wood.box(tar,f,x,2.286,.167,.167,4.581,.163)
      else for(const y of [.44,3.976])w.body.wood.box(tar,f,x,y,.169,.146,y>3?.853:.926,.097)
      if(i%3===0&&i!==45){
        for(const s of sides){
          const u=x+(s<0?d*3:0)
          beam(w.trim.wood,tar,f.pos(u,2.221,.199),f.pos(u+s*.769,3.646,.193),.133,.138)
          beam(w.trim.wood,tar,f.pos(u,.316,.199),f.pos(u+s*.79,1.433,.198),.116,.122)
        }
      }
    }
    for(const y of [3.622,4.387])w.body.wood.box(tar,f,width/2,y,.182,width+.14,.147,.162)
  }
}

export function fortress(w:YardWork){
  quarters(w,foreman,{bays:9,paint:0xe1ccaa,high:8.327,rise:5.216,doors:[1,7],rearDoors:[2,6],
    sash:green,chimneys:[.148,.819],ends:true,dormers:[4.494,13.964,22.823]})
  quarters(w,store,{bays:28,paint:0xbb9764,high:7.866,rise:5.47,doors:[2,5,8,12,16,20,23,26],
    rearDoors:[1,3,6,9,12,15,17,21,24,26],sash:iron,wall:'straw',ends:true,
    chimneys:[.23,.713],dormers:[6,19,32,54,67,81]})
  hoist(w,store,7.866,5.861,3.62,ochre)
  for(const i of [1,3]){
    const {f,w:width}=face(store,i)
    w.body.stone.box(ivory,f,width/2,7.379,.162,width,.175,.365)
  }
  for(const h of sheds)timberHall(w,h,Math.round(h.w/4.15),4.043,3.877,0x735035)
  timberStore(w)
  const f=south(0,0)
  for(const cargo of [
    pile(f,70.441,-153.13,18.483,2.429,2.031),
    pile(f,72.112,-157.518,21.643,3.853,2.847,true),
    pile(f,67.739,-162.617,12.916,3.961,3.442),
    pile(f,76.919,-174.791,20.23,4.276,1.897,true),
    pile(f,67.869,-180.442,14.894,3.118,2.877),
    pile(south(115.091,158.442,-.299),0,0,15.872,2.517,2.319),
    pile(south(116.819,163.056,-.299),0,0,17.844,3.271,1.466,true)
  ]){
    stack(w,cargo)
    prop(cargo.bounds)
  }
}
