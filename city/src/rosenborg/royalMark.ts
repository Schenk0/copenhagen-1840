import type {Frame,P} from '../geometry'
import type {Work} from '../mason'
import {outline,tongue,sphere} from '../trinity/carving'
import {faces} from './site'

const gilt=0xe6b34b,brass=0xb58029

// The two gates were built under different kings. Each cypher is raised
// above the masonry, catching the sun on the crown and on the numerals.
export function mark(work:Work,f:Frame,y:number,z:number,scale:number,older=false){
  const b=work.iron
  const lines=(points:P[],r:number,x=0,k=1)=>
    tongue(b,gilt,f,x,y,z,points.map(([a,h])=>[a*k*scale,h*scale]),r*scale)
  const jewel=(x:number,h:number,r:number)=>
    sphere(b,gilt,f,x*scale,y+h*scale,z+.014,r*scale,7)
  const bow:P[]=[]
  for(let i=0;i<=22;i++){
    const a=1.261+i*.225
    bow.push([.185*Math.cos(a)-.016,.246*Math.sin(a)-.074])
  }
  lines(bow,.033)
  if(older){
    lines([[.011,.052],[-.094,-.073],[.091,-.073]],.012)
    lines([[.025,.048],[.025,-.155]],.017)
  }else{
    lines([[-.146,-.015],[-.018,.132],[.061,.111],[.113,.086],[.165,.115]],.022)
    lines([[-.14,-.034],[.013,.002],[.11,-.021],[.157,-.076],[.153,-.211]],.024)
  }
  for(const s of faces){
    lines([[.187,.244],[.255,.412],[.241,.448],[.19,.47],[.131,.463],[.084,.427],[.051,.34]],.019,0,s)
    lines([[.108,.238],[.154,.302],[.142,.334],[.099,.302],[.059,.327],[.033,.298]],.023,0,s)
    for(const a of [.04,.105,.173])jewel(a*s,.212,.025)
    jewel(.222*s,.362,.024)
  }
  for(const h of [.171,.248])lines([[-.194,h],[0,h-.006],[.194,h]],.024)
  lines([[0,.275],[0,.54]],.019)
  lines([[-.043,.495],[.043,.495]],.014)
  jewel(0,.419,.056)
  if(!older)return
  for(const s of faces){
    const x=s*.581*scale
    const l=(p:P[],r:number)=>lines(p,r,x,s)
    l([[.158,-.343],[.164,-.267],[.063,-.176],[-.037,-.063],[-.103,.14]],.068)
    l([[.028,-.161],[-.014,-.271],[-.135,-.309]],.043)
    l([[.11,-.145],[.239,-.143],[.317,-.074],[.286,.027],[.255,.129],[.302,.204]],.021)
    for(const dy of [-.118,.06])l([[-.108,.074],[-.184,dy],[-.286,dy+.047]],.037)
    jewel(.479*s,.166,.11)
    jewel(.402*s,.13,.057)
    jewel(.55*s,.242,.043)
  }
}

export function date(work:Work,f:Frame,y:number,n:number){
  const b=work.iron
  tongue(b,gilt,f,-.857,y,n,[[-.081,.094],[.04,.163],[.008,-.141],[-.059,-.141]],.019)
  outline(b,gilt,f,-.32,y-.024,n,.094,.132,.02)
  tongue(b,gilt,f,-.32,y,n,[[-.094,-.024],[-.064,.083],[.011,.154],[.116,.177]],.014)
  tongue(b,gilt,f,.28,y,n,[[-.118,.127],[-.112,.162],[.114,.154],[-.101,-.162],[-.051,-.162]],.018)
  tongue(b,gilt,f,.825,y,n,[[-.114,.164],[-.058,.123],[.073,.164],[.119,.12],[.054,.027],
    [-.123,-.13],[-.092,-.088],[.059,-.156],[.124,-.103]],.019)
  for(const x of [-.815,-.216,.193,.933])sphere(b,brass,f,x,y+.151,n,.025)
}
