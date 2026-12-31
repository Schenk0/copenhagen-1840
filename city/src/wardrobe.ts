import * as T from 'three'
import type {armature} from './costume'

type Rig=ReturnType<typeof armature>

// Neighbours often have consecutive numbers. Mix high and low bits so
// every third shopper on the same street doesn't repeat a costume.
export function streetDye(seed:number){
  const lot=Math.imul(seed+95,0x9e3779b1)
  return ((lot^(lot>>>20))>>>0)%6
}

// Coat or bodice, waistcoat or apron, trousers or skirt, wrap, headgear.
// Keep light cloth against dark in the folds of a crossed kerchief.
const coats=[
  [0x554331,0x874432,0x594a3d,0xcab993,0x514539],
  [0x423e39,0x666344,0x776a51,0xb7ad8a,0x322c25],
  [0x324f4b,0x805039,0x443937,0xb8a084,0x443934],
  [0x5c5350,0x6a4836,0x938469,0x433338,0x684032],
  [0x4b332e,0x9a784e,0x433b37,0x895234,0x493b32],
  [0x232226,0x473b30,0x3f4852,0x455462,0x37302a],
]
// Linen shirtsleeves, hvergarn waistcoat, trousers, neckcloth and cap.
// Dagligliv i Danmark 1790–1870, pp. 30–34, on the younger farmhands.
const carters=[
  [0xdfd5c0,0x914837,0x4a535b,0x373c44,0x3f5061],
  [0xced3cf,0x415d66,0x605246,0x873930,0x4d3e33],
  [0xdec59e,0x654b3f,0x3e4543,0x994934,0x3f4652],
  [0xe1cfac,0x894637,0x373537,0x36434b,0x493c34],
  [0xdacdb6,0x7d5e41,0x403f38,0x704635,0x3f3430],
  [0xe4d9ba,0x384e63,0x7b6a54,0x873f2a,0x635342],
]
// The naval school issues the same wool coat and linen trousers in
// three states of wear. The six street dyes still dress other children.
const school=[
  [0x273b4d,0x354256,0xded7bf,0xdfd2b2,0x35312d],
  [0x30485c,0x293d53,0xe9e0ca,0xd8c6a9,0x3c3935],
  [0x223447,0x354961,0xcfc5ab,0xe2d6c2,0x302c28],
]
// Politivennen, 11 April 1835, p. 237. These two men wear low caps.
// The six ordinary street dyes remain available for other workers.
const blueJacket=[0x304f70,0x44633a,0x262528,0xd4c19b,0x392e24]
const brownSuit=[0xac9576,0x765034,0x573f2e,0x73432a,0x533c2b]
const aprons=[0,0xe4dbc3,0x62808b,0xc0ad8e,0x64786b,0xcdbea5]
const dresses=[
  [0x923f34,0xd4c9ae,0x414937,0xebdaba,0x745443],
  [0x395374,0xd9ccb1,0x42413c,0x993f2e,0xeee1c8],
  [0x59644b,0xb98a74,0x354956,0xc19d66,0x743935],
  [0x744435,0x99a8af,0x404f5c,0x7d3434,0xede0c5],
  [0x62384c,0xd0bfaa,0x514040,0xb9a98d,0x46647a],
  [0x35615f,0x97594c,0x393336,0xd9c499,0x8c4a31],
]

