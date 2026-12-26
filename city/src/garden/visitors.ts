import type {Group} from 'three'
import {promenade} from '../company'
import {along,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides,Work} from '../mason'
import {dress} from '../models'
import {bench} from '../nikolaj/station'
import {rectangle,stand} from '../placement'
import {front,outline,pt} from '../rosenborg/site'
import {rotunda} from '../rosenborg/walks'
import {prop} from '../world'
import {gate,loge} from './site'

function refreshments(w:Work,g:Frame,rows:number){
  const put=dress(g),set=stand(g)
  for(let i=0;i<rows;i++){
    const u=i*3.072
    const n=i%2?.472:0
    set('table',u,n)
    put('tableLinen',u,.799,n,0,[.711,.816,.811])
    if(i===1){
      put('roseTray',u+.075,.818,n,.117,.872)
      put('coffeeCup',u-.448,.811,n,.098)
    }else{
      put('coffeeCup',u-.301,.816,n-.135,1.314)
      put('coffeeCup',u+.376,.818,n+.124,.616)
      put('basket',u,.811,n,1.232,.721)
      for(let j=0;j<4;j++)put('lemon',u+(j%2-.5)*.084,.899,n+Math.floor(j/2)*.059,j*1.019,.948)
    }
    set('empireChair',u+.139,n-.816,.071-i*.014)
    if(i)set('empireChair',u-.208,n+.756,2.944-i*.203)
    else onDuty(g.point(u+.173,n+.837),g.point(u+.176,n+.124),10,'browse')
    onDuty(g.point(u-.978,n+.126),g.point(u+.177,n+.341),i===0?2:i===1?8:24,i?'talk':'tend')
  }
  for(const s of sides){
    const x=s>0?rows*3.07-1.42:-2.174
    const v=-.581
    set('plantpot',x,v,.065,1.637)
    put('roseTray',x,.339,v,s,.79)
    for(let k=0;k<12;k++){
      const a=k*Math.PI/6
      const p=g.point(x+.122*Math.sin(a),v+.12*Math.cos(a))
      w.wood.post(0x6a7641,p,.361,.569+k*.012,.029,.008,5)
    }
  }
}

function seat(work:Work,g:Frame,width=2.561){
  bench(work,g,0,0,.013,width,0x59604a)
  for(const s of sides)work.wood.box(0x45513f,g,s*(width/2-.116),.679,-.154,.068,.608,.096)
  for(let i=0;i<3;i++)work.wood.box(0x66715c,g,0,.67+i*.134,-.197,width,.093,.069)
  prop(rectangle(g,0,0,width,.433))
}

const ring=(angle:number,r:number):P=>pt(rotunda[0]+r*Math.cos(angle),rotunda[1]+r*Math.sin(angle))
export function visitors(parent:Group){
  const w=new Work()
  // Keep the pergola and the refreshments to the sides of the view
  // through the trees. The columned front remains clear to walk into.
  const café=front(129.46,136.31,90)
  refreshments(w,café,2)
  refreshments(w,along(gate.point(229.11,9.047),gate.point(240,9.047)),4)
  for(const s of sides){
    for(let i=0;i<3;i++){
      const g=front(s>0?109.61:122.94,58+29.473*i+s*3,s>0?-90:90)
      seat(w,g)
      if(i!==1){
        onDuty(g.point(1.746,.652),g.point(2.167,1.373),s>0?2:6,'talk')
        onDuty(g.point(2.127,1.644),g.point(1.746,.752),i===2?10:17,'watch')
      }
    }
  }
  const school=front(106.162,136.995,-13)
  const set=stand(school)
  set('stool',0,0,.174,1.024)
  set('case',-.849,.083,.073,.761)
  dress(school)('books',-.807,.291,.071,.091)
  onDuty(school.point(0,0),loge.point(0,-.8),3,'draw')
  onDuty(school.point(-1.568,.433),school.point(-.094,.12),19,'watch')
  onDuty(school.point(-2.346,.761),school.point(-1.5,.345),8,'talk')
  onDuty(loge.point(4.847,3.187),loge.point(5.415,-.663),24,'watch')
  onDuty(loge.point(4.1,3.571),loge.point(4.837,3.17),5,'talk')
  const circle=Array.from({length:36},(_,i)=>ring(i*Math.PI/18,17.716))
  promenade(circle,95,[{at:4,clothes:[2,19]},{at:37,clothes:[10],pause:[45.3,4.52]},
    {at:52,clothes:[5,9]},{at:76,clothes:[8,17]},{at:95,clothes:[6]}])
  for(const [i,t]of [.632,2.23,3.672,5.439].entries()){
    const g=along(ring(t,13.418),ring(t+.045,13.418))
    seat(w,g,3.33)
    const p=g.point(2.13,-.32)
    onDuty(p,g.point(1.318,-1.012),i%2?7:2,'talk')
    onDuty(g.point(1.37,-.983),p,i===2?19:8,'watch')
    if(i===2)onDuty(g.point(2.094,-1.56),p,17,'tend')
  }
  const friends=outline([210,159],[226,166.87],[241,166.443],[251,160],[252,144],[252,124],[257,113],
    [266,99],[267,83],[266,46],[272,32],[288,19],[321,14],[331,7],[326,-11],[316,-49],[318,-84],
    [339,-94],[346,-102],[336,-99],[317,-101],[288,-110],[264,-113],[247,-100],[239,-72],[231,-31],
    [232,3],[219,53],[216,105],[217,146])
  promenade(friends,472,[{at:39,clothes:[7,19]},{at:82,clothes:[10]},{at:132,clothes:[2,17]},
    {at:203,clothes:[8,6]},{at:232,clothes:[5]},{at:286,clothes:[10,24]},
    {at:317,clothes:[2]},{at:366,clothes:[9,17]},{at:404,clothes:[6]}])
  // One circuit goes out of sight behind the pavilion and comes round
  // again along the rim of the pond, stopping short of the dipping stage.
  promenade(outline([77,163],[89,164],[116,164],[155,167],[179,169],[225,171],[251,173],
    [262,174],[265,163],[264,157],[252,160],[240,166],[212,163],[184,164],[159,161],
    [146,154],[134,148],[122,140],[114,134],[106,134.88],[99,141],[93,146],[76,155],[71,159]),322,
    [{at:17,clothes:[17]},{at:61,clothes:[3,10]},{at:126,clothes:[2,9]},
      {at:189,clothes:[19]},{at:218,clothes:[7,8]},{at:273,clothes:[10]},{at:339,clothes:[5,2]}])
  for(const [u,n,a]of [[84,131,-81],[137,145,-113],[224,146,-86],[244,75,86],
    [257,25,32],[285,9,-14],[293,-35,115],[209,-37,104],[183,-97,82],[118,-42,-95]]){
    const g=front(u,n,a)
    seat(w,g)
    if(u%2===0)onDuty(g.point(-1.896,.23),g.point(-1.213,4.174),u<200?9:5,'watch')
  }
  w.finish(parent,'Havens gæster',pt(206,46),267)
}
