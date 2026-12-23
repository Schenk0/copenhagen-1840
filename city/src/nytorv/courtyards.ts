import {resident} from '../crowd'
import {along,dist,type P} from '../geometry'
import {type Chapel,cream,cutArch} from '../latin/craft'
import {cornice,sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pitched} from '../pitched'
import {stand} from '../placement'
import {runoff} from '../traffic'
import {stringCourse} from './houses'
import {door,windows} from './lights'
import {bachmannRear} from './northPlan'
import {frontage} from './parcel'
import {axis,pt} from './site'

function backhouse(w:Chapel){
  // The added storey was scarcely a year old in June 1840. Two coach
  // doors with arched lights face the court, beneath the rented rooms.
  const {f,l}=frontage(bachmannRear),p=bachmannRear.p
  const side=w.body.get('render')
  const colour=0xc39d62,repaired=0xe0c482,top=14.021
  const spring=2.467,r=1.169
  let a=0
  for(const x of [8.387,14.691]){
    wall(side,colour,f,a,x-r,-.067,4.619)
    cutArch(side,colour,f,x,-.068,r,spring,4.619,0,-.309)
    door(w,f,x,.064,r,spring,0x444537)
    for(const s of sides){
      const u=x+s*(r+.166)
      w.trim.stone.box(0x95836f,f,u,.36,.076,.412,.721,.558)
      w.trim.stone.box(0xb09777,f,u,.724,.129,.428,.133,.493)
    }
    a=x+r
  }
  wall(side,colour,f,a,l,-.071,4.619)
  const xs=[1.761,5.235,8.387,11.541,14.691]
  for(const [i,y] of [4.619,7.993,11.197].entries()){
    const shade=i===2?repaired:colour
    const h=i===2?1.683:1.946
    windows(w,f,0,l,xs,y,h,1.355,i*5+23,'court',shade)
    wall(side,shade,f,0,l,y+h,[7.993,10.474,top][i])
  }
  wall(side,repaired,f,0,l,10.474,11.197)
  for(const y of [4.081,10.475])stringCourse(w,f,0,l,y,cream)
  cornice(w.body,f,l,top,cream,false)
  for(let i=1;i<=3;i++){
    const a=p[i],b=p[(i+1)%4]
    wall(side,colour,along(a,b),0,dist(a,b),-.054,top)
  }
  const stack=pitched(w.body,p,top,3.728,0x974537,.113)
  for(const u of [.249,.692])stack(u)
  dress(f)('oil',11.482,3.01,.026)
  w.trim.drain(f,l,8.387,132)
}

export function airing(w:Chapel,a:P,b:P,high:number,end:number,sag:number,count:number){
  const f=along(a,b),len=dist(a,b),put=dress(f)
  const y=(u:number)=>high+(end-high)*u/len-sag*Math.sin(Math.PI*u/len)
  const p=(u:number)=>f.pos(u,y(u),0)
  for(let i=0;i<24;i++)rod(w.trim.wood,0x634f38,p(len*i/24),p(len*(i+1)/24),.012,5)
  const colours=[0xece2cf,0xfffcf4,0xc0cfcb,0xe3c7b6,0xfff9f1,0xece5ce]
  const step=Math.min(len/(count+.435),1.585)
  for(let i=0;i<count;i++){
    const u=len*.5+(i-(count-1)*.5)*step+(i%2?.057:-.023)
    const a=Math.atan2(y(u+.5)-y(u-.5),1)
    const broad=i%3!==1
    put(broad?'sheet':'towel',u,y(u),0,0,[.688*step,1.332+i%3*.185,1.258],0,a,colours[i%6])
    for(const s of sides){
      const k=u+s*(broad?.348:.218)*step
      w.fine.wood.box(0xb48d5f,f,k,y(k),0,.032,.144,.034)
    }
  }
}

function washday(w:Chapel){
  const set=stand(axis),put=dress(axis)
  // Two lengths of rope span the narrow court over the open way.
  for(const [x,z] of [[-165.614,-163.906],[-174.957,-175.819]]){
    const high=4.172
    airing(w,pt(x,-4.055),pt(z,-11.401),5.654,high,.601,5)
    w.trim.wood.box(0x825c3f,axis,z,high*.5,-11.36,.137,high+.328,.125)
  }
  set('washTub',-171.749,-9.957,-.212,1.211)
  set('waterPail',-172.688,-9.753,.717)
  put('pail',-171.756,.178,-9.967,.663)
  set('cask',-169.318,-5.274,.137,.829)
  set('tub',-170.016,-5.101,-.47,.878)
  set('broom',-172.121,-4.812,.017,.879)
  set('case',-153.082,-5.025,.194,1.122)
  put('case',-153.039,.391,-5.004,.081,.886)
  put('bundle',-153.014,.701,-4.957,-.013,.766)
  set('sack',-154.106,-5.324,.11,.876)
  set('plantpot',-179.551,-5.345,-.173,1.441)
  const p=pt(-171.235,-8.887),q=pt(-171.75,-9.95)
  resident(p,Math.atan2(q[0]-p[0],q[1]-p[1]),14,'stoop')
  runoff([pt(-171.432,-10.158),pt(-171.163,-9.736),pt(-170.636,-9.357),pt(-169.126,-8.685)])
}

function delivery(){
  const set=stand(axis),put=dress(axis)
  set('cask',-171.169,-31.71,.271,1.086)
  set('cask',-171.323,-32.608,-.376,.942)
  set('cask',-170.485,-32.303,.348,.812)
  put('pail',-171.157,.943,-31.759,.013,.745)
  set('case',-153.262,-36.6,-.089)
  set('sack',-152.401,-36.986,.046)
  set('bundle',-152.276,-36.422,-.268)
  set('plantpot',-159.134,-27.56,.117,1.043)
  set('plantpot',-162.537,-27.58,.117,1.249)
  const a=pt(-158.774,-28.837),b=pt(-157.988,-29.712)
  resident(a,Math.atan2(b[0]-a[0],b[1]-a[1]),8,'talk')
  resident(b,Math.atan2(a[0]-b[0],a[1]-b[1])+.232,24,'watch')
  set('chest',-150.639,14.667,.144,.926)
  set('cask',-151.631,14.789,-.263,.836)
  put('pot',-151.62,.729,14.778,.403,.819)
  set('case',-151.224,10.574,-.082,.971)
  put('saw',-151.217,.343,10.59,.066)
  set('broom',-150.219,12.475,-.292,.943)
}

export function courtyards(w:Chapel){
  backhouse(w)
  washday(w)
  delivery()
}
