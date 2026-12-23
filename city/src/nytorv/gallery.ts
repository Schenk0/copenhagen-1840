import {barrow} from '../carts'
import {resident} from '../crowd'
import {along,type P} from '../geometry'
import {type Chapel,cream} from '../latin/craft'
import {leaf} from '../latin/openings'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {turnings} from '../trinity/carving'
import {buildWing} from '../wing'
import {airing} from './courtyards'
import {house} from './houses'
import {brewery,hotel,posts,rooms,screen} from './innPlan'
import {hood} from './lights'
import {partyWall,yard} from './north'
import {frontage} from './parcel'
import {axis,pt} from './site'
import {board} from './trade'

const pine=0x795037,pale=0xe0cfa8,deep=0x514433
function veranda(w:Chapel){
  const {f,l}=frontage(rooms),p=f.pos
  buildWing(w,rooms,{front:{family:'render',colour:0xd9b481,sash:cream,wood:deep,
    bays:8,rows:[[.789,2.726],[4.346,6.359],[7.887,9.721]],door:[1,6],shutter:[0,3,7]},
    roof:{tile:0xa35737,high:10.392,rise:3.447,stacks:[.294,.871],hip:.059}},458)
  const deck=3.451
  for(const [k,x] of posts.entries()){
    if(k>0)for(let i=1;i<13;i++){
      const u=x-(x-posts[k-1])*i/13
      w.trim.wood.box(deep,f,u,deck+.48,1.817,.043,.975,.041)
    }
    w.body.wood.box(deep,f,x,1.847,1.817,.203,3.216,.188)
    w.body.wood.box(pine,f,x,deck-.191,.948,.166,.228,2.193)
    w.body.stone.box(0x89806d,f,x,.124,1.818,.334,.306,.316)
    w.trim.stone.box(0xab997b,f,x,.274,1.818,.357,.066,.379)
    w.trim.wood.box(0x8d7053,f,x,deck-.469,1.815,.336,.095,.284)
    w.trim.wood.box(0x453222,f,x,deck-.373,1.815,.42,.134,.295)
    for(const s of sides){
      if((!k&&s<0)||(k===6&&s>0))continue
      rod(w.trim.wood,pine,p(x,deck-.751,1.821),p(x+s*.638,deck-.183,1.821),.071,5)
    }
    w.body.wood.box(deep,f,x,deck+.534,1.817,.089,1.058,.084)
    const profile:P[]=[[.933,.079],[1.048,.071],[1.076,.038],[1.121,.064],[1.171,.051],[1.183,0]]
    turnings(w.trim.wood,pale,f,x,1.817,profile.map(([a,r])=>[a+deck,r]),7)
    if(k%2===1){
      rod(w.trim.iron,0x443630,p(x,2.823,1.851),p(x,2.823,2.126),.018)
      rod(w.trim.iron,0x443630,p(x,2.671,2.078),p(x,2.823,2.078),.019)
      dress(f)('lantern',x,2.281,2.078,.11,.843)
    }
  }
  w.body.wood.box(deep,f,l*.5,deck-.155,1.793,l,.249,.167)
  w.body.wood.box(0x6d4e36,f,l*.5,deck-.047,.933,l,.099,1.99)
  for(const h of [.113,.849,.941])w.trim.wood.box(h>.9?pale:deep,f,l*.5,deck+h,1.825,l,.064,.089)
  for(const x of [3.482,15.137])w.trim.stone.box(0xa49176,f,x,.089,.15,1.687,.179,.415)
  const put=dress(f)
  for(const i of [1,3,6]){
    const x=(i+.5)*l/8
    w.body.wood.box(0x342c23,f,x,deck+1.283,.042,1.452,2.581,.119)
    leaf(w,f,x,.121,deck+.022,1.159,2.449,deep,3)
    put('latch',x-.397,deck+1.027,.276)
    for(const s of sides)w.trim.wood.box(pale,f,x+s*.667,deck+1.261,.167,.143,2.523,.174)
    w.trim.wood.box(pale,f,x,deck+2.557,.189,1.552,.129,.228)
  }
  const guest=f.point(7.295,1.179),below=f.point(8.047,5.691)
  resident(guest,Math.atan2(below[0]-guest[0],below[1]-guest[1]),9,'watch',deck)
  for(const x of [2.469,10.415,11.496,16.524]){
    put('plantpot',x,deck,1.576,x*.21,1.237)
    put('sorrel',x,deck+.217,1.576,x*.71,1.58)
  }
}

function visitors(){
  const place=stand(axis),put=dress(axis)
  place('chest',-163.572,-45.452,-.35)
  place('sack',-162.344,-45.477,.017,.933)
  place('bundle',-162.905,-45.017,.54)
  place('case',-161.316,-46.031,.117)
  put('bundle',-161.332,.351,-46.014,.438,.859)
  const table=pt(-154.566,-47.128),cup=pt(-154.083,-47.973)
  place('table',-154.566,-47.128,.178)
  put('pitcher',-154.771,.801,-47.206,.148,1.13)
  put('coffeeCup',-154.286,.802,-47.276,-.456)
  put('rye',-154.511,.8,-46.964,.212,.726)
  place('stool',-155.553,-47.286,.434)
  resident(cup,Math.atan2(table[0]-cup[0],table[1]-cup[1])+.629,24,'watch')
  const maid=pt(-155.499,-48.367)
  resident(maid,Math.atan2(cup[0]-maid[0],cup[1]-maid[1])-.052,8,'talk')
  const [a,b]=screen.p,f=along(b,a),set=stand(f)
  barrow(f.point(4.713,1.261),Math.atan2(f.dz,f.dx)-.099,'cloth')
  set('cask',2.073,.828,.212,1.143)
  set('cask',3.117,.644,.926,.953)
  set('pail',1.398,1.293,-.31)
  set('cask',15.356,.941,.064)
  set('cask',15.844,1.528,.214,.848)
}

export function gallery(w:Chapel){
  const {f}=house(w,hotel,{
    id:7,bays:[{x:1.231,w:1.236},{x:3.377,w:1.369},{x:5.861,w:1.254},{x:9.426,w:1.364}],
    rows:[[1.128,3.238],[4.764,6.611],[7.984,9.742]],high:10.516,
    shade:0xd1a466,paint:0x4f4133,sash:0xe9e0ca,door:1,cellar:.656,
    gate:{spring:2.819,rise:1.321,paint:0x564633},roof:{tile:0x914631,rise:4.827,stacks:[.172,.811],hip:.066},
  })
  board(w,f,3.464,3.797,5.201,'GJÆSTGIVERGAARD',0x654130,.469)
  hood(w,f,3.377,6.819,1.836,.419)
  for(const u of [2.39,4.36])dress(f)('oil',u,2.911,.069,0,.81)
  veranda(w)
  partyWall(w,screen,3.759)
  yard(w,brewery,6,3,10.487,109,0xcfac75)
  const line=frontage(rooms).f
  airing(w,line.point(13.762,.136),line.point(13.113,11.461),6.829,5.857,.857,7)
  w.trim.wood.box(deep,line,13.119,3.017,11.478,.133,6.034,.151)
  visitors()
}
