import {garment,curtain} from './marketDrapery'
import {stand as flowerStall} from './produce'
import {resident} from './crowd'
import {flowerSeat,stallAngle} from './posy'
import {type Batch,frame,type Frame} from './geometry'
import {dress,dimensions} from './models'
import {rectangle,stand} from './placement'
import {prop} from './world'
import {counter} from './display'
import {shutter} from './marketWood'
import {rod} from './moulding'
import type {MarketCloth} from './marketCloth'

// Klæstrup's view of the trading booths shows small sellers in the open
// ends of the sheds and goods on both the street and the counter.
type Visit=[u:number,n:number,outfit:number,turn:number,action:'talk'|'browse'|'seePicture']
const customers:Partial<Record<number,Visit[]>>={
  0:[[-.665,.765,9,.621,'seePicture']],
  2:[[-.662,.91,6,-.36,'talk']],
  6:[[.322,.737,4,.078,'browse']],
  9:[[-.83,.747,8,.078,'browse']],
  10:[[.67,.91,7,.311,'talk']],
  15:[[.108,.83,11,.16,'talk']],
  21:[[-.609,.81,9,.136,'browse']],
  22:[[-.461,.732,3,.145,'browse']],
  23:[[-.569,.87,7,.239,'talk']],
  24:[[.672,.741,6,-.14,'browse']],
  25:[[-.476,.809,10,.15,'browse'],[.802,1.081,5,.47,'talk']],
}

