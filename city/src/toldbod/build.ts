import type {Group} from 'three'
import {office,timberHall,warehouse} from '../holmen/yard/houses'
import {legend,sides,Work} from '../mason'
import {MarketCloth} from '../marketCloth'
import {at} from '../orlog/site'
import {pediment} from '../palace/masonry'
import {spread} from '../wilders/earth'
import type {YardWork} from '../wing'
import {chamber} from './customs'
import {bustle} from './life'
import {blue,bond,cellar,cottage,covered,dock,gate,guard,hulk,joiner,officeRow,peymann,q,rails,red,
  shed,smithy,store,tars,tower,weigh,yellow} from './site'
import {storehouse} from './stores'
import {balance,buildingBerth,crane,ensign} from './works'

export function buildToldbod(parent:Group){
  function district(name:string,x:number,y:number,distance:number,build:(w:YardWork)=>void){
    const w={body:new Work(),trim:new Work()}
    build(w)
    w.body.finish(parent,name,q(x,y),distance+659)
    w.trim.finish(parent,name+' · inventar',q(x,y),distance)
  }
  district('Kornpakhusene',-186,124,159,w=>{
    for(const h of peymann)storehouse(w,h)
    office(w,weigh,{paint:0xc9a462,bays:3,one:true,door:1,eave:3.913,rise:3.04})
    warehouse(w,shed,{paint:0xac6a4a,bays:11,hatches:[2,8],eave:5.838,rise:3.42})
    crane(w,0)
  })
  district('Larsens Plads',-23,157,191,w=>{
    timberHall(w,joiner,8,4.301,3.376,0x765540)
    office(w,tars,{paint:0xd9b071,bays:5,door:2,wood:true,eave:6.543,rise:3.39})
    warehouse(w,hulk,{paint:0xd4ae7f,bays:5,hatches:[1,3],eave:4.268,rise:3.19})
    warehouse(w,store,{paint:0xdcbc86,bays:15,hatches:[2,7,12],eave:4.511,rise:3.77,ends:true})
    buildingBerth(w)
    crane(w,1)
    spread(w.body.group,'Tomter',dock,-120,-152,125,24,
      [[-91,-128,29,25],[-41,-136,42,18],[-18,-132,28,21],[14,-116,39,14],[63,-128,68,22],[85,-135,41,23]])
  })
  district('Vestindisk Pakhus',227,121,174,w=>{
    for(const h of [blue,yellow,red,tower])storehouse(w,h)
    crane(w,2)
  })
  district('Handelspladsen',374,76,164,w=>{
    warehouse(w,bond,{paint:0xc8a275,bays:25,hatches:[2,8,16,22],eave:8.761,rise:6.426,upper:true,ends:true})
    timberHall(w,smithy,7,4.139,3.612,0x75553c)
    for(const [j,h] of officeRow.entries()){
      office(w,h,{bays:[7,9,15,13][j],door:[3,2,7,3][j],backdoor:4,eave:[8.53,7.44,9.42,8.13][j],
        rise:[4.33,4.07,5.639,4.33][j],paint:[0xcfaa6f,0xb67c53,0xddd0ac,0xe0b984][j],chimney:[.237,.748]})
    }
    pediment(w,officeRow[2].f,21.85,9.361,10.013,2.77,.396,0xdac6a0)
    for(const {w:width,f} of rails){
      const count=Math.ceil(width/.238)
      for(let j=0;j<count;j++)w.body.wood.box(0x75614b,f,width*(j+.5)/count,1.076,0,width/count-.013,2.19,.137)
      for(let j=0;j<=width;j+=2.502)w.body.wood.box(0x493933,f,j,1.12,0,.187,2.41,.211)
      for(const h of [.366,1.886])w.body.wood.box(0x644938,f,width*.5,h,0,width,.19,.207)
    }
    crane(w,3)
    spread(w.body.group,'Handelspladsen',dock,308,-115,75,47,
      [[344,-55,46,29],[355,-81,48,30],[413,-41,32,28],[402,-83,42,37],[429,-73,25,32]])
  })
  district('Toldboden',513,87,169,w=>{
    office(w,cottage,{paint:0xd0a47c,bays:7,door:3,backdoor:3,eave:5.821,rise:3.203,wood:true})
    timberHall(w,covered,8,4.19,3.826,0x744f35)
    office(w,cellar,{paint:0xdbbf90,bays:31,door:21,backdoor:22,eave:7.183,rise:4.64,chimney:[.116,.338,.644,.898]})
    const sign=at(cellar.f,cellar.w*21.5/31,0)
    legend(w.body,sign,0,3.951,.165,5.236,.539,['TOLDBOD VIINHUUS'])
    const shades=new MarketCloth()
    for(const x of sides)shades.awning(w.body.wood,w.trim.iron,at(sign,5.64*x,0),0,6.11,3.46,x>0?0:14)
    shades.mesh(w.trim.group)
    office(w,gate,{paint:0xcea066,bays:7,door:3,wood:true,one:true,eave:3.667,rise:3.038})
    office(w,guard,{paint:0xe6cc94,bays:7,door:3,one:true,eave:4.013,rise:3.114})
    pediment(w,guard.f,guard.w*.5,4.052,7.82,1.527,.327,0xd7caac)
    legend(w.body,guard.f,guard.w*.5,3.021,.17,3.139,.487,['TOLDBOD VAGT'])
    balance(w)
    chamber(w)
    crane(w,4)
    ensign(w,at(dock,568,-141,-.57))
  })
  bustle(district)
}
