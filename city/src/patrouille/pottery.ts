import type {Group} from 'three'
import {setting} from '../backyards/tradesFixtures'
import {potter} from '../backyards/tradesMud'
import {barrow} from '../carts'
import {promenade} from '../company'
import {axis,face,path,pt} from '../frelsers/site'
import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {project} from '../kastellet/buildings'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'

const pine=0x9b7856,oak=0x705038,tar=0x4f3729,ivory=0xebe4d4,blue=0x4f7288
const {cos,sin,PI}=Math

function bowl(w:YardWork,g:Frame,x:number,h:number,n:number,k:number){
  const b=w.trim.get('chips')
  turnings(b,ivory,g,x,n,[[h,.091*k],[h+.052*k,.109*k],[h+.076*k,.162*k],
    [h+.164*k,.227*k],[h+.168*k,.212*k],[h+.092*k,.123*k],[h+.06*k,.043*k],[h+.058*k,0]],18)
  turnings(b,blue,g,x,n,[[h+.144*k,.215*k],[h+.155*k,.224*k]],18)
  for(let i=0;i<8;i++){
    const a=PI*i/4
    const at=(t:number,d:number,r:number)=>g.pos(x+k*r*cos(a+t),h+k*d,n+k*r*sin(a+t))
    b.tri(blue,at(0,.068,.151),at(.128,.128,.203),at(-.048,.128,.203))
  }
}

