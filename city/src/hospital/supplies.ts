import type {Frame} from '../geometry'
import {brass,cream,type Chapel} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {rectangle} from '../placement'
import {sphere,turnings} from '../trinity/carving'
import {prop} from '../world'
import {bay,beds,turn,ward} from './site'

const buff=0xccae7f,umber=0x5e4936,oak=0x825c40,white=0xece7d3,blue=0x5d747a
const soot=0x393735

function jar({trim,fine}:Chapel,f:Frame,x:number,h:number,n:number,i:number){
  const c=[0xb39168,0x76513b,0x44645a,0x763e2e,0x445850][i%5]
  const at=f.point(x,n),height=h+.131+(i%3)*.033
  trim.iron.post(c,at,h,height,.054,.054,8)
  trim.iron.post(c,at,height,height+.047,.054,.023,8)
  trim.iron.post(c,at,height+.046,height+.078,.024,.024,8)
  fine.wood.post(buff,at,height+.078,height+.103,.019,.022,6)
  fine.get('whitewash').box(white,f,x,h+.078,n+.052,.067,.067,.009)
}

function linen(w:Chapel,f:Frame,pharmacy:boolean){
  const {body,trim,fine}=w
  const pine=pharmacy?0x564835:0x736047
  body.wood.box(pine,f,0,.531,.283,2.184,.992,.535)
  body.wood.box(umber,f,0,1.572,.048,2.114,1.376,.086)
  for(const s of sides){
    const u=s*.524
    body.wood.box(pine,f,s*1.023,1.642,.244,.092,1.227,.476)
    for(let i=0;i<3;i++){
      raised(trim.wood,oak,f,u,.227+i*.301,.55,.994,.278,.043,.022)
      sphere(fine.iron,brass,f,u,.227+i*.301,.626,.033)
    }
  }
  for(const [j,h] of [1.052,1.434,1.817,2.212].entries()){
    const depth=j===0?.735:j===3?.587:.472
    body.wood.box(j===0?buff:oak,f,0,h-.032,depth*.5,2.295,.066,depth)
    if(j===3)continue
    for(const a of [-1,0,1]){
      const x=a*.624
      if(pharmacy&&(a!==0||j!==0)){
        for(let i=0;i<3;i++)jar(w,f,x+.171*(i-1),h,.297+.014*i,i+j+a+2)
      }else{
        const count=3+(j+3+a)%3
        for(let i=0;i<count;i++){
          const z=.512+.026*Math.cos(j*2.7+a+i)
          trim.get('whitewash').box((i+a+j)%3?white:0xd9d3bb,f,x,h+.031+i*.061,.292,z,.057,.376)
          fine.get('whitewash').box(blue,f,x-z*.31,h+.031+i*.061,.481,.021,.057,.004)
        }
      }
    }
  }
  prop(rectangle(f,0,.358,2.248,.69))
}

function stove({body,trim}:Chapel,f:Frame){
  const u=f.point(0,.531)
  body.stone.box(0x756b62,f,0,.076,.577,.943,.081,1.09)
  for(const s of sides)for(const t of sides)trim.iron.post(soot,f.point(s*.202,.531+.197*t),.112,.31,.036,.051)
  turnings(body.iron,soot,f,0,.531,[
    [.272,.332],[.347,.362],[.385,.313],[.912,.313],[.926,.354],[.974,.354],[1.019,.303],
    [1.596,.302],[1.662,.327],[1.737,.295],[2.149,.294],[2.167,.333],[2.246,.258],
    [2.314,.159],[2.324,.212],[2.364,.177],[2.405,.067],[2.437,0]
  ],16)
  rod(trim.iron,soot,f.pos(0,1.875,.329),f.pos(0,1.875,-.136),.094,10)
  raised(trim.iron,0x4d4641,f,0,.651,.802,.388,.427,.071,.032)
  rod(trim.iron,brass,f.pos(-.118,.641,.91),f.pos(-.031,.641,.91),.018)
  for(const y of [.365,.96,1.681,2.208])trim.iron.post(0x967447,u,y,y+.024,y<1?.356:.334)
  sphere(trim.iron,brass,f,0,2.451,.531,.062)
  prop(rectangle(f,0,.522,.792,.831))
}

function rules({body,trim,fine}:Chapel,f:Frame){
  body.wood.box(umber,f,0,1.737,.036,.777,1.018,.079)
  trim.get('whitewash').box(0xebd8aa,f,0,1.737,.079,.702,.891,.021)
  lettering(fine.iron,soot,f,0,2.042,.093,'KOST',.061,.511)
  for(let i=0;i<12;i++){
    const width=i%4===3?.334:.566
    fine.get('chips').box(0x645448,f,(width-.566)/2,1.941-i*.048,.092,width,.008,.003)
  }
}

// Here the heated rooms give way to a narrow wash room and a place
// for the resident attendant to rest and keep her belongings.
export function supplies(w:Chapel,s:number){
  const facing=(u:number,n:number,t:number)=>turn(ward,u*s,n,0,t*s)
  linen(w,facing(bay*1.5-.151,-3.721,1),s>0)
  linen(w,facing(42.414,-3.831,1),false)
  rules(w,facing(42.435,.514,1))
  rules(w,facing(1.5*bay-.161,2.699,1))
  rules(w,facing(5.5*bay+.164,-2.61,-1))
  for(const t of sides)stove(w,facing(5.5*bay-.151,2.656*t,1))
  for(const {x,f,index} of beds){
    if(x*s<=0||index%3===0)continue
    const n=1.319
    w.body.wood.box(oak,f,-.894,.722,n,.489,.048,.431)
    w.trim.wood.box(umber,f,-.894,.252,n,.387,.059,.391)
    for(const a of sides)for(const b of sides)w.trim.wood.box(oak,f,-.894+a*.181,.375,n+b*.162,.038,.679,.035)
    if(index%2===1){
      jar(w,f,-.802,.746,n-.074,index)
      w.trim.get('whitewash').post(cream,f.point(-.972,n+.061),.746,.849,.054,.06,8)
    }else{
      w.trim.get('whitewash').post(white,f.point(-.879,n),.746,.848,.073,.15,9)
      w.trim.iron.post(0x645640,f.point(-.879,n),.849,.853,.128,.129,9)
    }
    prop(rectangle(f,-.894,n,.478,.421))
  }
}

export const desk=turn(ward,3.376,3.84,0,-1)
export function register({body,trim}:Chapel){
  body.wood.box(oak,desk,0,.907,-.292,2.304,.106,.603)
  body.wood.box(umber,desk,0,.96,-.291,2.372,.094,.711)
  for(const s of sides)for(const t of sides){
    const x=s*1.018,n=-.284+t*.214
    body.wood.box(umber,desk,x,.497,n,.084,.945,.091)
    trim.wood.post(buff,desk.point(x,n),.124,.197,.068,.061)
  }
  body.wood.box(oak,desk,0,.631,.011,2.243,.466,.054)
  for(const n of [-.744,0,.744])raised(trim.wood,umber,desk,n,.621,.043,.628,.362,.033,.016)
  prop(rectangle(desk,0,-.291,2.366,.685))
}
