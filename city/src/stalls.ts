import * as T from 'three'
import { Batch, frame, random, type V } from './geometry'
import { paint } from './materials'
import { timber as aged,metal } from './siding'
import { canvas } from './shop'
import { rod } from './moulding'
import { dress } from './models'
import { merchandise,shadeCounters,type Trade } from './display'
import { prop } from './world'
import {resident} from './crowd'
import boards from '../assets/market/weathered_planks_diff_1k.jpg'
import grain from '../assets/market/weathered_planks_nor_gl_1k.jpg'

import { marketAxis, marketAngle } from './ulfeldt'
// Berner pp. 152–157. Combine the summer photograph with H. C. Stilling’s
// reverse view and the 1842 count. These are estimated positions in metres
// right and forward of the pillar, followed by angle, frontage and depth.
type Stall = [number, number, number, number, number, Trade]
const stalls: Stall[] = [
  [2.91, -2.36, 95, 3.8, 2.4, 'dealer'],
  [-5.46, -1.34, 88, 4.0, 2.65, 'dealer'],
  [-4.47, 6.12, 179, 4.55, 2.35, 'dealer'],
  [-0.463, 6.23, 89, 3.8, 2.25, 'produce'],
  [-4.25, 9.69, 0, 4.4, 2.45, 'dealer'],
  [0.083, 10.38, -2, 3.4, 2.35, 'butcher'],
  [-10.3, 1.9, 113, 4.35, 2.8, 'produce'],
  [-9.34, 6.55, 105, 4.35, 2.6, 'dealer'],
  [-8.26, 12.33, 91, 4.0, 2.5, 'butcher'],
  [-8.26, 17.1, 81, 4.1, 2.8, 'produce'],
  [-9.14, 21.68, 79, 4.1, 2.3, 'butcher'],
  [-8.3, 26.24, 91, 3.7, 2.5, 'dealer'],
  [-11.21, 12.48, -90, 3.8, 2.6, 'butcher'],
  [-11.46, 17.46, -100, 4.35, 2.54, 'butcher'],
  [-12.21, 22.17, -98, 3.7, 2.33, 'butcher'],
  [-17.2, 9.38, -110, 4.4, 2.4, 'dealer'],
  [-18.64, 4.78, -109, 4.1, 2.5, 'butcher'],
  [-20.0, 0.28, -110, 4.15, 2.4, 'butcher'],
  [-21.45, -4.26, -104, 4.0, 2.2, 'produce'],
  [-17.85, -4.67, 71, 4.4, 2.3, 'butcher'],
  [-14.14, -5.22, 91, 4.2, 2.4, 'produce'],
  [-10.6, -4.82, 86, 3.45, 2.14, 'dealer'],
  [-11.34, -9.02, 175, 3.92, 2.35, 'butcher'],
  [-6.84, -6.25, 91, 4.2, 2.6, 'produce'],
  [-11.63, -15.08, -79, 4.1, 2.4, 'dealer'],
  [-11.22, -19.94, -87, 4.4, 2.5, 'butcher'],
  [-6.46, -16.33, 91, 3.8, 2.5, 'butcher'],
  [-16.59, 0.23, 73, 3.7, 2.35, 'butcher'],
  [-15.04, 4.74, 70, 3.5, 2.2, 'produce'],
]
const shuttered = new Set([3, 5, 7, 11, 13, 16, 17, 19, 20, 22, 24, 27])
const curved = new Set([1, 4, 8, 10, 14, 18, 19, 22, 25])
const iron = 0x473b30
const wash = [0xfff8e9, 0xc5c1bb, 0xb7d2ca, 0xd4a17c, 0xcfbfa8, 0xb0bab3]

function timber() {
  const loader = new T.TextureLoader()
  const map = loader.load(boards),
    normalMap = loader.load(grain)
  for (const t of [map, normalMap]) {
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.anisotropy = 4
  }
  map.colorSpace = T.SRGBColorSpace
  return new T.MeshStandardMaterial({
    map,
    normalMap,
    color: new T.Color(1.86, 1.71, 1.53),
    normalScale: new T.Vector2(0.56, 0.56),
    roughness: 0.89,
    side: T.DoubleSide,
    vertexColors: true,
  })
}

