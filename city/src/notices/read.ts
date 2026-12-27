import auction from '../../assets/papers/auction.webp'
import brewery from '../../assets/papers/brewery.webp'
import shoes from '../../assets/papers/shoes.webp'
import {walks,type Walk} from '../walks'
import type {Board} from './plan'

const stories={
  shoes:{
    image:shoes,day:'Onsdag den 10de Juni 1840',page:2,place:'Sophiegaden 337',title:'Two missing shoes',
    text:'On Saturday evening two women’s shoes went missing, one large and one smaller. The journey began in Fortunstræde and led along Gammel Strand, across the palace square and over Knippelsbro into Torvegade.',
    last:'A reward awaits the finder on the second floor at No. 337 in Christianshavn.',
    walk:'Two missing shoes'
  },
  brewery:{
    image:brewery,day:'Tirsdag den 9de Juni 1840',page:4,place:'Løvstræde 123',title:'The brewery is for sale',
    text:'Next Wednesday, 17 June, the first auction of this house begins at two in the afternoon. The property was insured last year for 18,000 rigsdaler in silver.',
    last:'The notice promises that both the brewery and the malt house will carry on at full capacity.',
    walk:'The morning paper'
  },
  auction:{
    image:auction,day:'Fredag den 5te Juni 1840',page:3,place:'Gammel Strand 16',title:'Silks at nine',
    text:'The sale of H. D. Jacobi’s stock begins here at nine this morning. Among the lots are embroidered veils, French silk, coloured ribbon, gloves for children and striped summer trousers.',
    last:'Pay Procurator Dahl at Gammeltorv No. 6. He has printed lists of the goods.',
    walk:'The morning paper'
  }
}

export function bindPaper(preview:(walk:Walk)=>void){
  const dialog=document.querySelector<HTMLDialogElement>('#gazette')!
  const clipping=dialog.querySelector('img')!
  const plan=dialog.querySelector<HTMLButtonElement>('#trace')!
  dialog.querySelector<HTMLButtonElement>('#fold')!.onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
  return {
    dialog,
    read(id:Board['id']){
      const s=stories[id]
      const text=(key:string,value:string)=>{dialog.querySelector('#'+key)!.textContent=value}
      text('issue',s.day)
      text('folio','Side '+s.page)
      text('address',s.place)
      text('headline',s.title)
      text('notice-body',s.text)
      text('notice-end',s.last)
      dialog.dataset.edition=id
      clipping.src=s.image
      clipping.alt='Original newspaper notice in Danish. '+s.title+'.'
      const route=walks.find(w=>w.name===s.walk)!
      text('notice-route',s.walk)
      plan.onclick=()=>{
        dialog.close()
        preview(route)
      }
      dialog.showModal()
      dialog.scrollTop=0
      dialog.querySelector('figure')!.scrollTop=0
    },
  }
}
