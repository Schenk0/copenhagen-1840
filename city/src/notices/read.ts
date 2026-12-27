import {bindIssue} from './issue'
import auction from '../../assets/papers/auction.webp'
import brewery from '../../assets/papers/brewery.webp'
import shoes from '../../assets/papers/shoes.webp'
import parasol from '../../assets/papers/parasol.webp'
import sypose from '../../assets/papers/sypose.webp'
import sadel from '../../assets/papers/sadel.webp'
import {walks,type Walk} from '../walks'
import type {Board} from './plan'

const wednesday={day:'Onsdag den 10de Juni 1840',page:2}
const lost=['shoes','parasol','sypose','sadel'] as const
const stories={
  parasol:{
    ...wednesday,image:parasol,place:'Ulfeldtsplads 101',title:'A green silk parasol',
    text:'A green silk parasol with a white border went missing on Monday in Grøndahl’s garden at Charlottenlund. The owner says it is easy to recognise.',
    last:'A reward is offered on the first floor of No. 101. Look across the square for the locksmith’s key.',
    walk:'The green parasol'
  },
  sypose:{
    ...wednesday,image:sypose,place:'Peder Madsens Gang 313',title:'A blue sewing bag',
    text:'A blue sewing bag with green taffeta was lost at Charlottenlund. Inside were two keys, a pair of shoes, two pairs of gloves, a veil and some small change.',
    last:'The finder can claim a reward on the ground floor at the corner of Peder Madsens Gang and Pistolstræde.',
    walk:'The blue sewing bag'
  },
  sadel:{
    ...wednesday,image:sadel,place:'Hyskenstræde 145',title:'A purse and a boy’s cap',
    text:'A beaded purse was lost at Frederiksberg and a boy’s cap near Nørrefælled. The notice gives one address for both.',
    last:'A reward awaits the finder on the ground floor at No. 145 in Hyskenstræde. The directory lists a master saddler there.',
    walk:'A purse and a boy’s cap'
  },
  shoes:{
    ...wednesday,image:shoes,place:'Sophiegaden 337',title:'Two missing shoes',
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
  const nav=dialog.querySelector<HTMLElement>('#clippings')!
  const article=dialog.querySelector('article')!
  const edition=dialog.querySelector<HTMLElement>('#edition')!
  const full=dialog.querySelector<HTMLButtonElement>('#whole-page')!
  const issue=bindIssue(dialog,()=>page(lost[0]))
  full.onclick=()=>unfold(1)
  function unfold(n:number){
    dialog.dataset.edition='full'
    dialog.setAttribute('aria-labelledby','paper-title')
    article.hidden=true
    edition.hidden=false
    issue(n)
    if(dialog.open)dialog.querySelector<HTMLButtonElement>('#later-page')!.focus()
  }
  let index=-1
  function page(id:keyof typeof stories){
    const wasOpen=!edition.hidden
    edition.hidden=true
    article.hidden=false
    dialog.setAttribute('aria-labelledby','headline')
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
    index=lost.findIndex(name=>name===id)
    nav.hidden=full.hidden=index<0
    if(dialog.open&&wasOpen)dialog.querySelector<HTMLButtonElement>('#later')!.focus()
    text('item-number',`Notice ${index+1} of ${lost.length}`)
    dialog.scrollTop=0
    dialog.querySelector('figure')!.scrollTop=0
  }
  function turn(step:number){
    page(lost[(index+step+lost.length)%lost.length])
  }
  dialog.querySelector<HTMLButtonElement>('#earlier')!.onclick=()=>turn(-1)
  dialog.querySelector<HTMLButtonElement>('#later')!.onclick=()=>turn(1)
  dialog.addEventListener('keydown',e=>{
    if(article.hidden||nav.hidden||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      turn(e.key==='ArrowRight'?1:-1)
    }
  })
  return {
    dialog,
    read(id:Board['id']|'issue'){
      if(id==='issue')unfold(0)
      else page(id)
      dialog.showModal()
    },
  }
}
