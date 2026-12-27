import {along,type Frame} from '../geometry'
import {shifted,sides,type Work} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {barrel,black,bright,bronze,lens,sight,silver,spyglass} from './optics'
import {axis,bench,floor,point} from './plan'
import {caseTable,cherry,ebony,lining,mahogany,press,shelf,shelves,sill} from './room'
import {brass} from './street'

function box({iron,wood}:Work,f:Frame,x:number,y:number,n:number,w:number,h:number,c:number){
  wood.box(c,f,x,y+h*.5,n,w,h,.29)
  wood.box(ebony,f,x,y+h*.713,n+.143,w+.001,.011,.008)
  iron.box(brass,f,x,y+h*.607,n+.151,.042,.053,.013)
  for(const s of sides)iron.box(bronze,f,x+s*w*.389,y+h*.72,n+.149,.049,.021,.009)
}

function openCase(work:Work,f:Frame,x:number,y:number,n:number,w:number){
  const {iron,wood}=work
  wood.box(mahogany,f,x,y+.033,n,w,.066,.358)
  wood.box(0x144944,f,x,y+.071,n,w-.048,.014,.316)
  wood.box(cherry,f,x,y+.215,n-.158,w,.342,.046)
  raised(wood,lining,f,x,y+.225,n-.14,w-.061,.277,.012,.008)
  for(const s of sides){
    const u=x+s*(w*.5-.021)
    wood.box(mahogany,f,u,y+.086,n,.042,.053,.349)
    iron.box(brass,f,u-s*.108,y+.087,n-.126,.119,.039,.029)
    rod(iron,bronze,f.pos(u,y+.241,n-.125),f.pos(u,y+.099,n+.056),.007,5)
    wood.box(cherry,f,x+s*w*.282,y+.111,n,.051,.081,.217)
  }
  wood.box(cherry,f,x,y+.084,n+.161,w,.056,.031)
  iron.box(brass,f,x,y+.077,n+.179,.103,.056,.014)
  spyglass(work,f.pos(x-w*.422,y+.18,n),f.pos(x+w*.425,y+.18,n),.056)
}

function microscope(work:Work,f:Frame,y:number,k:number){
  const {wood,iron}=work
  const p=(u:number,h:number,n:number)=>f.pos(u*k,y+h*k,n*k)
  wood.box(mahogany,f,0,y+.031*k,0,.373*k,.062*k,.297*k)
  wood.box(cherry,f,0,y+.071*k,0,.403*k,.022*k,.316*k)
  iron.box(brass,f,0,y+.044*k,.153*k,.041*k,.025*k,.019*k)
  turnings(iron,brass,f,.073*k,0,[[y+.082*k,.084*k],[y+.1*k,.081*k],
    [y+.12*k,.024*k],[y+.421*k,.018*k],[y+.43*k,0]],10)
  const tube=sight(p(-.062,.282,.012),p(-.062,.656,.012))
  barrel(iron,(m,u=0,v=0)=>tube(m*k,u*k,v*k),[
    [0,0,black],[0,.016,bronze],[.045,.017,bright],[.055,.046,brass],
    [.082,.047,bronze],[.086,.041,bright],[.242,.062,brass],[.254,.067,bright],
    [.271,.067,bronze],[.276,.053,bright],[.323,.036,black],[.325,.047,brass],
    [.343,.047,bronze],[.343,0,black]
  ])
  iron.box(brass,f,0,y+.399*k,.011*k,.196*k,.037*k,.061*k)
  iron.box(black,f,-.039*k,y+.251*k,.016*k,.219*k,.022*k,.173*k)
  iron.box(bright,f,-.061*k,y+.265*k,.01*k,.118*k,.006*k,.067*k)
  rod(iron,brass,p(.072,.368,0),p(.072,.368,.103),.014*k,7)
  rod(iron,bronze,p(.072,.368,.071),p(.072,.368,.102),.036*k,9)
  const mirror=sight(p(-.062,.142,0),p(-.062,.202,.084))
  barrel(iron,mirror,[[0,0,black],[0,.058*k,bronze],[.014*k,.06*k,brass],[.016*k,.054*k,bright]])
  lens(iron,mirror,.016*k,.054*k)
  rod(iron,brass,p(-.062,.082,0),p(-.062,.142,0),.011*k)
}

