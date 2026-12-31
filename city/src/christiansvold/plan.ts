import {type P,clamp} from '../geometry'
import type {District} from '../district'
import {pt,rect} from '../frelsers/site'
import {site} from '../christianshavn/site'
import {look,position} from '../gates/site'
import {windward} from '../defence/wind'
import {bomhusSite,bomhusView} from '../ravelin/plan'
import {portgadeSite,portgadeView} from '../portgade/plan'
import {roadPoint,outerEnd} from './crossing'
import {amager as f,bankLevel,cross,crown,depth,east,half,surface,west} from './site'
import {asylum,bake,caserne,engine,fortNames,guard,oilHouse,magazines,mills,rabe,sacks,stores,supports} from './works'

export const opening=2.081,spring=3.349,archRise=1.899,walkway=3.187
export const northRoad=[-83,0,66,72,78,84,89,outerEnd+5].map(d=>roadPoint(0,d))
export const traverse=[pt(...west.stroll(12)),pt(...west.stroll(0)),pt(...east.stroll(0)),pt(...east.stroll(12))]
const piers=[-1,1].map(s=>rect(f,opening*s,half*s,-depth,.23))
const near=([x,z]:P)=>Math.abs(x-f.x)<43&&Math.abs(z-f.z)<43

function level(p:P,y=0){
  if(near(p)&&y>3.74){
    const [x,n]=position(f,p)
    if(Math.abs(x)<half+.017&&Math.abs(n-cross)<walkway+.149)return crown
  }
  return bankLevel(p)
}
function limit(p:P,y:number,pad:number){
  if(!near(p)||y<3.74)return
  const [x,n]=position(f,p)
  if(Math.abs(x)>half+pad+.01||n>0||n< -depth)return
  const width=walkway-pad
  if(Math.abs(n-cross)>width&&Math.abs(x)>half)return f.point(Math.sign(x)*(half+pad),n)
  return f.point(x,cross+clamp(n-cross,-width,width))
}
function blocked(p:P,y:number){
  if(!near(p)){
    const h=bankLevel(p)
    if(h!==undefined&&y<h+.544)return true
    return
  }
  const [x,n]=position(f,p)
  if(Math.abs(x)>half+.178||n>.247||n< -depth-.237)return
  if(y<crown){
    const t=Math.min(1,Math.abs(x)/(opening-.141))
    return t>=1||y>spring-.11+archRise*Math.sqrt(1-t*t)
  }
  if(Math.abs(n-cross)>walkway&&y<crown+1.058)return true
  return n> -11.314||n< -depth+10.18
}
const millSites=mills.map(({name,at},i)=>{
  const g=windward(at)
  const base=i?[rect(g,-5.964,5.964,-5.964,5.964)]:[Array.from({length:8},(_,j)=>{
    const a=(j+.5)*Math.PI/4
    return g.point(6.361*Math.sin(a),6.361*Math.cos(a))
  })]
  return {name,x:g.x,z:g.z,omit:[],footprints:base}
})

function onWall(name:string,from:P,to:P,h:number,detail:string){
  return look(name,pt(...from),pt(...to),h,detail,surface(...from))
}

export const southWall:District={
  sites:[
    bomhusSite,portgadeSite,
    {name:'Amagerport',x:f.x,z:f.z,omit:[],footprints:[...piers,guard.p]},
    ...millSites,
    site('Dampmøllen',[279],[engine,bake,sacks]),
    site('Christianshavns Asyl',[254],[asylum]),
    site('Rabeshave',[203,204],rabe),
    site('Magasinet paa Kalvebod Bastion',[399],stores),
    site('Ulriks Bastion',[],[caserne]),
    site('Sofie Hedevigs Bastion',[397],[oilHouse]),
    ...magazines.map((r,i)=>site(fortNames[i]+' Bastion',[],[r],supports[i]))
  ],
  visits:[
    look('Amagerport',f.point(-4.36,-66.32),f.point(-1.15,-35.23),4.471,
      'The yellow house on the left belongs to the gatekeeper. The city collects duty on provisions further out on Amager.'),
    look('Amagerport · Stadsgraven',f.point(-.542,54.754),f.point(2.282,7.23),5.626,
      'Two bridges cross the moat. On the island between them the road turns to face the stone arch. Behind the tiled roof the spiral of the church rises above the fields of Amager.'),
    bomhusView,portgadeView,
    onWall('Lille Mølle',[14.4,-249.543],[-13.913,-209.061],16.383,
      'The white building with the high chimney is a steam mill. Since 1832 it has worked beside the windmill, grinding grain even on a still day.'),
    onWall('Breslaus Mølle',[-244.716,-144.404],[-283.061,-173.633],14.87,
      'On Elefantens Bastion the sails turn above a second wooden gallery. Andreas Christian Nissen has owned this mill since 1835.'),
    onWall('Enhorns Mølle',[-630.116,166.817],[-666.287,141.517],14.241,
      'A miller can work here above the roofs. Below this walk the road leads past the brewhouse of Rabeshave towards Langebro.'),
    onWall('Christianshavns Vold',[-615,139],[-590,110],7.41,
      'Follow the shade along the crest. The walk crosses the roof of Amagerport while horses and carts pass underneath.'),
    onWall('Panterens Bastion',[-497.243,-28.946],[-508.21,-57.696],5.054,
      'A low powder magazine stands in the hollow of the bastion. From the city its tiled roof scarcely shows above the earthworks.'),
    onWall('Frederiks Bastion',[1379.647,-91.049],[1407.691,-75.73],6.6,
      'Beyond the orange roofs of the older magazines stand two great powder houses from the 1740s. Count the heavy buttresses along the walls.'),
    onWall('Carls Bastion',[1132.193,-254.81],[1155.329,-276.296],5.054,
      'The two rose-coloured powder houses here and on Vilhelms Bastion date to the reign of Christian V. A royal shield hangs over each entrance.'),
    look('Rabeshave',pt(-546.335,151.803),pt(-577.998,162.748),3.637,
      'The old garden by the rampart now gives its name to a brewery. Behind the yard a mill stands well above the house tops.')
  ],
  passages:[northRoad,...[east,west].map(b=>[b.stroll(1),...b.avenue.slice(1)].map(p=>pt(...p)))],
  level,blocked,limit
}