// Vary the cut on the rig. The skirt, facing and apron all hang on the
// same four pivots. Widen them about the centre, preserving the front seam.
export function fitClothes({hat,brim,hair,sides}:Rig,id:number,style:number){
  if(id===0){
    hat.bone.rotation.z=-.064
    hat.bone.scale.set(1.055,.949,1.036)
    hair.bone.scale.set(1.059,1.043,1.096)
  }else if((id===4||id===1)&&style===6){
    hat.bone.scale.set(1.04,.792,1.041)
    hat.bone.rotation.z=id===4?-.049:.072
  }else if(id===2||id===5){
    hat.bone.scale.set([1,.964,1.085,1.031,1.098,.989][style],
      [1,1.104,.788,.886,.721,1.022][style],1.018)
    hat.bone.rotation.set(.027*(style-2),0,.031*(style-2))
    hair.bone.scale.y=style%2?.925:1.079
  }else if(id===3||id===1||id===4){
    hat.bone.rotation.z=.049*(style-2)
    hat.bone.scale.set(1+.036*style,1.018-.049*style,1.02)
    hair.bone.scale.set(1.038,1+.023*style,1.087)
  }else if(id===6||id===10){
    brim.bone.scale.set(1.081,1.069,1.116+.069*style)
    if(id===6&&uncovered(style))hair.bone.scale.set(1.045,.957,1.099)
    else hair.bone.scale.y=style%2?1.13:.982
  }else if(id===7||id===11||id===14||id===18){
    // A projecting linen shade over the brow, a close cap, or a full
    // caul gathered behind the ear. Anchor the ties under the chin.
    if(style===1||style===4)brim.bone.scale.set(1.295,1.196,1.522)
    else if(style===2||style===5){
      hat.bone.rotation.x=-.113
      hat.bone.scale.set(.983,.913,.957)
      brim.bone.scale.z=.921
    }else{
      hat.bone.scale.set(1.047,1,.987)
      brim.bone.scale.z=1.106
    }
  }else if(id===8||id===9||id===15||id===16||id===17){
    hat.bone.rotation.z=.044*(style-2)
    hat.bone.scale.set(.963+.021*style,.936+.022*style,1)
  }else return

  const skirt=id>=6&&id<=11||id===17||id===18
  if(!skirt&&id!==0&&id!==2&&id!==5)return
  // The short walking coat still needs room across the hips at mid-stride.
  const spread=id===0?1.054:[1,skirt?.891:.96,1.107,.953,1.047,1.161][style]
  const length=skirt?[1,.954,.99,.936,.961,.99][style]:[1,.89,1.086,.928,1.051,1][style]
  for(const {hem,train} of sides){
    for(const panel of [hem,train]){
      panel.bone.position.x=panel.position.x*spread
      panel.bone.scale.set(spread,length,1+(spread-1)*.4)
    }
  }
}

const uncovered=(style:number)=>style===3||style===5
// Each of these costumes has one removable outer layer. Partition its
// triangles once before upload. Both cuts share all the vertex buffers.
const shortCut=new WeakMap<T.BufferGeometry,number>()
export function separateLayers(g:T.BufferGeometry,id:number){
  if(id!==6&&id!==7&&id!==10)return
  const tags=g.getAttribute('uv1')
  const ix=g.index!.array
  let end=ix.length
  for(let i=0;i<end;){
    const first=ix[i],part=Math.floor(tags.getX(first)*32),material=Math.floor(tags.getY(first)*128)
    const outer=id===6?(part===1&&(material===120||material===10)||part===2&&material===120):
      id===7?part===15:part===16
    if(!outer){i+=3;continue}
    end-=3
    for(let j=0;j<3;j++){
      const value=ix[i+j]
      ix[i+j]=ix[end+j]
      ix[end+j]=value
    }
  }
  shortCut.set(g,end)
}

