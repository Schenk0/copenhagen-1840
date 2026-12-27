import {posts} from './mounted/plan'
import {stages} from './hyre/stages'
import {drawPlan,paper} from './cartography'
import {record} from './journal'
import {entries,indexOfCity, type Go, type Pin, type SelectWalk} from './atlas'
import {morning, type Walk} from './walks'
import { type P, clamp, dist } from './geometry'
import { bounds, namedSites, open, route } from './world'

export const el = (id: string) => document.getElementById(id)!
const plan = el('plan') as HTMLCanvasElement
const mini = el('mini') as HTMLCanvasElement
const atlas = el('atlas')
const walkInk = '#ac4726',
  blue = '#163e54'
function line(g: CanvasRenderingContext2D, p: P[]) {
  g.beginPath()
  for (const [x, z] of p) g.lineTo(x, z)
}
let player: P = route[0],
  heading = 0,
  center: P = [-75, -154],
  zoom = 1
let preview:Walk|undefined=morning
let requested:P[]|undefined
let pins:Pin[]=[]
let targets:Pin[]=[]
let highlight:Pin|undefined
let W = 0,
  H = 0
function draw(g: CanvasRenderingContext2D, w: number, h: number, c: P, scale: number, small: boolean, walk?:Walk) {
  g.save()
  g.fillStyle = paper
  g.fillRect(0, 0, w, h)
  g.translate(w / 2, h / 2)
  g.scale(scale, scale)
  g.translate(-c[0], -c[1])
  drawPlan(g,c,scale,w,h,small)
  g.lineJoin = 'round'
  g.lineCap = 'round'
  const course=requested?.length?(requested[0]===requested[requested.length-1]?requested:[player,...requested]):undefined
  const path=small&&requested?course:walk?.path
  if(path){
    line(g,path)
    g.lineWidth = (small ? 11 : 6) / scale
    g.strokeStyle = '#ffeed0'
    g.stroke()
    g.lineWidth = (small ? 6 : 3.2) / scale
    g.strokeStyle = walkInk
    g.stroke()
  }
  function badge(p: P, num: number) {
    g.save()
    g.translate(...p)
    g.scale(1 / scale, 1 / scale)
    g.beginPath()
    g.arc(0, 0, small ? 8 : 11, 0, 7)
    g.fillStyle = walkInk
    g.fill()
    if (!small) {
      g.strokeStyle = paper
      g.lineWidth = 1.6
      g.stroke()
      g.font = 'bold 12px Georgia'
      g.textAlign = 'center'
      g.fillStyle = 'white'
      g.fillText(String(num), 0, 4)
    }
    g.restore()
  }
  if (!small) {
    targets=[]
    for(const pin of pins){
      const p=pin.pos
      if(Math.abs(p[0]-c[0])*scale>w/2 || Math.abs(p[1]-c[1])*scale>h/2)continue
      if(!pin.step && targets.some(q=>dist(p,q.pos)*scale < (pin.start?30:19))) continue
      targets.push(pin)
    }
    const labels: [string, P][] = [
      ['NYBODER', [438, -1202]],
      ['HOLMEN', [1610, -407]],
      ['NYHAVN', [796, -352]],
      ['CHRISTIANSHAVN', [1085, 309]],
      ['GAMMELHOLM', [550, -43]],
      ['KONGENS HAVE', [-21, -750]],
      ['KASTELLET', [821, -1449]],
      ['KONGENS NYTORV', [431, -431]],
      ['SLOTSHOLMEN', [161, 252]],
      ['VESTERPORT', [-730, 20]],
    ]
    // Lay out lettering in screen units. Give the names along this
    // walk first choice of space, then fit in the surrounding districts.
    const taken=targets.map(({pos})=>({x:pos[0],z:pos[1],half:13}))
    const caption=(label:string,[x,z]:P,station=false)=>{
      const screenX=(x-c[0])*scale+w/2,screenZ=(z-c[1])*scale+h/2
      if(screenX<0||screenZ<0||screenX>w||screenZ>h)return
      const font=station?'bold 15px Georgia':label===label.toUpperCase()?'bold 11px Georgia':'italic 14px Georgia'
      g.font=font
      const half=g.measureText(label).width*.5
      const options=station?[[half+17,0],[-half-17,0],[0,-25],[0,26]]:[[0,0]]
      for(const [dx,dz] of options){
        const left=screenX+dx-half,right=left+half*2,top=screenZ+dz-10
        if(left<6||right>w-6||top<7||top>h-23||top<57&&(left<62||right>w-130)||top>h-86&&right>w-258)continue
        const u=x+dx/scale,v=z+dz/scale
        if(taken.some(p=>Math.abs(p.x-u)*scale<half+p.half+3&&Math.abs(p.z-v)*scale<22))continue
        taken.push({x:u,z:v,half})
        g.save()
        g.translate(u,v)
        g.scale(1/scale,1/scale)
        g.textAlign='center'
        g.lineWidth=station?4.6:3.5
        g.strokeStyle=station?paper:'#f4e7c9ea'
        g.strokeText(label,0,5)
        g.fillStyle=station?'#632912':'#59432e'
        g.fillText(label,0,5)
        g.restore()
        return
      }
    }
    if(scale>.39 && walk){
      for(const stop of walk.stops)caption(stop.name,stop.pos,true)
    }
    for(const [name,p] of labels)caption(name,p)
    if(scale>.57)for(const l of namedSites)caption(l.name.split(' og ')[0],[l.x,l.z])
  }
  if(small)walk?.stops.forEach((s,i)=>badge(s.pos,i+1))
  else for(const {step,pos,start,visited} of targets){
    if(step){badge(pos,step);continue}
    const [x,y]=pos
    g.beginPath()
    g.arc(x,y,(start?8:4.7)/scale,0,Math.PI*2)
    g.fillStyle=visited?paper:blue
    g.fill()
    g.lineWidth=1.6/scale
    g.strokeStyle=visited?blue:paper
    g.stroke()
    if(start){
      line(g,[[x-1.6/scale,y-3.4/scale],[x+3.45/scale,y],[x-1.6/scale,y+3.4/scale]])
      g.fillStyle=paper
      g.fill()
    }
  }
  // A wider harbour chart makes it possible to spot the next pier
  // from out on the channel. The ring and stock stay in screen units.
  if(small||requested||scale>.35)for(const {berth} of stages){
    if(Math.abs(berth[0]-c[0])*scale>w/2+20||Math.abs(berth[1]-c[1])*scale>h/2+20)continue
    g.save()
    g.translate(...berth)
    const k=(small?1.77:scale<.62?.79:1)/scale
    g.scale(k,k)
    g.lineWidth=1.56
    g.strokeStyle=paper
    g.fillStyle=blue
    g.beginPath()
    g.arc(0,0,9.7,0,7)
    g.fill()
    g.stroke()
    g.beginPath()
    g.arc(0,-4.58,1.52,0,7)
    g.moveTo(0,-3.1)
    g.lineTo(0,5.25)
    g.moveTo(-2.87,-1.27)
    g.lineTo(2.87,-1.27)
    g.moveTo(-5.4,1.5)
    g.bezierCurveTo(-3.78,6.42,3.78,6.42,5.4,1.5)
    g.stroke()
    g.restore()
  }
  if(small||requested||scale>.35)for(const {origin} of posts){
    if(Math.abs(origin[0]-c[0])*scale>w/2+20||Math.abs(origin[1]-c[1])*scale>h/2+20)continue
    g.save()
    g.translate(...origin)
    const k=(small?1.77:scale<.62?.79:1)/scale
    g.scale(k,k)
    g.lineWidth=1.53
    g.strokeStyle=paper
    g.fillStyle='#704329'
    g.beginPath()
    g.arc(0,0,9.7,0,7)
    g.fill()
    g.stroke()
    g.lineWidth=2.04
    g.beginPath()
    g.moveTo(-3.55,-4.76)
    g.bezierCurveTo(-7.3,7.99,7.3,7.99,3.55,-4.76)
    g.moveTo(-4.89,-4.76)
    g.lineTo(-2.87,-4.76)
    g.moveTo(4.89,-4.76)
    g.lineTo(2.87,-4.76)
    g.stroke()
    g.restore()
  }
  if(!small && highlight){
    g.beginPath()
    g.arc(...highlight.pos,15/scale,0,Math.PI*2)
    g.lineWidth=3/scale
    g.strokeStyle=blue
    g.stroke()
  }
  g.translate(...player)
  g.rotate(heading)
  g.scale(1 / scale, 1 / scale)
  if (small) g.scale(2.2, 2.2)
  line(g, [
    [0, -12],
    [8, 9],
    [0, 6],
    [-8, 9],
  ])
  g.closePath()
  g.lineWidth = 2
  g.strokeStyle = '#fff9e2'
  g.stroke()
  g.fillStyle = blue
  g.fill()
  g.restore()
}