function dividers(work:Work,f:Frame,x:number,y:number){
  const {wood,iron}=work
  wood.box(ebony,f,x,y+.02,-.209,.674,.04,.281)
  const p=f.pos
  for(const s of sides){
    const j=p(x+s*.183,y+.194,-.198)
    rod(iron,brass,p(x,y+.561,-.198),j,.026,5)
    rod(iron,silver,j,p(x+s*.248,y+.041,-.198),.012,5)
  }
  iron.box(bronze,f,x,y+.355,-.198,.287,.019,.016)
  const pivot=sight(p(x,y+.567,-.228),p(x,y+.567,0))
  barrel(iron,pivot,[[0,.047,0],[.059,.047,brass],[.063,.033,bright],[.068,0,bronze]],10)
}

function lensCases({wood,iron}:Work,f:Frame,x:number,y:number){
  for(const s of sides){
    const c=f.point(x+s*.073,-.193+s*.028),h=y+.194+.053*s
    wood.post(s===1?mahogany:ebony,c,y,h,.063,.062,9)
    iron.post(brass,c,h-.032,h-.019,.065,.065,9)
    iron.post(bronze,c,h,h+.012,.064,.059,9)
  }
}

function stock(work:Work,f:Frame,w:number,side:boolean){
  const put=dress(f)
  for(let i=0;i<4;i++){
    const u=(i+.5)*w/4,j=(side?i+2:i)%4
    switch(j){
      case 0:
        microscope(work,shifted(f,u+.117,-.177),shelf,.938)
        lensCases(work,f,u-.213,shelf)
        break
      case 1:
        dividers(work,f,u,shelf)
        break
      case 2:
        box(work,f,u,shelf,-.204,.927,.202,ebony)
        openCase(work,f,u,shelf+.202,-.197,.889)
        break
      case 3:
        put('case',u,shelf,-.219,0,.955)
        break
    }
    const a=shelf+.719,b=shelf+1.153
    if(j%2){
      box(work,f,u-.101,a,-.183,.692,.148,cherry)
      box(work,f,u-.143,a+.148,-.178,.516,.149,mahogany)
      lensCases(work,f,u+.312,a)
    }else{
      if(j===0)put('volumes',u-.174,a,-.192,.02,1.052)
      else{
        work.wood.box(cherry,f,u-.319,a+.019,-.148,.063,.038,.12)
        spyglass(work,f.pos(u-.442,a+.062,-.148),f.pos(u+.068,a+.062,-.148),.063)
      }
      put('books',u+.292,a,-.163,-.043,.911)
    }
    if(j===0||j===3){
      box(work,f,u,b,-.207,.839,.288,ebony)
      for(const s of sides)work.iron.box(brass,f,u+s*.303,b+.144,-.058,.019,.286,.012)
    }else{
      for(const s of sides)box(work,f,u+s*.226,b,-.212,.402,.201+s*.081,j===2?mahogany:cherry)
    }
  }
}

export function displays(work:Work){
  stock(work,press,4.178,true)
  stock(work,shelves,4.871,false)
  microscope(work,shifted(axis,16.381,-.784),sill+.012,1.357)
  openCase(work,axis,15.395,sill+.012,-.807,.938)
  dividers(work,shifted(axis,17.114,-.56),0,sill+.012)
  box(work,axis,9.568,sill+.012,-.819,.556,.183,cherry)
  openCase(work,caseTable,1.824,shelf,-.283,1.834)
  const table=along(point(8.694,2.117),point(8.694,4.244))
  box(work,table,.276,shelf,-.328,.433,.209,mahogany)
  dress(table)('ledger',1.828,shelf,-.401,-.069)
  dress(table)('ink',1.836,shelf,-.763,.173)
  dress(axis)('stationery',13.323,floor+bench.top,-4.504,-.103,1.157)
  dress(axis)('books',13.721,floor+bench.top,-4.551,.108,.97)
}
