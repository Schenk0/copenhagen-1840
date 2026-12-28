import type {Front} from './designs'
import {type Batch,type Frame,type V} from './geometry'
import {rod} from './moulding'

// The empty band above the trade names in the lettering atlas holds eight
// small painted devices. Keep a clear margin round the silhouettes for mipmaps.
const devices=['book','boot','jug','grapes','spool','scales','wheat','bottle'] as const
export type Device=typeof devices[number]

export function drawDevices(g:CanvasRenderingContext2D){
  const gold='#e8b75b',light='#fff0c1',umber='#824524',dark='#36231b'
  for(const [i,device] of devices.entries()){
    g.save()
    g.translate(i*128+64,192)
    g.lineJoin=g.lineCap='round'
    function shape(d:string,fill:string,stroke=dark,line=2){
      const path=new Path2D(d)
      g.fillStyle=fill
      g.fill(path)
      g.strokeStyle=stroke
      g.lineWidth=line
      g.stroke(path)
    }
    function line(d:string,colour:string,width=3){
      g.strokeStyle=colour
      g.lineWidth=width
      g.stroke(new Path2D(d))
    }
    function dot(x:number,y:number,r:number,c:string){
      g.fillStyle=c
      g.beginPath()
      g.arc(x,y,r,0,Math.PI*2)
      g.fill()
    }
    switch(device){
      case 'book':
        shape('M-51 -29L0 -22L51 -29V30Q17 28 0 42Q-17 28 -51 30Z','#a84227',gold,4)
        for(const s of [-1,1]){
          g.save()
          g.scale(s,1)
          shape('M0 -23Q16 -37 45 -37V24Q15 23 0 36Z',s<0?light:'#e5bf7c')
          for(let j=0;j<6;j++)line('M7 '+(-16+j*7)+' q13 -6 30 -6',umber,1.8)
          g.restore()
        }
        line('M-2 -18V35L-8 46',umber,4)
        break
      case 'boot':
        shape('M-27 -45L14 -40Q5 -7 17 10C25 22 47 17 48 32L42 37H11L-13 30L-14 37H-37L-34 14Q-19 8 -27 -45Z',umber,gold,5)
        shape('M-30 -46L16 -42L13 -26L-29 -31Z',gold)
        line('M-20 -24L-21 7L-27 17M3 11Q12 27 35 26M-37 27L-14 24L12 32H45',light,4)
        break
      case 'jug':
        line('M22 -22C60 -34 51 24 25 20',light,10)
        line('M22 -22C60 -34 51 24 25 20',umber,4)
        shape('M-29 -29L22 -29L32 36L-37 36Z','#c6ab7f',light,3)
        shape('M-30 -33Q-9 -58 22 -33Z','#e7d4a9')
        for(const y of [-23,-15,23,31])line('M-32 '+y+'H27',dark,3)
        line('M-16 -11L-20 18M-6 -11L-8 18',light,6)
        line('M18 -33L26 -45',gold,6)
        break
      case 'grapes':
        line('M-14 -16Q5 -20 17 -49M9 -35Q-10 -25 -37 -39',gold,5)
        shape('M4 -31L-18 -51L-21 -41L-42 -46L-37 -29L-48 -22L-23 -19L-17 -10Z','#9aa85f',light)
        for(let j=0;j<4;j++)for(let k=0;k<4-j;k++){
          const x=(k-(3-j)/2)*20,y=j*16-14
          dot(x,y,11,gold)
          dot(x,y,9,'#694054')
          dot(x-3,y-3,3,light)
        }
        break
      case 'spool':
        g.rotate(.39)
        shape('M-21 -30H21V30H-21Z','#bc4935',gold,3)
        for(let j=-4;j<=4;j++)line('M-21 '+j*6+'l42 -4',light,2.4)
        for(const y of [-34,34])line('M-28 '+y+'H28',gold,9)
        line('M-21 6C-63 56 34 66 44 14',light,3.8)
        break
      case 'scales':
        line('M0 -42V37M-21 38H21M-40 -21Q-17 -20 0 -29Q17 -20 40 -21',gold,6)
        for(const s of [-1,1]){
          g.save()
          g.scale(s,1)
          line('M14 15L33 -20L51 15',light,2.6)
          shape('M13 14H52Q33 40 13 14Z',gold,light)
          g.restore()
        }
        dot(0,-29,6,light)
        break
      case 'wheat':
        for(const s of [-1,0,1]){
          g.save()
          g.translate(0,27)
          g.rotate(s*.51)
          line('M0 19V-68',gold,3)
          for(let j=0;j<5;j++)for(const d of [-1,1]){
            g.save()
            g.translate(0,-19-j*9)
            g.scale(d,1)
            shape('M0 0Q-1 -12 11 -19Q13 -6 0 0Z',j%2?light:gold,umber,1)
            g.restore()
          }
          g.restore()
        }
        line('M-12 22L10 28M-10 29L12 23','#e58549',5)
        break
      case 'bottle':
        shape('M-8 -44H8V-22C8 -11 24 -13 24 5V38Q0 45 -24 38V5C-24 -13 -8 -11 -8 -22Z','#47725b',light,4)
        line('M-9 -43H9M-21 26H21',gold,7)
        line('M-15 17V0L-8 -8',light,5)
        shape('M-4 -46V-54H5V-46Z',gold)
    }
    g.restore()
  }
}

