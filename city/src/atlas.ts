import {footpath} from './footpaths'
import {disembark,ferryLeg} from './trangraven/canal'
import {seen} from './journal'
import type {Visit} from './district'
import {exchangeAxis, stage} from './boursePlan'
import {dist, type P} from './geometry'
import {footing,viewpoints} from './world'
import {metres, walks, type Walk} from './walks'
import plates from '../assets/walks.webp'
import courts from '../assets/courtyards.webp'

// Keep the first 26 rows of photographs at their original compression.
const firstSheet=4*26

export type Pin = {name:string; pos:P; pick:()=>void; step?:number; start?:boolean; visited?:boolean}
export type Go = (place:Omit<Visit,'detail'|'name'> & {name?:string})=>void
export type SelectWalk = (w:Walk, index?:number)=>void
export type Chart = {
  focus:(points:P[])=>void
  mark:(line:Walk | undefined, places:Pin[])=>void
  highlight:(p?:Pin)=>void
  close:()=>void
}

const stalls: [string, P, number][] = [
  ['Nyhavn · Ved bolværket', [600,-367], 2.41],
  ['Højbro Plads · Flower sellers', [71.946,-43.298], 2.269],
  ['Højbro Plads · Water pump', [82.131,-42.313], 2.032],
  ['Gammel Strand · Fish market', [36,-23], 4.11],
  ['Gammel Strand · Live fish tubs', [5.67,-6.349], 1.771],
  ['Fiskegangen · Landing steps', [3.405,1.936], 1.114],
  ['Børsen · Schubothes Boghandel',exchangeAxis.point(13.13,5.559),Math.atan2(-exchangeAxis.dz,-exchangeAxis.dx)],
  ['Børsen · Auktionssalen',exchangeAxis.point(stage-.387,.025),Math.atan2(-exchangeAxis.dz,-exchangeAxis.dx)],
  ['Christianshavn',[990,515],.32],
]
export const entries:Visit[]=[...viewpoints, ...stalls.map(([name,pos,angle])=>({name,pos,angle,detail:''}))]

// Accept the historical spelling, modern Danish and plain keyboard variants.
const simplify=(s:string)=>s.toLowerCase().replaceAll('æ','ae').replaceAll('ø','o')
  .replaceAll('å','aa').replaceAll('oe','o').replaceAll('aa','a')
  .normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()

// Bookmark surveyed stops, never arbitrary coordinates or a player's movements.
const slug=(name:string)=>simplify(name).replaceAll(' ','-')
export const placeLink=(name:string)=>'#place='+slug(name)
export const walkLink=(w:Walk,index?:number)=>'#walk='+slug(w.name)+(index===undefined?'':'/'+(index+1))

export function destination(hash:string){
  if(hash==='#place=kongebroen')hash=placeLink('Arsenalbroen')
  if(hash.startsWith('#place=')){
    const place=entries.find(v=>placeLink(v.name)===hash)
    if(place)return {place}
  }
  if(!hash.startsWith('#walk='))return
  const root=hash.split('/',1)[0]
  const walk=walks.find(w=>walkLink(w)===root)
  if(!walk)return
  if(root===hash)return {walk,index:undefined}
  // A walk can visit the same house twice, on different legs.
  const index=walk.stops.findIndex((_,i)=>walkLink(walk,i)===hash)
  if(index!==-1)return {walk,index}
}

export function bookmark(hash:string){
  if(location.hash===hash)return
  try{
    history.replaceState(history.state,'',location.href.split('#')[0]+hash)
  }catch{ /* Some local-file viewers prevent rewriting the address. */ }
}

const places=entries.map(v=>({...v,title:simplify(v.name),description:simplify(v.detail)}))
const words=walks.map(w=>simplify(w.name+' '+w.stops.map(s=>s.name).join(' ')))