export function updateMini(p: P, angle: number, trail:Walk,course:P[]|undefined,y:number) {
  if(!course)record(entries,p,y)
  requested=course
  player = p
  heading = angle
  const g = mini.getContext('2d')!
  g.save()
  g.beginPath()
  g.arc(180, 180, 180, 0, 7)
  g.clip()
  draw(g,360,360,p,course?.476:2.15,true,course?undefined:trail)
  for (const [radius, color, w] of [
    [178, '#f9eac7', 9],
    [171, '#695539', 3],
    [165, '#9b7958', 1],
  ] as const) {
    g.beginPath()
    g.arc(180, 180, radius, 0, 7)
    g.lineWidth = w
    g.strokeStyle = color
    g.stroke()
  }
  g.textAlign = 'center'
  g.font = 'bold 29px Georgia'
  g.lineWidth = 6
  g.strokeStyle = paper
  g.strokeText('N', 180, 49)
  g.fillStyle = '#3b2c1f'
  g.fillText('N', 180, 49)
  g.restore()
}
const pixel = (p: P): P => [(p[0] - W / 2) / zoom + center[0], (p[1] - H / 2) / zoom + center[1]]
function render() {
  const g = plan.getContext('2d')!,
    d = Math.min(devicePixelRatio, 2)
  W = plan.clientWidth
  H = plan.clientHeight
  if(plan.width!==Math.round(W*d)||plan.height!==Math.round(H*d)){
    plan.width = Math.round(W*d)
    plan.height = Math.round(H*d)
  }
  g.setTransform(d,0,0,d,0,0)
  draw(g, W, H, center, zoom, false, preview)
  g.textAlign = 'center'
  g.fillStyle = '#45341f'
  g.font = 'bold 15px Georgia'
  g.lineWidth=3.5
  g.strokeStyle=paper
  g.strokeText('N',33,26)
  g.fillText('N',33,26)
  g.beginPath()
  g.arc(33,47,12,0,Math.PI*2)
  g.stroke()
  g.strokeStyle='#5e472b'
  g.lineWidth=1.1
  g.stroke()
  line(g,[[16,47],[50,47]])
  g.stroke()
  line(g, [
    [33, 29], [28, 48], [33, 63], [38, 48],
  ])
  g.fill()
  line(g,[[33,35],[33,59],[36.5,48]])
  g.fillStyle=paper
  g.fill()
  g.fillStyle='#45341f'
  const step = zoom > 1.5 ? 25 : zoom > 0.7 ? 50 : zoom > 0.32 ? 100 : 200
  g.lineWidth = 2
  g.strokeStyle = '#45341f'
  const x = W - step * zoom - 26
  line(g, [
    [x, 23],
    [x, 28],
    [W - 26, 28],
    [W - 26, 23],
  ])
  g.lineWidth=5
  g.strokeStyle=paper
  g.stroke()
  g.lineWidth=1.7
  g.strokeStyle='#45341f'
  g.stroke()
  g.font = '13px Georgia'
  g.lineWidth=3
  g.strokeStyle=paper
  g.strokeText(step+' m',(x+W-26)/2,45)
  g.fillText(step + ' m', (x + W - 26) / 2, 45)
}