function yard(w:YardWork){
  const {body,trim}=w
  const g=face(28.423,-116.614,28.423,-111.52),p=g.pos
  potter(setting(body,g,1349))
  // Light through a narrow gap beneath a lean-to against the gable.
  const posts=[-.707,6.148]
  for(const x of posts){
    body.wood.box(oak,g,x,1.336,.168,.201,2.714,.191)
    body.stone.box(0x918275,g,x,.21,.168,.287,.39,.273)
    beam(body.wood,oak,p(x,2.074,.167),p(x+(x<0?.716:-.716),2.646,.173),.137,.128)
    beam(body.wood,tar,p(x,2.077,.128),p(x,2.738,-.762),.116,.134)
    beam(body.wood,oak,p(x,2.616,.437),p(x,3.396,-4.47),.17,.166)
    prop(rectangle(g,x,.166,.251,.253))
  }
  body.wood.box(tar,g,2.727,2.605,.146,7.526,.186,.165)
  for(let j=0;j<5;j++){
    const x=-.814+j*1.824
    beam(body.wood,pine,p(x,2.733,.672),p(x,3.561,-4.44),.13,.124)
  }
  body.roof.quad(0x9b4b34,p(-1.013,2.752,.826),p(-1.013,3.641,-4.468),
    p(6.455,3.641,-4.468),p(6.455,2.752,.826),3.637,2.479)
  body.wood.box(oak,g,2.721,2.721,.841,7.554,.144,.097)
  for(const x of [-.711,6.155])for(let i=0;i<10;i++){
    const u=-4.237+i*.242
    body.wood.box(i%3?pine:oak,g,x,1.507,u,.088,2.823,.226)
  }
  for(const x of posts)prop(rectangle(g,x,-3.161,.123,2.372))
  // Stock on two open-sided racks, with a clear way to the workshop door.
  for(const center of [37.47,50.295]){
    const f=face(center,-107.582,center+5,-107.582)
    const put=dress(f)
    for(const s of sides){
      for(const n of [-.345,.345])body.wood.box(oak,f,1.642*s,.909,n,.109,1.866,.104)
      beam(trim.wood,pine,f.pos(1.642*s,.189,-.39),f.pos(-1.642*s,1.779,-.39),.057,.06)
    }
    for(let i=0;i<3;i++){
      const y=.378+i*.553
      body.wood.box(pine,f,0,y-.029,0,3.454,.066,.757)
      body.wood.box(oak,f,0,y-.096,.303,3.43,.101,.101)
      for(let j=0;j<5;j++){
        const x=(j-2.1)*.612
        if(i===1||j===3){
          bowl(w,f,x,y,.048,j===3?1.13:.906)
          if(j<3)bowl(w,f,x,y+.066,.048,1.024)
        }else put(i?'pitcher':'saucers',x,y,.046,i+j+.231,1.137,0,0,i===2?0xc2d6d7:0xfff8ea)
      }
    }
    prop(rectangle(f,0,0,3.51,.786))
  }
  const set=stand(axis),put=dress(axis)
  set('tub',27.993,-108.394,.593,1.219)
  set('waterPail',27.251,-108.773,.878)
  set('pail',28.79,-108.594)
  set('sack',29.363,-108.747,.183)
  set('sack',29.69,-109.214,.671)
  set('cask',32.175,-108.223,.762)
  set('cask',31.566,-107.764,.154,.834)
  const plaster=w.trim.get('chips')
  plaster.post(0xb19a83,pt(27.994,-108.398),.183,.327,.282,.346,12)
  put('ladle',27.917,.342,-108.392,-.256)
  onDuty(pt(27.716,-107.653),pt(28.047,-108.221),3,'stoop')
  onDuty(pt(29.126,-107.719),pt(27.814,-108.282),8,'talk')
  onDuty(pt(39.276,-106.553),pt(37.268,-107.401),3,'browse')
  onDuty(pt(38.409,-105.922),pt(39.116,-106.42),6,'talk')
  const wagon=face(33.215,-102.81,30.763,-98.387)
  barrow(wagon.point(0,0),Math.atan2(wagon.dz,wagon.dx),'empty')
  for(const s of sides){
    dress(wagon)('case',0,.721,s*.24)
    bowl(w,wagon,s*.193,1.069,s*.254,.914)
  }
  const rng=random(82745)
  for(let i=0;i<40;i++){
    const x=rng()*.831-.419,n=rng()-.5
    rod(trim.wood,0xcaad72,wagon.pos(x,1.083,n),wagon.pos(x+.127,1.119+.131*rng(),n+.161),.011,4)
  }
  onDuty(wagon.point(-.218,1.469),wagon.point(-.017,0),11,'tend')
  onDuty(wagon.point(.092,-1.271),wagon.point(-.297,0),7,'talk')
  const station=face(54.686,-99.691,59,-99.823)
  for(const s of sides){
    const x=1.521*s
    body.wood.box(tar,station,x,1.153,0,.203,2.322,.207)
    prop(rectangle(station,x,0,.264,.284))
    beam(body.wood,oak,station.pos(x,1.327,0),station.pos(x*.52,2.187,0),.128,.134)
  }
  body.wood.box(oak,station,0,2.2,0,3.725,.147,.194)
  ring(trim.wood,tar,station,0,2.039,.131,.147,.044)
  rod(trim.wood,0xb09264,station.pos(.137,2.053,.166),station.pos(.133,.386,.134),.024)
  rod(trim.wood,0xb09264,station.pos(-.142,2.06,.166),station.pos(-.364,1.302,.425),.024)
  turnings(body.wood,oak,station,0,0,[[.036,1.019],[.57,1.05],[.57,.984],[.071,.951]],27)
  for(const y of [.178,.471])turnings(trim.iron,0x443b34,station,0,0,[[y,1.05],[y+.048,1.052]],27)
  body.get('chips').post(0xb2a58e,station.point(0,0),.164,.413,.964,.977,26)
  prop(rectangle(station,0,0,1.991,1.981))
  onDuty(station.point(0,1.437),station.point(-.399,.377),8,'tend')
  for(let i=0;i<5;i++)stand(station)('sack',2.241+i*.571,sin(i)*.451,i,1.137)
  promenade(path([22.37,-91.23],[24.03,-102.326],[25.217,-112.173],[28.116,-120.063],
    [42.811,-123.644],[56.523,-121.513],[60.644,-112.744],[58.11,-105.03],[49.773,-103.493],
    [39.34,-100.132],[30.944,-95.715],[25,-89.213]),97,[
    {at:21,clothes:[3]},{at:68,clothes:[11,8],pause:[76,7]}])
}

export function pottery(parent:Group){
  project(parent,'Ler og Porcellain ved Volden',pt(38,-108),yard,162)
}