type Work={boards:Batch;wood:Batch;iron:Batch;cloth:MarketCloth;shadows:Batch}
export function visitors(id:number,f:Frame,end:number,front:number,eaves:number,work:Work){
  const {boards,wood,iron,cloth,shadows}=work
  const turn=-Math.atan2(f.dz,f.dx)
  for(const [x,n,outfit,angle,action] of customers[id]??[]){
    resident(f.point(x,front+n),turn+angle,outfit,action)
  }

  const lower=counter(shadows,f,1.043,-front+.222)
  const upper=counter(shadows,f,1.617,-front+.181)
  const onGround=stand(f)
  const article=dress(f)
  if(id===26||id===23||id===9){
    upper('eggs',.238,.01,.111,.803)
    lower(id===23?'leeks':'roots',-.029,.009,-.058,.923)
    upper('pitcher',-.124,.038,-.419,1.2)
    if(id===26){
      cloth.throw(f,.512,.912,front+.056,1.391,.564,0)
      onGround('stand',-1.52,front+.627,.181,1.131)
      article('greens',-1.52,.547,front+.627,.373,1.087)
      onGround('potatoes',-.978,front+.626,-.252,.915)
    }else if(id===9){
      cloth.throw(f,.831,.911,front+.056,1.172,.477,3)
      onGround('stand',1.359,front+.592,-.174)
      article('asparagus',1.359,.483,front+.592,.217,1.053)
    }
  }else if(id===0||id===2||id===24){
    upper('books',-.286,-.013,.126,1.137)
    lower('candles',-.26,.065,.258,1.329)
    lower('pitcher',.105,-.027,-.316,1.44)
    upper('ewer',.089,-.081,-.218,1.243)
    upper('flagon',.268,.038,.212)
  }else if(id===25||id===22){
    upper('bowl',-.193,.007,.121)
    lower('block',.171,.051,-.257,.87)
    article('bacon',.133,1.225,-front+.274,.133)
    for(const s of [-1,1]){
      article('links',s*1.697,eaves-.091-dimensions.links[1]*.901,front-.152,.3*s,.901)
    }
  }
  const g=frame(f.point(end,0),-f.dz,f.dx)
  const side=turn-Math.PI/2
  const put=dress(g), set=stand(g)
  if(id===0||id===15){
    for(const s of [-1,1]){
      const arm=s*(front-.154)
      rod(iron,0x463728,g.pos(arm,eaves-.194,0),g.pos(arm,eaves-.194,.34),.018)
    }
    rod(wood,0x633f27,g.pos(-front+.052,eaves-.194,.318),g.pos(front-.052,eaves-.194,.318),.024)
  }
  if(id===15){
    prop(rectangle(g,0,.191,front*2-.061,.391))
    garment(cloth,wood,iron,g,-.81,eaves-.212,.331,4,.919)
    garment(cloth,wood,iron,g,-.273,eaves-.212,.331,2,.831)
    garment(cloth,wood,iron,g,.221,eaves-.212,.331,3,.917)
    cloth.hanging(g,.817,eaves-.212,.33,.559,1.423,1)
  }
  if(id===24||id===1||id===21||id===2){
    const x=(id===24||id===2?-1:1)*(end-.302)
    rod(iron,0x514539,f.pos(x,eaves-.253,front),f.pos(x,eaves-.253,front+.534),.024)
    if(id===1)cloth.hanging(f,x,eaves-.269,front+.296,.48,.835,id+2)
    else {
      prop(rectangle(f,x,front+.389,.491,.27))
      garment(cloth,wood,iron,f,x,eaves-.26,front+.483,id===2?0:id===24?4:2,.914)
    }
  }
  if(id===26||id===23){
    wood.box(0x46342a,g,0,eaves-.053,.019,front*2+.14,.148,.131)
    cloth.awning(wood,iron,g,0,front*2,eaves,100+id)
  }
  if(id===26){
    // Leave this gable open. Its seller occupies the short end while the
    // main counter and the other worker face the aisle to the east.
    set('trestle',.14,-.27,.27,.998)
    resident(g.point(.14,-.27),side+Math.PI+.27,16,'sell')
    set('stand',-.741,.101,.23,1.06)
    put('greens',-.741,.512,.101,-.518,.89)
    set('wicker',.74,-.133,.538)
    set('stand',.803,.36,-.251,.897)
    put('asparagus',.803,.432,.36,-.034,.971)
    set('potatoes',.127,.534,.186,.886)
    set('eggs',-.516,.719,.141,.954)
    put('leeks',.689,.037,.81,-.107,.826)
    put('braid',-.844,eaves-.684,.067,-.124,.908)
    put('braid',-.65,eaves-.736,.058,.201,.999)
    put('braid',.851,eaves-.644,.068,.51,.851)
    resident(g.point(.435,1.217),side+.137,7,'talk')
  }else if(id===23){
    set('wicker',-.331,.348,.171)
    set('case',-.289,-.219,.018)
    put('greens',-.336,.351,-.216,.463,1.121)
    set('stand',-.973,.329,.314,.872)
    put('asparagus',-.973,.429,.329,-.076,.923)
    set('potatoes',.361,-.341,.378)
    put('braid',-.772,eaves-.69,.064,.148,.944)
    put('braid',.882,eaves-.693,.053,-.073,.964)
    put('braid',.677,eaves-.655,.066,.381,.871)
    set('stand',.517,.383,-.235,.843)
    put('greens',.517,.407,.383,.146,.986)
    set('wicker',.403,1.056,.437,.962)
    resident(g.point(-.31,1.043),side+.094,18,'stoop')
  }else if(id===25){
    const w=front*2
    prop(rectangle(g,0,.18,w-.284,.366))
    wood.box(0x543b24,g,0,eaves-.082,.012,w+.122,.129,.135)
    for(const sign of [-1,1]){
      const x=sign*(front-.153)
      boards.quad(0x854633,g.pos(x-.151,.066,.0),g.pos(x-.151,eaves,.0),
        g.pos(x+.151,eaves,.0),g.pos(x+.151,.066,.0),.15,eaves/2)
      wood.box(0x805133,g,sign*(front-.294),eaves*.5,.014,.083,eaves,.073)
    }
    boards.quad(0x854633,g.pos(-front,.063,.021),g.pos(-front,.86,.021),
      g.pos(front,.86,.021),g.pos(front,.063,.021),front,.398)
    wood.box(0x61452c,g,0,.854,.064,w-.302,.105,.619)
    wood.box(0x432d24,g,0,.146,.071,w,.093,.092)
    curtain(cloth,wood,iron,g,eaves,front)
    const block=counter(shadows,g,.907,.0)
    block('block',-.41,-.016,-.112,1.032)
    put('bacon',-.465,1.125,.059,.361,1.147)
    block('knife',-.131,.21,.188,1.037)
    block('bowl',.443,.099,.457,1.169)
    cloth.throw(g,.419,.913,.113,.681,.623,3)
    const h=eaves-.207
    rod(iron,0x44332a,g.pos(-front,h,-.072),g.pos(front,h,-.072),.018,8)
    for(const [x,k] of [[-.772,1.228],[-.278,1.069],[.227,.967]]){
      const what=x<-.7?'gammon':'links'
      put(what,x,h+.016-dimensions[what][1]*k,-.072,.369*x,k)
    }
  }else if(id===0){
    // Keep the chalk letters visible above the pile of second-hand cloth.
    shutter(boards,wood,iron,g,front*2,0,eaves,100)
    garment(cloth,wood,iron,g,-.934,eaves-.207,.337,2,.919)
    garment(cloth,wood,iron,g,.867,eaves-.208,.332,4,.883)
    set('case',-.484,.277,.072,1.039)
    put('rugs',-.511,.366,.261,-.139,1.061)
    set('case',.379,.319,-.094,.941)
    put('books',.286,.331,.321,.103,1.223)
    set('stand',.948,.47,-.215,.911)
    put('pitcher',.948,.44,.47,.688,1.3)
    resident(g.point(-.496,.811),side-.03,3,'stoop')
  }
}

// A seller seated on a low board, with her trays set on willow stands.
// A conjectural group after Sally Henriques' Højbro Plads, 1844.
export function flowers(){
  const {at,item,display,obstacle,f}=flowerStall(flowerSeat,stallAngle)
  at('trestle',0,0,0,0,[.724,1,.781])
  resident(flowerSeat,stallAngle,14,'offer')
  obstacle(0,.176,.307,.422)
  display('roseTray',.266,1.048,.218,1.073,true)
  display('daisies',1.027,.814,.419,.927,true)
  display('wicker',-.714,.307,-.302,.918)
  item('stand',1.524,.114,.182,.561)
  item('roseTray',1.524,.114,.448,.961,.271)
  obstacle(1.524,.114,.226)
  item('pail',.626,-.296,-.205)
  obstacle(.626,-.296,.136)
  resident(f.point(2.104,-.139),-2.764,18,'stoop')
}
