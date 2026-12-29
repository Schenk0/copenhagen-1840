import {upstairs} from './upstairs'
import {isUpstairs} from './upperBays'
import {passage} from './backyards/passage'
import {yardPassage} from './backyards/layout'
import {hasEntry, surround} from './entrances'
import { roofForm } from './roofs'
import { empireBrick, frontProfiles, groundWash } from './frontProfiles'
import {roofFurniture,roofline} from './attics'
import {mountGesims} from './gesims'
import * as T from 'three'
import { Batch, type Frame, type P, along, dist } from './geometry'
import { matte, paint } from './materials'
import { glass, glazing } from './windows'
import {distant,distantWall} from './skyline'
import { elevation, lights, windowWidth, masonry, timber, tiles } from './facade'
import {blind,canvas} from './shop'
import { stone } from './siding'
import { designs, streetSide, projecting, type Front } from './designs'
import { nearbyWork } from './frontage'
import { houses, overheadGate } from './world'
import { bayDepth, bayInset, registerFront } from './stoops'

// The more labour-intensive joinery, steps, downpipes and roof furniture are
// generated a city block at a time, as their street comes into view.
type House = { key: string; p: P[]; seed: number }
type Block = { center: P; houses: House[]; shell?: T.Group; details?: T.Group; distant?: T.Mesh; shellVertices?: number }
const blocks = new Map<number, Block>()
for (const [seed, [key, p]] of houses.entries()) {
  const facade=designs[seed]
  if(facade.madeByHand)continue
  mountGesims(facade,p)
  registerFront(facade)
  if(facade.entry?.passage){
    const through=yardPassage(facade.seed,p)
    if(through)overheadGate(through.ring,facade.entry.top-facade.entry.rise-.124)
  }
  const x = Math.floor(p[0][0] / 82),
    z = Math.floor(p[0][1] / 82)
  const id = x + z * 100
  if (!blocks.has(id)) blocks.set(id, { center: [x * 82 + 41, z * 82 + 41], houses: [] })
  blocks.get(id)!.houses.push({ key, p, seed })
}

// The ground edge fades towards the road to ground the building in shadow.
const contact = matte(
  paint(2, 64, (g) => {
    const fade = g.createLinearGradient(0, 0, 0, 64)
    fade.addColorStop(0, '#2d1f1100')
    fade.addColorStop(1, '#2d1f11a1')
    g.fillStyle = fade
    g.fillRect(0, 0, 2, 64)
  })
)
contact.transparent = true
contact.depthWrite = false
const bookshop = 'Wahlske Boghandling'
const ads: Record<string, string> = {
  'Frimands:123': 'BRYGGERIE',
  'Strand:16': 'AUCTION   •   16',
  'Frimands:101': 'KLEINSMED',
  'Frimands:118': bookshop,
  'Frimands:107': 'HANDEL',
}
const signs = new Map<string, T.Material>()
function shop(g: T.Group, text: string, f: Frame, u: number, width: number, h: number) {
  if (!signs.has(text)) {
    const map = paint(
      512,
      80,
      (c) => {
        c.fillStyle = text === bookshop ? '#171a18' : '#26332c'
        c.fillRect(0, 0, 512, 80)
        c.strokeStyle = '#c9a868'
        c.lineWidth = 3
        c.strokeRect(5, 5, 502, 70)
        const gold = c.createLinearGradient(0, 14, 0, 66)
        gold.addColorStop(0, '#e1ac55')
        gold.addColorStop(0.46, '#fff0ab')
        gold.addColorStop(0.7, '#c89141')
        gold.addColorStop(1, '#e1bd76')
        c.fillStyle = gold
        c.font = 'bold 47px Georgia, serif'
        c.textAlign = 'center'
        c.fillText(text, 256, 55, 469)
      },
      12
    )
    signs.set(text, matte(map))
  }
  const face = new Batch(),
    { pos } = f,
    w = Math.min(width * 0.85, text === bookshop ? 3.25 : 3.8) * 0.5
  face.quad(
    0xffffff,
    pos(u + w, h - 0.26, 0.18),
    pos(u + w, h + 0.26, 0.18),
    pos(u - w, h + 0.26, 0.18),
    pos(u - w, h - 0.26, 0.18)
  )
  face.mesh(g, signs.get(text)!, false)
}

