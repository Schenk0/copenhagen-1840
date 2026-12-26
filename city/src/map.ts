import {paths,drives} from './glacis/site'
import {visits} from './survey'
import {exchangeAxis,stage} from './boursePlan'
import {fishOutline} from './landing'
import { type P, clamp, dist } from './geometry'
import { houses, bridges, green, landmarks, namedSites, open, route, stops, water } from './world'

export const el = (id: string) => document.getElementById(id)!
const plan = el('plan') as HTMLCanvasElement
const mini = el('mini') as HTMLCanvasElement
const atlas = el('atlas')
const walkInk = '#ac4726',
  blue = '#163e54',
  paper = '#f2e6c6'
const base = document.createElement('canvas')
base.width = 4000
base.height = 3448
const bg = base.getContext('2d')!
function line(g: CanvasRenderingContext2D, p: P[]) {
  g.beginPath()
  for (const [x, z] of p) g.lineTo(x, z)
}
function paintMap() {
  bg.fillStyle = paper
  bg.fillRect(0, 0, base.width, base.height)
  bg.scale(0.8, 0.8)
  bg.translate(2500, 2500)
  function poly(p: P[], fill: string, ink?: string) {
    line(bg, p)
    bg.closePath()
    bg.fillStyle = fill
    bg.fill()
    if (ink) {
      bg.strokeStyle = ink
      bg.lineWidth = 0.64
      bg.stroke()
    }
  }
  for (const p of green) poly(p, '#c7c594')
  for(const path of [...paths,...drives]){
    line(bg,path)
    bg.lineWidth=drives.includes(path)?9:2.99
    bg.strokeStyle=paper
    bg.stroke()
  }
  for (const p of water) poly(p, '#92b4b1')
  poly(fishOutline,paper)
  for (const [, p] of houses) poly(p, '#b6a384', '#8e7c61')
  for (const l of landmarks) for (const p of l.footprints) poly(p, '#786349', '#5d4834')
  for (const [x, z, u, v, w] of bridges) {
    line(bg, [
      [x, z],
      [u, v],
    ])
    bg.lineWidth = w
    bg.strokeStyle = paper
    bg.stroke()
  }
}
paintMap()
let player: P = route[0],
  heading = 0,
  center: P = [-75, -154],
  zoom = 1
let W = 0,
  H = 0
function draw(g: CanvasRenderingContext2D, w: number, h: number, c: P, scale: number, small: boolean) {
  g.save()
  g.fillStyle = paper
  g.fillRect(0, 0, w, h)
  g.translate(w / 2, h / 2)
  g.scale(scale, scale)
  g.translate(-c[0], -c[1])
  g.drawImage(base, -2500, -2500, 5000, 4310)
  g.lineJoin = 'round'
  g.lineCap = 'round'
  line(g, route)
  g.lineWidth = (small ? 11 : 5) / scale
  g.strokeStyle = '#ffeed0'
  g.stroke()
  g.lineWidth = (small ? 6 : 2.7) / scale
  g.strokeStyle = walkInk
  g.stroke()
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
    const occupied: P[] = []
    for (const [label, p] of [
      ...labels,
      ...(zoom > 0.46 ? namedSites.map((l): [string, P] => [l.name.split(' og ')[0], [l.x, l.z]]) : []),
    ]) {
      if (
        occupied.some((q) => Math.abs(p[0] - q[0]) * zoom < 159 && Math.abs(p[1] - q[1]) * zoom < 22) ||
        stops.some((s) => dist(s.pos, p) * zoom < 40)
      )
        continue
      occupied.push(p)
      g.save()
      g.translate(...p)
      g.scale(1 / scale, 1 / scale)
      g.font = label === label.toUpperCase() ? 'bold 11px Georgia' : 'italic 14px Georgia'
      g.textAlign = 'center'
      g.lineWidth = 3.5
      g.strokeStyle = '#f4e7c9ea'
      g.strokeText(label, 0, 0)
      g.fillStyle = '#59432e'
      g.fillText(label, 0, 0)
      g.restore()
    }
  }
  stops.forEach((s, i) => badge(s.pos, i + 1))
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

export function updateMini(p: P, angle: number) {
  player = p
  heading = angle
  const g = mini.getContext('2d')!
  g.save()
  g.beginPath()
  g.arc(180, 180, 180, 0, 7)
  g.clip()
  draw(g, 360, 360, p, 2.15, true)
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
  plan.width = W * d
  plan.height = H * d
  g.scale(d, d)
  draw(g, W, H, center, zoom, false)
  g.textAlign = 'center'
  g.fillStyle = '#45341f'
  g.font = 'bold 16px Georgia'
  g.fillText('N', 31, 31)
  line(g, [
    [31, 38],
    [26, 57],
    [31, 54],
    [36, 57],
  ])
  g.fill()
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
  g.stroke()
  g.font = '13px Georgia'
  g.fillText(step + ' m', (x + W - 26) / 2, 45)
}