const peaks=new WeakMap<T.BufferGeometry,Float32Array>()
export function tint(source:T.BufferGeometry,id:number,style:number,carter=false){
  const dress=id>=6&&id<=11||id>=14&&id<=18
  const palette=carter?carters[style]:id===0?[0x374e68,0,0xb19d83]:id===25?[0x2d475b,0,0x4a606b]:
    id===19&&style>=6?school[style-6]:
    id===4&&style===6?blueJacket:id===1&&style===6?brownSuit:
    dress?dresses[(id-6+style-1)%6]:coats[(id+style-1)%6]
  const {array:col,count,itemSize}=source.getAttribute('color')
  const ids=source.getAttribute('uv1')
  const g=new T.BufferGeometry()
  // The occlusion bake is a multiplier on the original fabric dye.
  // Normalise each material separately so replacing dark wool with linen
  // preserves both the sunlit crests and the depth of the sleeve folds.
  let peak=peaks.get(source)
  if(!peak){
    peak=new Float32Array(128)
    for(let i=0,k=0;i<count;i++,k+=itemSize){
      const code=Math.floor(ids.getY(i)*128)
      peak[code]=Math.max(peak[code],col[k]+col[k+1]+col[k+2])
    }
    peaks.set(source,peak)
  }
  const slots=new Uint32Array(10)
  slots.set(palette,1)
  const hair=id===5?[0,0x8c5c37,0x6a4835,0xb08351,0x6a4328,0x998365][style]:
    id===6&&uncovered(style)?style===3?0xa3774b:0x432d24:0
  if(id===6||id===10)slots[3]=slots[1]
  if(id===10&&style===2)slots[4]=0xdfd5bd
  const rgba=new Uint8Array(count*4)
  for(let i=0,k=0;i<count;i++,k+=itemSize){
    const code=Math.floor(ids.getY(i)*128),part=Math.floor(ids.getX(i)*32)
    const r=col[k],v=col[k+1],b=col[k+2]
    // The short tails use plain wool, separately from the front panels.
    const dyeCode=id===25&&code===0&&part===8?1:code
    let dye=slots[dyeCode%10]
    let t=(r+v+b)/Math.max(1,peak[dyeCode])
    let weave=255
    if(part===1&&code===70&&hair){
      dye=hair
      t*=1.178
    }
    if(carter){
      if(part===0&&code===2&&(style===0||style===4))weave=13
      if(code===124&&style%2)weave=14
      if(part===3&&code===10){
        dye=slots[1]
        t*=1.034
      }
    }else if(id===0||id===2||id===5){
      // Narrow summer trousers. The cut carries the checked pattern
      // around the leg, leaving the pearl buttons and shoes plain.
      if(part===5&&code===3&&(id===0||style===2||style===4))weave=15
      if(id===0&&part===1&&code===120)dye=0x5d4035
    }else if(id===1||id===3){
      if(part===0&&code===2){
        if(style===1||style===5)weave=10
        if(style===3)weave=8
      }
      if(code===124&&(style===2||style===4))weave=14
      if(id===1&&code===10&&(part===8||part===0&&source.attributes.position.getY(i)<1.2)){
        dye=aprons[style]
        if(style===3||style===5)weave=11
      }
    }else if(dress){
      // The caul and the white frill share cotton in the original bake.
      // Keep the paler frill and chin ties when the caul takes colour.
      if(part===1&&code===10&&b<r*.857)dye=slots[5]
      if(id===6&&part===1&&code===120&&b<r*.697)dye=slots[5]
      if(part===7&&code===3&&(style===1||style===4))weave=13
      if(part===7&&code%10===2&&style===2)weave=10
      if(part===15&&(code===14||code===4)&&(style===2||style===5))weave=14
      if(part===1&&code%10===5&&(style===1||style===4))weave=14
    }
    rgba[i*4]=dye?Math.min(255,(dye>>16)*t):r
    rgba[i*4+1]=dye?Math.min(255,(dye>>8&255)*t):v
    rgba[i*4+2]=dye?Math.min(255,(dye&255)*t):b
    // All residents are opaque. The fourth byte can select another
    // weave without duplicating texture coordinates or materials.
    rgba[i*4+3]=weave
  }
  g.setIndex(source.index)
  const cut=shortCut.get(source)
  if(cut!==undefined&&(id===10?style===1||style===4:uncovered(style)))g.setDrawRange(0,cut)
  Object.assign(g.attributes,source.attributes)
  g.setAttribute('color',new T.BufferAttribute(rgba,4,true))
  return g
}