function build(block: Block, details: boolean) {
  const g = new T.Group(),
    trim = new Batch(),
    shades = new Batch(),
    roof = new Batch(),
    walls = new Batch(),
    panes = new Batch(),
    linen = new Batch(),
    joinery = new Batch()
  function drawFront(front:Front, primary:boolean){
    const {key,seed,room,hasBay,shutter,entry,w,face,floors,y,base,h,edge,sash,join,bays,bw,door}=front
    const { pos } = face
    const box = (c: number, u: number, v: number, n: number, x: number, y: number, d: number) =>
      joinery.box(c, face, u, v, n, x, y, d)
    const cap=front.gable?roofline(front).windows[0]:undefined
    const eaves=cap?[[0,cap.x-cap.half],[cap.x+cap.half,w]]:[[0,w]]
    for(const [l,r] of eaves){
      if(r-l<.071)continue
      const centre=(l+r)/2, width=r-l
      box(0x6a5441,centre,h+.04,.08,width+.183,.15,.46)
      box(edge,centre,h-.13,.06,width+.06,.19,.317)
      box(0x634f3f,centre,h-.279,.038,width,.053,.141)
      box(edge,centre,h-.23,.052,width,.078,.191)
      box(edge,centre,h-.033,.189,width+.16,.073,.272)
    }
    const plinth=entry?[[0,door-entry.width],[door+entry.width,w]]:[[0,w]]
    for(const [a,b] of plinth)if(b-a>.001)box(0x95816e, (a+b)/2, base, .01, b-a, .12, .13)
    // No. 105 has exposed iron anchors. No. 110 gained its belt around 1860.
    if (floors > 2 && front.address?.lot !== 105 && front.address?.lot !== 110) {
      box(edge, w / 2, base + y, 0.04, w, 0.14, 0.21)
      box(0x907c63, w / 2, base + y - 0.091, 0.035, w, 0.051, 0.14)
    }
    // Projected casements catch the early light over the street. Thin putty
    // beads and the finer glazing bars live in the pane material.
    const storey = (h - base) / floors,
      half = windowWidth(bw)
    const inset = -0.002 * (seed % 9)
    for (let i = 0; i < bays; i++) {
      const u = (i + 0.5) * bw
      for (let j = 0; j < floors; j++) {
        if (j === 0 && hasEntry(entry,u)) continue
        const {y:regular,head} = lights(base,storey,j,floors)
        const light=entry?.workLight,work=j===0&&light?.bay===i
        const height=work?light.sill:regular
        const l = u - half,
          r = u + half
        // The narrow oblique sun blinds in the Neubourg plate are
        // individual fittings, even on the more formal houses.
        if(front.lane?.blind && primary && (i===1||i===2||i===5) && j===1)
          blind(linen,joinery,face,u,half*2+.224,head+.091,1.16+.136*(i%3),seed+i)
        const sill = height - 0.072
        const outset = inset - 0.092
        const projection = j===0&&projecting(front,i)
        if (projection) {
          const d = bayDepth
          if(!entry?.walkIn){
            const a = pos(l + bayInset, height, d),
              b = pos(l + bayInset, head, d),
              c = pos(r - bayInset, head, d),
              e = pos(r - bayInset, height, d)
            const display=room===-1?4:room
            glass(panes, join, seed + i * 7, a, b, c, e, display)
            glass(panes, join, seed + i * 7 + 1, pos(l, height, 0), pos(l, head, 0), b, a, display)
            glass(panes, join, seed + i * 7 + 2, e, c, pos(r, head, 0), pos(r, height, 0), display)
          }
          for (const s of [-1, 1])
            box(join, u + s * (half - bayInset), (height + head) / 2, d, 0.072, head - height, 0.061)
          box(join, u, sill, 0.14, half * 2 + 0.14, 0.19, 0.44)
          box(join, u, head + 0.062, 0.14, half * 2 + 0.14, 0.146, 0.45)
          box(0x695139, u, head + 0.163, 0.14, half * 2 + 0.23, 0.07, 0.49)
          box(join, u, (sill + base) / 2, 0.12, half * 2, sill - base, 0.4)
        } else {
          // Three visible sides of the sill and its slightly pitched head.
          const left = l - 0.075,
            right = r + 0.075,
            lip = 0.151
          const A = pos(left, sill, lip),
            B = pos(left, height, lip),
            C = pos(right, height, lip),
            D = pos(right, sill, lip)
          trim.quad(0x92816b, A, B, C, D)
          trim.quad(0xc0ad8e, B, pos(left, height + 0.012, -0.11), pos(right, height + 0.012, -0.11), C)
          trim.quad(0x645648, pos(left, sill, -0.03), A, D, pos(right, sill, -0.03))
          for (const x of [left, right])
            trim.quad(
              0x9c8b73,
              pos(x, sill, -0.03),
              pos(x, height, -0.03),
              pos(x, height, lip),
              pos(x, sill, lip)
            )
          if (j < 2 && !work && !(primary && isUpstairs(seed,i,j))) {
            const jamb = height + 0.636 * (head - height)
            trim.quad(
              sash,
              pos(u - 0.033, height, outset),
              pos(u - 0.033, head, outset),
              pos(u + 0.033, head, outset),
              pos(u + 0.033, height, outset)
            )
            trim.quad(
              sash,
              pos(l, jamb, outset + 0.012),
              pos(l, jamb + 0.078, outset + 0.012),
              pos(r, jamb + 0.078, outset + 0.012),
              pos(r, jamb, outset + 0.012)
            )
          }
          if (seed % 4 === 0 && !front.lane && front.address?.lot !== 108) {
            trim.quad(
              edge,
              pos(l - 0.057, head, 0.094),
              pos(l - 0.057, head + 0.084, 0.094),
              pos(r + 0.057, head + 0.084, 0.094),
              pos(r + 0.057, head, 0.094)
            )
          }
        }
      }
    }
    // A channel beside the paving, cellar grilles, and occasional shutters.
    const start=entry?.cellar?bw:0
    shades.quad(0xffffff, pos(start, 0.026, 0), pos(start, 0.026, 1.08), pos(w, 0.026, 1.08), pos(w, 0.026, 0))

    for (let i = 0; i < bays; i++) {
      const u = (i + 0.5) * bw
      if (hasEntry(entry,u)) continue
      if (base > 0.68 && !entry?.cellar) {
        box(0x363232, u, base * 0.5, 0.014, bw * 0.385, 0.33, 0.045)
      }
      if (shutter && bw > 2.12 && !hasBay) {
        for (const s of [-1, 1]) {
          const x = u + s * bw * 0.373
          box(join, x, base + y * 0.56, 0.045, bw * 0.209, y * 0.59, 0.078)
          for (const j of [-0.68, 0.68]) box(0x282e29, x, base + y * 0.56 + j, 0.094, bw * 0.18, 0.055, 0.036)
        }
      }
    }
    if(entry)surround(joinery,trim,front)
    frontProfiles(trim,joinery,linen,front,primary,panes)
    if(!primary)return
    upstairs(trim,joinery,linen,panes,front)
    const board=front.lane?.sign??ads[key]
    if (board && (front.address || key==='Strand:16')) {
      shop(g, board, face, w / 2, w, base + y + 0.06)
      box(
        0x312c22,
        w / 2,
        base + y + 0.06,
        0.106,
        Math.min(w * 0.85, key === 'Frimands:118' ? 3.25 : 3.8) + 0.052,
        0.574,
        0.12
      )
    }
  }
  for (const { key, p, seed:index } of block.houses) {
    const front=designs[index]
    const {seed,kind,ends,room,floors,color,base,h,sash,door}=front
    const form=roofForm(front,p)
    // Keep the finish around a corner and across the change to distant walls.
    const facing=empireBrick(front)
    const lower=groundWash(front)
    for (let i = 0; i < p.length; i++) {
      const a = p[i],
        b = p[(i + 1) % p.length],
        length = dist(a, b)
      if (length < 0.01) continue
      const side = along(a, b)
      const exposed=ends.includes(i)
      const row = i===0 ? front : exposed ? streetSide(front,p,i) : undefined
      const finish = row ? facing??color : color
      const ground = row ? lower : undefined
      const n = row?.bays ?? Math.max(1,Math.round(length/2.5))
      const id=row?.seed??seed+i*31
      // Tiny alternating offsets keep shared walls from z-fighting.
      const offset = -0.002 * (id % 9)
      const at = (u: number, v: number) => side.pos(u, v, offset)
      if (details) {
        const deepSide = exposed || key === 'Strand:16' || (key.startsWith('Frimands:') && dist(a, [-198, -238]) < 54)
        const yard=i===2&&front.entry?.passage?passage(joinery,trim,front,p,side):undefined
        const opening = i === 0 ? door : yard?.x??(deepSide ? -1 : undefined)
        const cladding = row ? (facing===undefined?kind:5) : (kind===4||seed%9<3?4:2)
        elevation(walls,panes,side,length,finish,sash,base,h,n,floors,id,offset,opening,
          i===0?room:-1,cladding,yard??row?.entry,ground)
      } else {
        distantWall(walls,finish,at,length,n,floors,base,h,i===0&&door>=0?door:undefined,ground)
      }
      if(details && row)drawFront(row,i===0)
      form.walls(walls,i,side,length,offset)
    }
    if (!details) {
      form.cover(roof)
      continue
    }
    roofFurniture(walls,front,form,{walls,wood:joinery,stone:trim,panes,roof})
  }
  linen.mesh(g,canvas)
  trim.mesh(g, stone)
  roof.mesh(g, tiles)
  shades.mesh(g, contact, false)
  if (details) walls.mesh(g, masonry)
  else {
    // At long range submit the enclosing walls and roofs only. Store the
    // chimney and dormer triangles at the tail of the same buffer.
    block.shellVertices = walls.xyz.length/3
    for(const {seed,p} of block.houses) {
      const facade=designs[seed]
      roofFurniture(walls,facade,roofForm(facade,p))
    }
    block.distant=walls.mesh(g,distant)
  }
  joinery.mesh(g, timber)
  panes.mesh(g, glazing, false)
  g.userData.fixedWorld=true
  g.matrixAutoUpdate = false
  return g
}

