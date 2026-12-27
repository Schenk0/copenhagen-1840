import first from '../../assets/papers/page1.webp'
import second from '../../assets/papers/page2.webp'
import third from '../../assets/papers/page3.webp'
import fourth from '../../assets/papers/page4.webp'
import fifth from '../../assets/papers/page5.webp'
import sixth from '../../assets/papers/page6.webp'

// The coordinates put one of the printed columns in the centre of the desk.
const pages=[
  {src:first,title:'News from the ice',x:.176,y:.231,
    text:'The first column carries word from Frederikshavn. A brig coming home from Greenland reportedly struck ice. Its captain abandoned the seal hunt to save the crew and ship.'},
  {src:second,title:'A reward at No. 101',x:.499,y:.701,
    text:'Look under Efterlysning in the middle column. Someone left a green silk parasol with a white border at Charlottenlund. The finder is asked to go upstairs at Ulfeldts Plads.'},
  {src:third,title:'The coach to the steamer',x:.515,y:.597,
    text:'A coach leaves Copenhagen at six on Sunday and Thursday evenings. In Vordingborg, passengers can board the steamship Løven for Kiel the following morning.'},
  {src:fourth,title:'Arrivals by post',x:.175,y:.083,
    text:'Even the passengers make the news. Skipper Holm from Holbæk and Inspector Kornerup from Roskilde are listed among the arrivals on yesterday’s post route.'},
  {src:fifth,title:'Land outside Nørreport',x:.172,y:.24,
    text:'The supplement opens with auction notices. On Monday afternoon two parcels of the Blaagaard fields come up for sale together or separately.'},
  {src:sixth,title:'A wagon and two horses',x:.177,y:.371,
    text:'Three notices run together in the first column. A board wagon on Silkegade, a red mare on Vesterbro and a horse trained to saddle and harness at the White Swan.'}
]

export function bindIssue(dialog:HTMLDialogElement,clippings:(forSale:boolean)=>void){
  const button=(id:string)=>dialog.querySelector<HTMLButtonElement>('#'+id)!
  const edition=dialog.querySelector<HTMLElement>('#edition')!
  const stage=dialog.querySelector<HTMLElement>('#news-stage')!
  const stock=dialog.querySelector<HTMLElement>('#news-stock')!
  const image=dialog.querySelector<HTMLImageElement>('#impression')!
  const smaller=button('smaller'),larger=button('larger'),retry=button('reload-sheet')
  const help=dialog.querySelector<HTMLElement>('#paper-help')!
  const text=(id:string,value:string)=>{edition.querySelector('#'+id)!.textContent=value}
  let index=0,scale=1
  let drag:{id:number;x:number;y:number;left:number;top:number;moved:boolean}|undefined
  const centre=()=>({x:stage.clientWidth*.5,y:stage.clientHeight*.5})

  function place(zoom:number,point=centre(),target?:{x:number;y:number}){
    if(edition.hidden||!image.naturalWidth||!stage.clientWidth||!stage.clientHeight)return
    const box=stock.getBoundingClientRect(),at=stage.getBoundingClientRect()
    const anchor=target??{
      x:(point.x+at.left-box.left)/box.width,
      y:(point.y+at.top-box.top)/box.height
    }
    const fit=Math.min(stage.clientWidth/image.naturalWidth,stage.clientHeight/image.naturalHeight)
    const limit=Math.max(2,1.9/fit)
    scale=Math.min(limit,Math.max(1,zoom))
    stock.style.width=Math.floor(image.naturalWidth*fit*scale)+'px'
    stage.scrollLeft=anchor.x*stock.offsetWidth-point.x
    stage.scrollTop=anchor.y*stock.offsetHeight-point.y
    stage.classList.toggle('enlarged',scale>1)
    smaller.disabled=scale===1
    larger.disabled=scale===limit
    help.textContent=scale===1?'Click or tap to enlarge':'Drag to move · Click to fit'
  }

  function show(n:number){
    index=(n+pages.length)%pages.length
    const page=pages[index]
    drag=undefined
    scale=1
    text('page-head',page.title)
    button('all-sales').hidden=index<4
    text('news-count',index<4?'Four walks from page 2':'Three walks from page 6')
    text('news-section',index<4?'Lost property':'For sale')
    text('page-text',page.text)
    text('page-count',(index<4?'Page ':'Supplement · ')+(index+1)+' of '+pages.length)
    edition.querySelector('.reading-note')!.scrollTop=0
    retry.hidden=true
    help.hidden=false
    help.textContent='Opening the page…'
    stock.style.visibility='hidden'
    image.alt='Kjøbenhavns Adressecomptoirs Efterretninger, 10 June 1840. '+(index<4?'Page ':'Supplement page ')+(index+1)+'.'
    image.src=page.src
  }

  image.onload=()=>{
    place(1,centre(),{x:.5,y:.5})
    stock.style.visibility='visible'
  }
  image.onerror=()=>{
    help.hidden=true
    retry.hidden=false
  }
  retry.onclick=()=>show(index)
  button('news-walks').onclick=()=>clippings(index>=4)
  button('earlier-page').onclick=()=>show(index-1)
  button('later-page').onclick=()=>show(index+1)
  button('read-line').onclick=()=>{
    if(!image.complete||!image.naturalWidth)return
    const factor=Math.min(stage.clientWidth/image.naturalWidth,stage.clientHeight/image.naturalHeight)
    place(stage.clientWidth/(.373*image.naturalWidth*factor),centre(),pages[index])
  }
  smaller.onclick=()=>place(scale/1.53)
  larger.onclick=()=>place(scale*1.53)
  button('fit-sheet').onclick=()=>place(1)
  const offset=(e:MouseEvent)=>{
    const box=stage.getBoundingClientRect()
    return {x:e.clientX-box.left,y:e.clientY-box.top}
  }
  stage.onwheel=e=>{
    if(e.ctrlKey||e.metaKey)return
    e.preventDefault()
    const delta=e.deltaMode?e.deltaY*28:e.deltaY
    place(scale*Math.exp(-Math.max(-180,Math.min(180,delta))*.00294),offset(e))
  }
  stage.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    stage.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:stage.scrollLeft,top:stage.scrollTop,moved:false}
  }
  stage.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return
    const x=e.clientX-drag.x,y=e.clientY-drag.y
    if(!drag.moved&&x*x+y*y<16)return
    drag.moved=true
    stage.scrollLeft=drag.left-x
    stage.scrollTop=drag.top-y
  }
  stage.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return
    if(!drag.moved)place(scale>1?1:3.37,offset(e))
    drag=undefined
  }
  stage.onlostpointercapture=()=>{drag=undefined}
  dialog.addEventListener('keydown',e=>{
    if(edition.hidden||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return
    switch(e.key){
      case 'ArrowRight':show(index+1);break
      case 'ArrowLeft':show(index-1);break
      case '+':case '=':place(scale*1.53);break
      case '-':place(scale/1.53);break
      case '0':place(1);break
      default:return
    }
    e.preventDefault()
  })
  new ResizeObserver(()=>place(scale)).observe(stage,{box:'border-box'})
  return show
}
