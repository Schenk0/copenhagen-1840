import type {destination} from './atlas'
import {metres} from './walks'
import {shopViews} from './holmplads/workrooms'

const pictures=Object.entries({
  faber:['Ulfeldts Plads','Paa første Sal','Cameraet paa Torvet','Ved Skamstøtten'],
  kyhn:['Bag Haverne'],
  juel:['Gyngen ved Reberbanerne'],
  koebke:['Udsigt mod Kjøbenhavn'],
  holm:['Vimmelskaftet','Tuteins Gaard'],
  henriques:['Højbro Plads'],
  petersen:['Gammel Strand','Fiskegangen','Ferskvandsvognen','Makrel fra Fyen','Det grønne Kar'],
  neubourg:['Højbro','Udsigten fra Hotel Royal','Galeaserne ved Højbro','Helleflynder ved Nr. 4','Fiskerhuset Nr. 3'],
}).map(([id,names])=>({figure:document.getElementById(id)!,names}))

export function showPictures(title:string){
  document.getElementById('cloth')!.hidden=!['Kanneworffs Gaard','Hos Kanneworff'].includes(title)
  document.getElementById('meal')!.hidden=!['Hjørnet af Østergade','Schades Meelbod','Østergade 37'].includes(title)
  document.getElementById('cellar-shops')!.hidden=!['Hos Nygaard','Ved Kjeldertrappen','Blikkenslageren'].includes(title)
  document.getElementById('workshop')!.hidden=!shopViews.some(v=>v.name===title)
  for(const {figure,names} of pictures)figure.hidden=!names.includes(title)
  document.getElementById('gun-yard')!.hidden=!['Christiansholm','Søartilleriet','Arsenalbroen','Vagten paa Christiansholm','Barkasseskuret','I Barkasseskuret','Mastegraven paa Christiansholm'].includes(title)
}

// A bookmark may lead straight to a room above the street. Use its field
// note during loading and, where possible, the original view of that spot.
export function introduce(link:ReturnType<typeof destination>){
  if(!link)return
  const {walk,index}=link
  const place=walk?walk.stops[index??0]:link.place
  const card=document.getElementById('arrival')!
  const start=walk&&index===undefined
  card.querySelector('h3')!.textContent=start?walk.name:place.name
  const note=card.querySelector('p')!
  if(start){
    note.textContent=metres(walk.length)+' from '+place.name+' to '+walk.stops.at(-1)!.name+'. '
    const keys=document.createElement('span')
    keys.className='keys'
    keys.innerHTML='Press <b>G</b> to follow the walk.'
    const touch=document.createElement('span')
    touch.className='touch'
    touch.textContent='Tap Follow walk to set out.'
    note.append(keys,touch)
  }else{
    note.textContent=place.detail||'Open the map to find walks and nearby places.'
  }
  const match=pictures.find(p=>p.names.includes(place.name)) ??
    (start?pictures.find(p=>walk.stops.some(s=>p.names.includes(s.name))):undefined)
  const {figure}=match??pictures[0]
  const original=figure.querySelector('img')!
  const photo=card.querySelector('img')!
  photo.src=original.src
  photo.alt=original.alt
  photo.style.filter='none'
  card.querySelector('figcaption')!.textContent=figure.querySelector('figcaption')!.textContent
}