// Chalk and faded paint are confined to the shutters and signboards.
function graphic(parent: T.Group, corners: [V, V, V, V], paintSign: (c: CanvasRenderingContext2D) => void) {
  const map = paint(512, 512, paintSign, 12)
  const decal = new Batch()
  decal.quad(0xffffff, ...corners)
  decal.mesh(parent, new T.MeshLambertMaterial({ map, side: T.DoubleSide, alphaTest: 0.32 }), false)
}

export function ulfeldtsMarket(parent: T.Group) {
  const wood = new Batch(),
    details = new Batch(),
    shadows = new Batch(),
    counters = new Batch(), fittings = new Batch(), cloth = new Batch(),
    r = random(101)
  for (const [id, [x, z, deg, w, d, trade]] of stalls.entries()) {
    const yaw = marketAngle + (deg * Math.PI) / 180
    const f = frame(marketAxis.point(x, z), Math.cos(yaw), Math.sin(yaw))
    const { pos, point } = f
    const end = w * 0.5,
      front = d * 0.5,
      eaves = 2.1 + r() * 0.13,
      rise = 0.57 + r() * 0.33
    const open = !shuttered.has(id),
      bowed = curved.has(id)
    const color = wash[Math.floor(r() * wash.length)]
    const box = (c: number, x: number, h: number, n: number, w: number, y: number, d: number) =>
      (c===iron?fittings:details).box(c, f, x, h, n, w, y, d)
    const frontEdge = front + (open ? 0.24 : 0.04)
    prop([point(-end, -front), point(end, -front), point(end, frontEdge), point(-end, frontEdge)])
    shadows.quad(
      0xffffff,
      pos(-end - 0.59, 0.039, -front - 0.61),
      pos(-end - 0.59, 0.039, front + 0.61),
      pos(end + 0.59, 0.039, front + 0.61),
      pos(end + 0.59, 0.039, -front - 0.61)
    )
    // Cut openings into the actual shell. There is room inside for the seller.
    for (const s of [-1, 1]) {
      const x = s * end
      wood.quad(
        color,
        pos(x, 0.055, -front),
        pos(x, eaves, -front),
        pos(x, eaves, front),
        pos(x, 0.055, front),
        d / 2,
        eaves / 2
      )
      box(0x443322, 0, 0.123, s * front, w + 0.09, 0.166, 0.14)
      box(0x473326, x, 0.14, 0, 0.135, 0.1, d)
      box(0x543b24, 0, eaves - 0.059, s * front, w + 0.18, 0.135, 0.15)
      for (const t of [-1, 1]) box(0x513722, x, 0.5 * eaves, t * front, 0.105, eaves, 0.1)
      for (const y of [0.48, 1.63]) {
        box(0x493523, x + s * 0.016, y, 0, 0.049, 0.079, d)
        for (const n of [-0.77, 0.77]) box(iron, x + s * 0.053, y, n, 0.025, 0.037, 0.036)
      }
    }
    for (const s of [-1, 1]) {
      const h = s === 1 && open ? 0.85 : eaves
      wood.quad(
        color,
        pos(-end, 0.06, s * front),
        pos(-end, h, s * front),
        pos(end, h, s * front),
        pos(end, 0.06, s * front),
        w / 2,
        h / 2
      )
    }
    if (open) {
      // A few linen sunshades with a sagging hem and two diagonal stays.
      if ((trade === 'produce' || id === 26 || id === 21) && id !== 28) {
        const shade = trade === 'produce' ? 0xe8ddba : 0xc2b393
        const stripe = trade === 'produce' ? 0x615e47 : 0x854938
        function hemline(i: number, depth: number, hem = 0) {
          const t = i / 72
          const sag = 0.096 * Math.sin(Math.PI * t) + 0.016 * Math.sin(i * 1.07) +.006*Math.sin(i*2.7)
          return pos((t - 0.5) * w, eaves + 0.14 - (0.17 + sag) * depth - hem, front + 0.075 + depth * 0.91+.147*hem*Math.sin(i*1.07))
        }
        for (let i = 0; i < 72; i++) {
          const tint = i===3||i===6||i===65||i===68 ? stripe : shade
          cloth.quad(tint, hemline(i, 1), hemline(i, 0), hemline(i + 1, 0), hemline(i + 1, 1), w/72,.931)
          cloth.quad(tint, hemline(i, 1, 0.114), hemline(i, 1), hemline(i + 1, 1), hemline(i + 1, 1, 0.114),w/72,.114)
          cloth.quad(stripe,hemline(i,1,.125),hemline(i,1,.114),hemline(i+1,1,.114),hemline(i+1,1,.125),w/72,.011)
          if(i%12===0)rod(fittings,0x716246,hemline(i,0,.009),hemline(i,1,.012),.009)
        }
        for (const s of [-1, 1]) {
          const u = s * (end - 0.08)
          rod(details,0x796341,pos(u,1.383,front+.012),pos(u,eaves-.087,front+.966),.022,7)
          rod(details,0x68462c,pos(u,eaves-.087,front+.966),pos(u,eaves+.117,front),.02,7)
          box(iron,u,1.437,front+.032,.087,.174,.059)
          rod(fittings,0x4d4235,pos(u,1.449,front+.067),pos(u,1.449,front+.096),.018)
        }
      }
      for(let j=-1;j<2;j++)box([0x86613f,0x906843,0x85603e][j+1],0,.864,front+j*.2,w+.03,.087,.196)
      box(0x8b6845, 0, 0.884, front + 0.3, w + 0.05, 0.052, 0.033)
      box(0x392b21, 0, 1.01, -front + 0.22, w - 0.15, 0.065, 0.36)
      box(0x37291b, 0, 1.59, -front + 0.17, w - 0.15, 0.054, 0.29)
      for(const s of [-1,1]){
        for(const y of [1.01,1.59]){
          rod(details,0x7d5635,pos(s*(end-.49),y-.25,-front+.017),pos(s*(end-.49),y-.025,-front+.23),.022)
        }
        for(const l of [.242,.83]){
          const u=s*end*l
          rod(details,0x65462f,pos(u,.511,front),pos(u,.81,front+.21),.029,5)
          box(iron,u,.886,front+.318,.03,.021,.009)
        }
      }
      merchandise(fittings,counters,f,trade,front,id,end,eaves)
      const worker=trade==='butcher'?(id%3?1:3):trade==='produce'?(id%2?8:9):[2,3,8,5][id%4]
      resident(point(-.13,front-.61),Math.PI-yaw,worker,'tend')
    } else {
      box(0x59402b, 0, 0.91, front, w + 0.09, 0.109, 0.13)
      box(0x4d3c2c, 0, 1.74, front, w + 0.09, 0.089, 0.129)
      // Two plank shutters meet over a forged hasp.
      for(const s of [-1,1]){
        box(0x624732,s*.041,1.322,front+.036,.074,1.771,.061)
        for(const y of [.5,1.586]){
          box(iron,s*(end-.157),y,front+.055,.393,.029,.026)
          box(iron,s*end,y,front+.051,.035,.157,.042)
          for(let j=0;j<3;j++){
            const u=s*(end-.043-.124*j)
            rod(fittings,iron,pos(u,y,front+.069),pos(u,y,front+.081),.009)
          }
        }
      }
      box(iron,.034,1.087,front+.082,.37,.056,.028)
      box(iron,-.034,1.037,front+.111,.072,.089,.045)
    }
    if(id===0||id===6||id===21||id===26||id===8){
      const s=deg<0?-1:1
      const u=s*(end+.21),z=front-.26
      rod(fittings,iron,pos(s*end,2.035,z),pos(u+s*.041,2.035,z),.014,7)
      rod(fittings,iron,pos(s*end,1.873,z),pos(u,2.035,z),.011)
      box(iron,s*(end+.025),1.966,z,.071,.26,.055)
      dress(f)('lantern',u,1.526,z,.67+1.516*id,.984)
    }
    // Raised timber ribs follow either a pitched or a barrel-vaulted roof.
    const count = bowed ? 8 : 2,
      half = front + 0.14,
      edge = end + 0.115
    const profile = (i: number, u: number, lift = 0) => {
      const t = (2 * i) / count - 1
      const riseFraction = bowed ? Math.cos(t * Math.PI * 0.5) : 1 - Math.abs(t)
      return pos(u, eaves + lift + rise * riseFraction, t * half)
    }
    const roof = bowed ? 0xa9aba8 : r() < 0.44 ? 0xdaaca0 : 0xc9b9a2
    for (let j = 0; j < count; j++) {
      for (const t of [-1, 1]) {
        details.tri(0x503b28, pos(t * end, eaves, 0), profile(j, t * end), profile(j + 1, t * end))
        details.quad(
          0x423629,
          profile(j, t * edge),
          profile(j, t * edge, -0.097),
          profile(j + 1, t * edge, -0.097),
          profile(j + 1, t * edge)
        )
      }
      wood.quad(
        roof,
        profile(j, -edge),
        profile(j + 1, -edge),
        profile(j + 1, edge),
        profile(j, edge),
        w / 2,
        d / count / 2
      )
      for (let u = -edge + 0.06; u < edge; u += bowed ? 0.69 : 0.29) {
        details.quad(
          bowed ? 0x372f28 : 0x59483a,
          profile(j, u, 0.023),
          profile(j + 1, u, 0.023),
          profile(j + 1, u + 0.034, 0.023),
          profile(j, u + 0.034, 0.023)
        )
      }
    }
    if (!bowed) box(0x493624, 0, eaves + rise, 0, w + 0.26, 0.098, 0.14)
    // The chalk man on a gable, and a secondhand dealer’s lettering,
    // are both visible in the surviving summer photograph.
    if (id === 1) {
      graphic(
        parent,
        [
          pos(end + 0.06, 0.21, -0.85),
          pos(end + 0.06, 1.87, -0.85),
          pos(end + 0.06, 1.87, front),
          pos(end + 0.06, 0.21, front),
        ],
        (g) => {
          g.strokeStyle = '#e7e1ca'
          g.lineCap = 'round'
          g.beginPath()
          g.ellipse(255, 118, 36, 49, 0, 0, Math.PI * 2)
          g.stroke()
          g.moveTo(207, 89)
          g.lineTo(299, 89)
          g.moveTo(216, 83)
          g.lineTo(232, 57)
          g.lineTo(278, 54)
          g.lineTo(295, 83)
          g.moveTo(91, 258)
          g.quadraticCurveTo(282, 65, 494, 225)
          g.moveTo(213, 190)
          g.lineTo(180, 349)
          g.lineTo(319, 349)
          g.lineTo(282, 186)
          g.moveTo(217, 354)
          g.lineTo(198, 466)
          g.lineTo(151, 469)
          g.moveTo(282, 354)
          g.lineTo(313, 469)
          g.lineTo(370, 470)
          g.moveTo(126, 232)
          g.lineTo(111, 476)
          g.lineWidth = 7
          g.globalAlpha = 0.78
          g.stroke()
        }
      )
    }
    if (id === 0)
      graphic(
        parent,
        [
          pos(end + 0.058, 0.62, -0.69),
          pos(end + 0.058, 1.4, -0.69),
          pos(end + 0.058, 1.4, 0.69),
          pos(end + 0.058, 0.62, 0.69),
        ],
        (g) => {
          g.font = '110px Georgia, serif'
          g.fillStyle = 'rgba(227,217,193,.63)'
          g.rotate(0.056)
          g.fillText('A   H', 72, 142)
          g.font = '130px Georgia, serif'
          g.fillText('C. F.', 101, 381)
        }
      )
    if (id === 2)
      graphic(
        parent,
        [
          pos(1.47, 1.93, front + 0.091),
          pos(1.47, 2.164, front + 0.091),
          pos(-1.47, 2.164, front + 0.091),
          pos(-1.47, 1.93, front + 0.091),
        ],
        (g) => {
          g.fillStyle = '#322922'
          g.fillRect(0, 0, 512, 512)
          g.scale(1, 9)
          g.fillStyle = '#d5c3a3'
          g.font = '36px Georgia, serif'
          g.textAlign = 'center'
          g.fillText('M A R S K A N D I S E R', 256, 40)
        }
      )
  }
  wood.mesh(parent, timber())
  details.mesh(parent, aged)
  fittings.mesh(parent,metal)
  cloth.mesh(parent,canvas)
  shadeCounters(parent,counters)
  const map = paint(96, 96, (g) => {
    for (let i = 0; i < 16; i++) {
      g.fillStyle = 'rgba(23,16,9,.072)'
      g.fillRect(i, i, 96 - i * 2, 96 - i * 2)
    }
  })
  map.wrapS = map.wrapT = T.ClampToEdgeWrapping
  shadows.mesh(
    parent,
    new T.MeshBasicMaterial({ map, transparent: true, side: T.DoubleSide, depthWrite: false }),
    false
  )
}