export function indexOfCity(chart:Chart,go:Go,select:SelectWalk) {
  const list=document.getElementById('list')!
  const query=document.getElementById('query') as HTMLInputElement
  const trails=document.getElementById('trails')!
  const nearby=document.getElementById('places')!
  const log=document.getElementById('log')!
  const unseen=document.getElementById('unseen') as HTMLButtonElement
  const hint=document.getElementById('hint')!
  let onlyNew=false,request=0,ground=0,onFoot=true
  let player:P=[0,0]
  let walking=true
  let shown:Walk|undefined
  let results:Pin[]=[]
  const buttons=new Map<Pin,HTMLButtonElement>()
  const details=new Set<Walk>()
  const possible=(needle:string,title:string)=>title.includes(needle)||title.replaceAll('ae','a').includes(needle.replaceAll('ae','a'))
  let focused:HTMLButtonElement|undefined
  const range=(p:P)=>dist(player,p)
  const extra=(tag:'span'|'small',text:string)=>{
    const label=document.createElement(tag)
    label.textContent=text
    return label
  }
  function button(label:string,pin:Pin,style='entry'){
    const btn=document.createElement('button')
    btn.className=style
    btn.setAttribute('aria-label',label)
    btn.textContent=label
    btn.onclick=pin.pick
    btn.onmouseenter=btn.onfocus=()=>chart.highlight(pin)
    btn.onmouseleave=btn.onblur=()=>chart.highlight()
    list.append(btn)
    buttons.set(pin,btn)
    return btn
  }
  function choose(w:Walk) {
    shown=w
    walking=true
    query.value=''
    refresh()
    chart.focus(w.path)
  }
  function visit(place:typeof places[number]):Pin{
    return {name:place.name,pos:place.pos,visited:seen(place),pick:()=>{
      go(place)
      chart.close()
    }}
  }
  function itinerary(w:Walk){
    const first=w.stops[0],last=w.stops[w.stops.length-1]
    const pin:Pin={name:w.name,pos:first.pos,pick:()=>choose(w),start:true}
    const selected=w===shown && !simplify(query.value)
    const number=walks.indexOf(w)
    const original=number<firstSheet
    const index=original?number:number-firstSheet
    const rows=Math.ceil((original?firstSheet:walks.length-firstSheet)/4)
    const btn=button(w.name,pin,selected?'entry selected':'entry overview')
    const view=document.createElement('i')
    view.className='plate'
    const column=index%4
    const offset=selected ? column/3 : (2.125*column+.5625)/7.5
    view.style.backgroundImage='url("'+(original?plates:courts)+'")'
    view.style.setProperty('--plate-height',rows*100+'%')
    view.style.backgroundPosition=(offset*100)+'% '+(Math.floor(index/4)*100/Math.max(1,rows-1))+'%'
    btn.prepend(view)
    btn.append(extra('span',metres(w.length)))
    btn.setAttribute('aria-expanded',String(selected))
    if(!selected){
      btn.append(extra('small',first.name+' → '+last.name))
      results.push(pin)
      return
    }
    const start=document.createElement('button')
    start.className='begin'
    start.textContent='Start walk'
    start.onclick=()=>{select(w);chart.close()}
    const itinerary=document.createElement('button')
    itinerary.className='itinerary'
    itinerary.setAttribute('aria-expanded',String(details.has(w)))
    itinerary.textContent=w.stops.length+' stops'
    itinerary.onclick=()=>{
      if(details.has(w))details.delete(w)
      else details.add(w)
      refresh()
      list.querySelector<HTMLButtonElement>('.itinerary')?.focus({preventScroll:true})
    }
    const actions=document.createElement('div')
    actions.className='actions'
    actions.append(start,itinerary)
    list.append(actions)
    w.stops.forEach(({name,pos},i)=>{
      const marker:Pin={name,pos,pick:()=>{select(w,i); chart.close()},step:i+1}
      if(details.has(w)){
        const n=document.createElement('b')
        n.textContent=String(i+1).padStart(2,'0')
        button(name,marker,'stop').prepend(n)
      }
      results.push(marker)
    })
  }
  type Place=typeof places[number]
  const atlas=document.getElementById('atlas')!
  function showPlace(place:Place){
    const pin=visit(place)
    results.push(pin)
    const entry=button(pin.name,pin)
    const row=document.createElement('div')
    row.className='destination'
    row.append(entry)
    entry.append(extra('span',(pin.visited?'✓  ':'')+metres(range(pin.pos))))
    if(onFoot&&(range(pin.pos)>.82||Math.abs(ground-footing(place.pos,place.height))>.4)){
      const route=document.createElement('button')
      route.className='route'
      route.textContent='Walk'
      route.setAttribute('aria-label','Walk to '+pin.name)
      route.onclick=()=>void plan(place,pin)
      route.onmouseenter=route.onfocus=()=>chart.highlight(pin)
      route.onmouseleave=route.onblur=()=>chart.highlight()
      row.append(route)
    }
    list.append(row)
  }
  async function plan(place:Place,pin:Pin){
    const id=++request
    const cancelled=()=>request!==id||!!atlas.hidden
    const scroll=list.scrollTop
    const back=document.createElement('button')
    back.className='back'
    back.textContent='← Places'
    back.onclick=()=>{
      refresh()
      list.scrollTop=scroll
      chart.focus([player])
    }
    const label=document.createElement('h3')
    label.textContent=place.name
    const status=document.createElement('p')
    status.className='distance'
    status.setAttribute('role','status')
    status.textContent='Finding a route on foot…'
    const jump=document.createElement('button')
    jump.className='jump'
    jump.textContent='Jump there'
    jump.onclick=pin.pick
    const actions=document.createElement('div')
    actions.className='actions'
    actions.append(jump)
    list.replaceChildren(back,label,status,actions)
    list.scrollTop=0
    results=[pin]
    buttons.clear()
    log.hidden=true
    if(place.detail){
      const note=document.createElement('p')
      note.textContent=place.detail
      note.className='excerpt'
      list.append(note)
    }
    chart.mark(undefined,[pin])
    chart.focus([player,place.pos])
    hint.textContent='A walking route starts at your current position.'
    const line=await footpath(player,ground,place,cancelled)
    if(cancelled())return
    if(!line){
      status.textContent='No continuous footpath from here. Try a nearby street or jump directly to this view.'
      return
    }
    const crossing=disembark(player)||line.path.some((q,i)=>i>0&&ferryLeg(line.path[i-1],q))
    status.textContent=metres(line.length)+(crossing?' including a boat crossing':' on foot from here')
    if(crossing)hint.textContent='The guide waits for the boat and walks you off at the far quay.'
    const begin=document.createElement('button')
    begin.className='begin'
    begin.textContent='Start walk'
    begin.onclick=()=>{select(line);chart.close()}
    actions.prepend(begin)
    chart.mark(line,[{...pin,step:1}])
    chart.focus(line.path)
  }
  function refresh(){
    request++
    list.replaceChildren()
    list.scrollTop=0
    results=[]
    buttons.clear()
    const text=simplify(query.value)
    const terms=text.split(' ')
    const found=words.map((_,i)=>i).filter(i=>terms.every(t=>words[i].includes(t)))
    const matches=places.filter(p=>(!onlyNew||!seen(p))&&terms.every(t=>possible(t,p.title)||possible(t,p.description)))
    log.hidden=walking
    unseen.setAttribute('aria-pressed',String(onlyNew))
    log.querySelector('span')!.textContent=places.filter(seen).length+' visited'
    if(walking)hint.textContent=shown&&!text?'Start the walk or jump to a stop, then bookmark the address to return.':'Choose a stop or click an open street to visit.'
    else hint.textContent=onFoot?'Select a name to jump there, or Walk to see the route.':'Step ashore or dismount to plan a walk.'
    const rank=(p:typeof places[number])=>p.title===text?0:p.title.startsWith(text)?1:p.title.includes(text)?2:3
    matches.sort((a,b)=>rank(a)-rank(b)||range(a.pos)-range(b.pos))
    trails.querySelector('span')!.textContent=String(found.length)
    nearby.querySelector('span')!.textContent=String(matches.length)
    trails.setAttribute('aria-pressed',String(walking))
    nearby.setAttribute('aria-pressed',String(!walking))
    if(walking){
      const onTop=(w:Walk)=>w===shown ? -1 : range(w.path[0])
      found.map(i=>walks[i]).sort((a,b)=>onTop(a)-onTop(b)).forEach(itinerary)
    }else{
      for(const match of matches)showPlace(match)
    }
    if(!results.length){
      const empty=document.createElement('p')
      empty.textContent=walking?'No matching walks. Try Places.':onlyNew?'No unvisited places found. Clear the filter to see all places.':'No matching places. Try a shorter name.'
      list.append(empty)
    }
    chart.mark(walking&&!text ? shown : undefined,results)
  }
  function tab(walks:boolean){
    walking=walks
    refresh()
    if(query.value)fitSearch()
    else if(walking && shown)chart.focus(shown.path)
    else chart.focus([player])
  }
  function fitSearch() {
    if(!results.length)return
    const first=results[0]
    const targets=results.filter(p=>dist(p.pos,first.pos)<730).slice(0,8)
    chart.focus(targets.map(p=>p.pos))
  }
  query.oninput=()=>{
    onlyNew=false
    if(!query.value){tab(walking);return}
    const term=simplify(query.value)
    walking=words.some(w=>w.includes(term))&&!places.some(p=>possible(term,p.title))
    refresh()
    fitSearch()
  }
  query.onkeydown=e=>{
    if(e.code==='Enter')results[0]?.pick()
    if(e.code==='ArrowDown'){
      e.preventDefault()
      list.querySelector('button')?.focus()
    }
  }
  trails.onclick=()=>tab(true)
  nearby.onclick=()=>tab(false)
  unseen.onclick=()=>{onlyNew=!onlyNew;refresh();if(results.length)fitSearch()}
  return {
    open(p:P,active:Walk,y:number,foot:boolean,feature=false){
      player=p
      ground=y
      onFoot=foot
      onlyNew=false
      query.value=''
      shown=active.direct?undefined:active
      if(active.direct&&foot){
        walking=false
        refresh()
        const place=places.find(v=>v.name===active.name)
        if(place&&range(place.pos)>.82)void plan(place,visit(place))
        else chart.focus([p])
        return
      }
      if(feature)details.add(active)
      tab(feature||active.path.some(q=>dist(p,q)<170))
    },
    hover(pin?:Pin){
      focused?.classList.remove('focus')
      focused=pin&&buttons.get(pin)
      focused?.classList.add('focus')
    }
  }
}
