import vogn from '../../assets/papers/vogn.webp'
import hoppe from '../../assets/papers/hoppe.webp'
import svane from '../../assets/papers/svane.webp'
import {comparePictures} from './pictures'
import {bindIssue} from './issue'
import {reports} from './press'
import auction from '../../assets/papers/auction.webp'
import brewery from '../../assets/papers/brewery.webp'
import shoes from '../../assets/papers/shoes.webp'
import parasol from '../../assets/papers/parasol.webp'
import sypose from '../../assets/papers/sypose.webp'
import sadel from '../../assets/papers/sadel.webp'
import briller from '../../assets/papers/briller.webp'
import {walks,type Walk} from '../walks'
import type {noticeAt} from './plan'

const wednesday={day:'Onsdag den 10de Juni 1840',page:2}
const supplement={day:wednesday.day,page:6}
const sales=['vogn','hoppe','svane'] as const
const lost=['shoes','parasol','sypose','sadel','briller'] as const
const stories={
  briller:{
    ...wednesday,image:briller,place:'Vandkunsten 180',title:'A pair of spectacles',
    text:'Someone has lost a pair of spectacles on the way from Garnisonspladsen along Strandstræde to Kongens Nytorv. The owner needs them badly.',
    last:'A reward awaits the finder on the second floor at No. 180. The paper gives the route of the loss and this address. The way across town to return them is ours.',
    walk:'A pair of spectacles'
  },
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
  vogn:{
    ...supplement,image:vogn,place:'Silkegaden 42',title:'A one-horse wagon',
    text:'The owner describes a used board wagon in good condition, light and roomy. Notice the passenger seat covered in leather.',
    last:'Ask on the ground floor at No. 42. We have put the wagon in the yard. The horse in the very next notice is being sold separately.',
    walk:'A one-horse wagon'
  },
  hoppe:{
    ...supplement,image:hoppe,place:'Vesterbro 73',title:'The chestnut mare',
    text:'“A red mare, five years old, is for sale on Vesterbro at No. 73.” The yard man will show her to anyone who asks.',
    last:'Look for the obelisk outside the western gate. Follow the road beyond it towards the rows of trees.',
    walk:'The chestnut mare'
  },
  svane:{
    ...supplement,image:svane,place:'Studiestrædet 62',title:'At the White Swan',
    text:'A handsome trained horse for sale. The notice gives its height as ten and a half kvarter. It goes as well before a cart as it does under saddle.',
    last:'Look for the sign of the White Swan at No. 62. The notice says nothing about the colour of the horse.',
    walk:'At the White Swan'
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
  const close=dialog.querySelector<HTMLButtonElement>('#fold')!
  close.onclick=()=>dialog.close()
  const pictures=comparePictures(dialog)
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
  const nav=dialog.querySelector<HTMLElement>('#clippings')!
  const article=dialog.querySelector('article')!
  const edition=dialog.querySelector<HTMLElement>('#edition')!
  const full=dialog.querySelector<HTMLButtonElement>('#whole-page')!
  function route(name:string){
    const walk=walks.find(w=>w.name===name)
    if(!walk)throw Error('Missing walk for newspaper notice '+name)
    dialog.close()
    preview(walk)
  }
  dialog.querySelector<HTMLButtonElement>('#all-sales')!.onclick=()=>route('Three notices')
  const issue=bindIssue(dialog,section=>page(section==='sales'?sales[0]:lost[0]),route)
  const sources=document.querySelector<HTMLButtonElement>('#read-reports')!
  let group:typeof lost|typeof sales=lost
  full.onclick=()=>unfold(group===sales?5:1)
  function unfold(n:number,archive=false){
    dialog.dataset.edition='full'
    dialog.setAttribute('aria-labelledby','paper-title')
    article.hidden=true
    edition.hidden=false
    issue(n,archive)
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
    text('notice-route',s.walk)
    plan.onclick=()=>route(s.walk)
    group=s.page===6?sales:lost
    index=group.findIndex(name=>name===id)
    nav.hidden=full.hidden=index<0
    if(dialog.open&&wasOpen)dialog.querySelector<HTMLButtonElement>('#later')!.focus()
    text('item-number',`Notice ${index+1} of ${group.length}`)
    dialog.scrollTop=0
    dialog.querySelector('figure')!.scrollTop=0
  }
  function turn(step:number){
    page(group[(index+step+group.length)%group.length])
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
    at(title:string){
      const index=reports.findIndex(r=>r.places.includes(title))
      sources.hidden=index<0
      sources.onclick=index<0?null:()=>{
        pictures(false)
        unfold(index,true)
        close.setAttribute('aria-label','Close clippings')
        dialog.showModal()
      }
    },
    read(id:NonNullable<ReturnType<typeof noticeAt>>){
      close.setAttribute('aria-label',id==='picture'?'Close pictures':'Close paper')
      pictures(id==='picture')
      if(id==='picture'){
        article.hidden=edition.hidden=true
      }else if(id==='issue')unfold(0)
      else page(id)
      dialog.showModal()
    },
  }
}