export function bindMap(go:Go, current:()=>Walk, select:SelectWalk,location:()=>{p:P;y:number;foot:boolean}) {
  const hint=el('hover')
  const redraw=()=>{
    el('message').hidden=true
    hint.hidden=true
    highlight=undefined
    render()
  }
  function focus(points:P[]){
    const xs=points.map(p=>p[0]),zs=points.map(p=>p[1])
    const x=Math.min(...xs),z=Math.min(...zs)
    const dx=Math.max(...xs)-x,dz=Math.max(...zs)-z
    zoom=Math.min((plan.clientWidth-88)/Math.max(1,dx),(plan.clientHeight-148)/Math.max(1,dz),1.85)
    zoom=Math.max(.075,zoom)
    center=[x+dx/2,z+dz/2]
    redraw()
  }
  const close=()=>{
    atlas.hidden=true
    if(document.activeElement instanceof HTMLElement)document.activeElement.blur()
  }
  const index=indexOfCity({
    close,focus,
    mark:(walk,places)=>{preview=walk;pins=places;redraw()},
    highlight:pin=>{
      if(atlas.hidden)return
      if(highlight!==pin){ highlight=pin; render() }
    }
  },go,select)
  function toggle(feature?:Walk){
    if(!atlas.hidden){close();return}
    atlas.hidden=false
    const {p,y,foot}=location()
    player=p
    if(foot)record(entries,p,y)
    index.open(p,feature??current(),y,foot,!!feature)
  }
  for(const id of ['map','dial','close'])el(id).onclick=()=>toggle()
  el('fit').onclick=()=>focus([[bounds.west,bounds.north],[bounds.east,bounds.south]])
  el('locate').onclick=()=>focus([player])
  function scale(k: number, p: P) {
    const before = pixel(p)
    zoom = clamp(zoom * k, 0.085, 6)
    const after = pixel(p)
    center = [center[0] + before[0] - after[0], center[1] + before[1] - after[1]]
    redraw()
  }
  el('in').onclick = () => scale(1.6, [W / 2, H / 2])
  el('out').onclick = () => scale(1 / 1.6, [W / 2, H / 2])
  plan.onwheel = (e) => {
    e.preventDefault()
    scale(Math.exp(-e.deltaY * 0.0015), [e.offsetX, e.offsetY])
  }
  const ports:Pin[]=stages.map(s=>({name:s.place+' · Færgebaad',pos:s.berth,pick:()=>{
    go(s.pos,s.angle,.122)
    close()
  }}))
  for(const {visit,origin} of posts)ports.push({name:visit.name,pos:origin,pick:()=>{
    go(visit.pos,visit.angle,visit.pitch)
    close()
  }})
  let down:P|undefined,origin:P
  function hit(q:P){
    let chosen:Pin|undefined
    let gap=16
    for(const p of targets){
      const d=dist(q,p.pos)*zoom
      if(d<gap){gap=d;chosen=p}
    }
    if(requested||zoom>.35)for(const port of ports){
      const d=dist(q,port.pos)*zoom
      if(d<gap){gap=d;chosen=port}
    }
    return chosen
  }
  function hover(pin?:Pin){
    if(pin===highlight)return
    highlight=pin
    index.hover(pin)
    plan.style.cursor=pin?'pointer':'crosshair'
    hint.hidden=!pin
    if(pin){
      hint.textContent=pin.name
      const x=(pin.pos[0]-center[0])*zoom+W/2
      const y=(pin.pos[1]-center[1])*zoom+H/2
      hint.style.left=clamp(x-hint.offsetWidth/2,6,W-hint.offsetWidth-6)+'px'
      hint.style.top=(y<hint.offsetHeight+24?y+20:y-hint.offsetHeight-20)+'px'
    }
    render()
  }
  plan.onpointerdown=e=>{
    down=[e.offsetX,e.offsetY]
    origin=center
    plan.setPointerCapture(e.pointerId)
  }
  plan.onpointermove=e=>{
    if(!down){hover(hit(pixel([e.offsetX,e.offsetY])));return}
    center=[origin[0]+(down[0]-e.offsetX)/zoom,origin[1]+(down[1]-e.offsetY)/zoom]
    redraw()
  }
  plan.onpointerleave=()=>hover()
  plan.onpointercancel=()=>{down=undefined}
  plan.onpointerup=e=>{
    const loc:P=[e.offsetX,e.offsetY]
    const clicked=down && dist(loc,down)<5
    down=undefined
    if(!clicked)return
    const q=pixel(loc),pin=hit(q)
    if(pin){pin.pick();return}
    if(open(q)){
      go(q,heading)
      close()
    }else{
      el('message').textContent='Choose a clear street inside the mapped city.'
      el('message').hidden=false
    }
  }
  addEventListener('resize', () => {
    if (!atlas.hidden) render()
  })
  return toggle
}
