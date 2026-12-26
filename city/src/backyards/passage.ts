import {type Batch,along,dist,type P,type Frame} from '../geometry'
import type {Front} from '../designs'
import {surround,type Entry} from '../entrances'
import {gateways} from './layout'

// Follow the plot at the back, even where it meets the street obliquely.
// Leave room in the cut-out for the fanlight, and keep the two heavy
// leaves folded into the recesses along the covered passage.
export function passage(wood:Batch,stone:Batch,front:Front,p:P[],rear:Frame){
  const gate=gateways.get(front.seed)
  if(!gate||!front.entry?.passage)return
  const {join,edge,seed,entry,face}=front
  const {x,top,rise,half}=entry
  const spring=top-rise
  const back=dist(p[2],p[3])-gate.rear
  const door:Entry={...entry,x:back,width:half+.137}
  surround(wood,stone,{face:rear,join,edge,entry:door,seed})
  const near=face.point(x,0),far=rear.point(back,0)
  const length=dist(near,far)
  const soffit=spring+.033
  const end=(s:number)=>rear.pos(back-s*half,soffit,-.03)
  const start=(s:number)=>face.pos(x+s*half,soffit,-.03)
  wood.quad(0x756048,start(-1),end(-1),end(1),start(1),half*1.6,length*.625)
  const timbers=0x5d4431
  const spans=Math.max(2,Math.floor(length/1.76))
  for(let j=1;j<spans;j++)wood.box(timbers,face,x,spring-.037,-j*length/spans,half*2+.024,.15,.158)
  const wash=[0xbdab8d,0xc0ad8e,0xd3c5a6,0xc9bb9e][seed%4]
  for(const s of [-1,1]){
    const a=face.point(x+s*half,-.033),b=rear.point(back-s*half,-.033)
    const f=s<0?along(a,b):along(b,a)
    const w=dist(a,b)
    stone.quad(wash,f.pos(0,-.061,0),f.pos(0,soffit,0),f.pos(w,soffit,0),f.pos(w,-.061,0),w*.48,soffit*.48)
    stone.box(0x807567,f,w/2,.169,.014,w,.347,.042)
    wood.box(timbers,f,w*.5,spring-.093,.012,w,.178,.098)
    const u=s<0?entry.depth+half*.5:w-entry.depth-half*.5
    wood.box(0x37281e,f,u,spring*.5,.062,half,.996*spring,.061)
    for(let i=0;i<6;i++)wood.box(join,f,u+(i-2.5)*half/6,spring*.5,.101,half/6-.009,spring-.044,.037)
    for(const h of [.319,spring-.327]){
      wood.box(join,f,u,h,.142,half*.99,.178,.062)
      stone.box(0x453c32,f,u+s*half*.201,h,.181,.573*half,.061,.022)
    }
    if(seed%2===0&&s===1)continue
    const centre=w*(seed%3===0?.493:.58)
    wood.box(0x37281f,f,centre,1.08,.041,1.117,2.179,.092)
    wood.box(join,f,centre,1.08,.098,.953,2.056,.058)
    for(const y of [.611,1.542]){
      wood.box(0x37281f,f,centre,y,.134,.793,.838,.031)
      wood.box(join,f,centre,y,.151,.748,.789,.038)
    }
    stone.box(0x907e68,f,centre,.071,.092,1.147,.156,.259)
    stone.box(0xad8357,f,centre+.397,1.068,.183,.057,.168,.057)
    stone.box(0xcca267,f,centre+.364,1.073,.228,.13,.041,.045)
  }
  // Suppress a pane if its edge, rather than its centre, crosses a jamb.
  return {...door,width:half+.902}
}