const shellRange=688
const walker={value:new T.Vector2()}
let panorama:T.Mesh|undefined

// A tower looks over several thousand roofs. Use their actual hips,
// widths and colours with the street decoration left out. UVs carry
// the block centre so each roof hands over to its street model as a unit.
function horizon(scene:T.Scene){
  const roofs=new Batch()
  for(const block of blocks.values()){
    const start=roofs.uv.length
    for(const {seed,p} of block.houses){
      const house=designs[seed]
      const form=roofForm(house,p)
      form.cover(roofs,false)
      for(let i=0;i<p.length;i++){
        const a=p[i],b=p[(i+1)%p.length],length=dist(a,b)
        if(length<.01)continue
        const f=along(a,b)
        roofs.quad(house.color,f.pos(0,-.08,0),f.pos(0,house.h,0),f.pos(length,house.h,0),f.pos(length,-.08,0))
        form.walls(roofs,i,f,length,0)
      }
    }
    for(let i=start;i<roofs.uv.length;i+=2){
      roofs.uv[i]=block.center[0]
      roofs.uv[i+1]=block.center[1]
    }
  }
  const clay=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,userData:{outdoors:true}})
  clay.onBeforeCompile=shader=>{
    shader.uniforms.streetFocus=walker
    shader.vertexShader='uniform vec2 streetFocus;\n'+shader.vertexShader.replace(
      '#include <project_vertex>',`
        #include <project_vertex>
        if(distance(streetFocus,uv)<${shellRange}.)gl_Position=vec4(0.,0.,-2.,1.);`)
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      diffuseColor.rgb*=.445+.26*abs(normalize(vNormal).y);`)
  }
  const mesh=roofs.mesh(scene,clay,false)!
  mesh.name='København · tage i det fjerne'
  return mesh
}

export function updateHouses(scene: T.Scene, pos: P,height:number,reach:number) {
  walker.value.set(...pos)
  // Build once before shader preparation. Otherwise the first glimpse
  // from an upstairs window constructs every distant roof in one frame.
  panorama??=horizon(scene)
  panorama.visible=height>8||reach>0
  nearbyWork(scene,pos)
  for (const block of blocks.values()) {
    const d = dist(block.center, pos)
    for (const key of ['shell', 'details'] as const) {
      const near = d < (key === 'shell' ? shellRange : 132)
      const old = block[key]
      if (near && !old) {
        const made = build(block, key === 'details')
        block[key] = made
        scene.add(made)
      } else if (old) {
        old.visible = near
        if (d > (key === 'shell' ? 797 : 200)) {
          old.traverse((obj) => {
            if (obj instanceof T.Mesh) obj.geometry.dispose()
          })
          scene.remove(old)
          block[key] = undefined
          if (key === 'shell') block.distant = undefined
        }
      }
    }
    if (block.distant) {
      block.distant.visible = !block.details?.visible
      block.distant.geometry.setDrawRange(0,d>315?block.shellVertices!:Infinity)
    }
  }
}

