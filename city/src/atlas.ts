import type {Visit} from './district'
import {exchangeAxis, stage} from './boursePlan'
import {dist, type P} from './geometry'
import {viewpoints} from './world'
import {metres, walks, type Walk} from './walks'
import plates from '../assets/walks.webp'

export type Pin = {name:string; pos:P; pick:()=>void; step?:number; start?:boolean}
export type Go = (p:P, angle:number, pitch?:number, height?:number)=>void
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
const entries:Visit[]=[...viewpoints, ...stalls.map(([name,pos,angle])=>({name,pos,angle,detail:''}))]

// Accept the historical spelling, modern Danish and plain keyboard variants.
const simplify=(s:string)=>s.toLowerCase().replaceAll('æ','ae').replaceAll('ø','o')
  .replaceAll('å','aa').replaceAll('oe','o').replaceAll('aa','a')
  .normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()
const places=entries.map(v=>({...v,title:simplify(v.name),description:simplify(v.detail)}))
const words=walks.map(w=>simplify(w.name+' '+w.stops.map(s=>s.name).join(' ')))

export function indexOfCity(chart:Chart,go:Go,select:SelectWalk) {
  const list=document.getElementById('list')!
  const query=document.getElementById('query') as HTMLInputElement
  const trails=document.getElementById('trails')!
  const nearby=document.getElementById('places')!
  let player:P=[0,0]
  let walking=true
  let shown:Walk|undefined
  let results:Pin[]=[]
  const buttons=new Map<Pin,HTMLButtonElement>()
  const details=new Set<Walk>()
  const possible=(needle:string,title:string)=>title.includes(needle)||title.replaceAll('ae','a').includes(needle.replaceAll('ae','a'))
  const rows=Math.ceil(walks.length/4)
  list.style.setProperty('--plate-height',rows*100+'%')
  list.style.setProperty('--plates','url("'+plates+'")')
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
    return {name:place.name,pos:place.pos,pick:()=>{
      go(place.pos,place.angle,place.pitch,place.height)
      chart.close()
    }}
  }
  function itinerary(w:Walk){
    const first=w.stops[0],last=w.stops[w.stops.length-1]
    const pin:Pin={name:w.name,pos:first.pos,pick:()=>choose(w),start:true}
    const selected=w===shown && !simplify(query.value)
    const index=walks.indexOf(w)
    const btn=button(w.name,pin,selected?'entry selected':'entry overview')
    const view=document.createElement('i')
    view.className='plate'
    const column=index%4
    const offset=selected ? column/3 : (2.125*column+.5625)/7.5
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
  function refresh(){
    list.replaceChildren()
    list.scrollTop=0
    results=[]
    buttons.clear()
    const text=simplify(query.value)
    const terms=text.split(' ')
    const found=words.map((_,i)=>i).filter(i=>terms.every(t=>words[i].includes(t)))
    const matches=places.filter(p=>terms.every(t=>possible(t,p.title)||possible(t,p.description)))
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
      for(const match of matches){
        const pin=visit(match)
        results.push(pin)
        const entry=button(pin.name,pin)
        entry.append(extra('span',metres(range(pin.pos))))
      }
    }
    if(!results.length){
      const empty=document.createElement('p')
      empty.textContent=walking?'No matching walks. Try Places.':'No matching places. Try a shorter name.'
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
  return {
    open(p:P,active:Walk){
      player=p
      query.value=''
      shown=active
      tab(active.path.some(q=>dist(p,q)<170))
    },
    hover(pin?:Pin){
      focused?.classList.remove('focus')
      focused=pin&&buttons.get(pin)
      focused?.classList.add('focus')
    }
  }
}