export function deviceFace(letters:Batch,device:Device,at:(u:number,v:number)=>V,size:number){
  const l=devices.indexOf(device)/8,r=l+1/8
  const p=at(-size,-size),q=at(-size,size),a=at(size,size),b=at(size,-size)
  letters.tri(0xffffff,p,q,a,[l,.75],[l,.875],[r,.875])
  letters.tri(0xffffff,p,a,b,[l,.75],[r,.875],[r,.75])
}

// Forge a scroll back from the tip of the bracket, leaving the two
// suspension straps vertical. The sign presents a painted face both ways.
export function blade(wood:Batch,letters:Batch,f:Frame,x:number,y:number,device:Device,paint:number){
  const iron=0x342d25,gold=0xd4a351
  const at=(n:number,v:number)=>f.pos(x,y+v,n)
  const bar=(n:number,v:number,m:number,w:number,r:number)=>rod(wood,iron,at(n,v),at(m,w),r,5)
  wood.box(iron,f,x,y+.51,.047,.12,.58,.106)
  bar(.038,.52,1.32,.52,.028)
  bar(.059,.26,.59,.52,.021)
  rod(wood,gold,at(1.295,.52),at(1.373,.52),.054,8)
  const curl=(t:number)=>{
    const a=4.96*t,r=.22-.174*t
    return at(.83-r*Math.sin(a),.74-r*Math.cos(a))
  }
  for(let i=0;i<12;i++)rod(wood,iron,curl(i/12),curl((i+1)/12),.016,4)
  for(const n of [.632,1.048])bar(n,.204,n,.514,.015)
  const rx=device==='book'||device==='scales'?.456:device==='boot'?.313:.355
  const ry=device==='book'?.302:device==='boot'?.403:.35
  const flat=device==='book'||device==='bottle'||device==='boot'
  const steps=flat||device==='spool'?8:24
  const rim=(i:number,side:number,scale=1)=>{
    const a=2*Math.PI*i/steps
    // The bookbinder and the cobbler have clipped corners. The round
    // boards are turned, the thread dealer's is cut as an octagon.
    const u=flat?[1,.8,-.8,-1,-1,-.8,.8,1][i%8]:Math.cos(a)
    const v=flat?[.74,1,1,.74,-.74,-1,-1,-.74][i%8]:Math.sin(a)
    return f.pos(x+side*.043,y+scale*ry*v,.84+scale*rx*u)
  }
  for(let i=0;i<steps;i++){
    wood.quad(0x754723,rim(i,1),rim(i+1,1),rim(i+1,-1),rim(i,-1))
    for(const side of [-1,1]){
      const a=rim(i,side,.916),b=rim(i+1,side,.916)
      wood.tri(paint,f.pos(x+side*.043,y,.84),a,b)
      wood.quad(gold,rim(i,side),rim(i+1,side),b,a)
    }
  }
  for(const s of [-1,1]){
    deviceFace(letters,device,(u,v)=>f.pos(x+s*.05,y+v,.84+s*u),Math.min(rx,ry)*.968)
  }
}

export function hangingTrade(front:Front,letters:Batch,wood:Batch){
  const {face,bw,base,y,address,lane}=front
  const h=base+y-.772
  switch(address?.lot){
    case 107:blade(wood,letters,face,2*bw,h,'scales',0x56352a);break
    case 118:blade(wood,letters,face,6*bw,h,'book',0x273b34);break
    case 120:blade(wood,letters,face,bw,h,'boot',0x303d38);break
    case 121:blade(wood,letters,face,2*bw,h,'jug',0x612f23);break
    case 125:blade(wood,letters,face,3*bw,h,'bottle',0x4c2928);break
    case 128:blade(wood,letters,face,4*bw,h,'spool',0x293f47);break
    case 52:if(lane?.sign)blade(wood,letters,face,bw,h,'grapes',0x40342c)
  }
}