export function bindMap(go: (p: P, angle: number, pitch?: number, height?: number) => void) {
  const summary = el('desc').textContent
  function toggle() {
    atlas.hidden = !atlas.hidden
    if (!atlas.hidden) {
      el('message').hidden = true
      el('desc').textContent = summary
      if (dist(player, [-79, -158]) < 223) {
        center = [-79, -158]
        zoom = Math.min(plan.clientWidth / 560, plan.clientHeight / 500)
      } else {
        center = player
        zoom = 0.83
      }
      render()
    }
  }
  function visit(i: number) {
    go(stops[i].pos, stops[i].angle)
    atlas.hidden = true
  }
  stops.forEach((s, i) => {
    const button = document.createElement('button')
    button.innerHTML = '<b>0' + (i + 1) + '</b>' + s.name
    button.onclick = () => visit(i)
    button.onmouseenter = () => {
      el('desc').textContent = s.detail
    }
    button.onmouseleave = () => {
      el('desc').textContent = summary
    }
    el('list').append(button)
  })
  const extras: [string, P, number, number?, number?][] = [
    ['Nyhavn · Ved bolværket', [600, -367], 2.41],
    ['Højbro Plads · Flower sellers', [71.946, -43.298], 2.269],
    ['Højbro Plads · Water pump', [82.131, -42.313], 2.032],
    ['Gammel Strand · Fish market', [36, -23], 4.11],
    ['Gammel Strand · Live fish tubs', [5.67, -6.349], 1.771],
    ['Fiskegangen · Landing steps', [3.405, 1.936], 1.114],
    ['Børsen · Schubothes Boghandel',exchangeAxis.point(13.13,5.559),Math.atan2(-exchangeAxis.dz,-exchangeAxis.dx)],
    ['Børsen · Auktionssalen',exchangeAxis.point(stage-.387,.025),Math.atan2(-exchangeAxis.dz,-exchangeAxis.dx)],
    ['Christianshavn', [990, 515], 0.32],
  ]
  for(const {name,pos,angle,pitch,height} of visits)extras.push([name,pos,angle,pitch,height])
  const select = el('excursion') as HTMLSelectElement
  extras.forEach(([name], i) => select.add(new Option(name, String(i))))
  select.onchange = () => {
    if (!select.value) return
    const [, q, a, pitch, height] = extras[Number(select.value)]
    select.selectedIndex = 0
    go(q, a, pitch, height)
    atlas.hidden = true
  }
  for (const id of ['map', 'dial', 'close']) el(id).onclick = toggle
  el('fit').onclick = () => {
    center = [374, -450]
    zoom = Math.min(W / 2780, H / 2970)
    render()
  }
  function scale(k: number, p: P) {
    const before = pixel(p)
    zoom = clamp(zoom * k, 0.085, 6)
    const after = pixel(p)
    center = [center[0] + before[0] - after[0], center[1] + before[1] - after[1]]
    render()
  }
  el('in').onclick = () => scale(1.6, [W / 2, H / 2])
  el('out').onclick = () => scale(1 / 1.6, [W / 2, H / 2])
  plan.onwheel = (e) => {
    e.preventDefault()
    scale(Math.exp(-e.deltaY * 0.0015), [e.offsetX, e.offsetY])
  }
  let down: P | undefined, origin: P
  plan.onpointerdown = (e) => {
    down = [e.offsetX, e.offsetY]
    origin = center
    plan.setPointerCapture(e.pointerId)
  }
  plan.onpointermove = (e) => {
    if (!down) return
    center = [origin[0] + (down[0] - e.offsetX) / zoom, origin[1] + (down[1] - e.offsetY) / zoom]
    render()
  }
  plan.onpointercancel = () => {
    down = undefined
  }
  plan.onpointerup = (e) => {
    const loc: P = [e.offsetX, e.offsetY],
      q = pixel(loc)
    const clicked = down && dist(loc, down) < 5
    down = undefined
    if (!clicked) return
    const index = stops.findIndex((s) => dist(s.pos, q) * zoom < 13)
    if (index >= 0) {
      visit(index)
      return
    }
    if (open(q)) {
      go(q, heading)
      atlas.hidden = true
    } else {
      el('message').textContent = 'Choose a clear street inside the mapped city.'
      el('message').hidden = false
    }
  }
  addEventListener('resize', () => {
    if (!atlas.hidden) render()
  })
  return toggle
}
