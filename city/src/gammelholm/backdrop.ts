import {Batch,random} from '../geometry'
import {matte,paint} from '../materials'
import {beam} from '../timbers'
import {rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import type {YardWork} from '../wing'
import {canvas,rail,scenery,sets,signs} from './layout'
import {contact,oak,rope,tar} from './timber'

// A single, original Italian vista in three lengths of painted canvas.
// The two wings sit forward of the middle flat. On the reverse, only the
// battens, canvas and braces are visible.
function vista(){
  return matte(paint(960,352,g=>{
    const rand=random(1343)
    const glow=g.createLinearGradient(0,0,0,352)
    for(const [x,c] of [[0,'#527787'],[.46,'#c6c1a4'],[.587,'#f8c58f'],[.883,'#8a8061'],[1,'#674b31']] as const)
      glow.addColorStop(x,c)
    g.fillStyle=glow
    g.fillRect(0,0,960,352)
    function stroke(x:number,y:number,w:number,h:number,c:string){
      g.fillStyle=c
      g.beginPath()
      g.ellipse(x,y,w,h,0,0,Math.PI*2)
      g.fill()
    }
    for(let i=0;i<72;i++){
      const x=rand()*960,y=rand()*156
      stroke(x,y,rand()*66,rand()*11,'rgba(239,219,185,.15)')
    }
    stroke(531,151,15,15,'#f8daa1')
    for(let i=0;i<4;i++){
      let d=0
      for(let x=0;x<960;x++){
        d=(d+rand()*2.718-1.339)*.982
        const base=166+i*26+d+Math.sin(x*.021+i)*11
        const h=base+Math.cos((x-459)*.011)*26+Math.sin(x*.079+i*4)*4
        g.fillStyle=['#a68778','#837568','#676356','#434d40'][i]
        g.fillRect(x,h,1.31,116)
      }
    }
    for(let j=0;j<93;j++){
      const x=469+Math.cos(j*.073)*44,y=220+j
      stroke(x,y,29-.13*j,.634,j%3?'#a69978':'#caab73')
    }
    const arch=(x:number,y:number,w:number,h:number)=>{
      g.lineWidth=w*.18
      g.strokeStyle='#ac7951'
      g.beginPath()
      g.moveTo(x,y)
      g.lineTo(x,y-h)
      g.arc(x+w/2,y-h,w/2,Math.PI,0)
      g.lineTo(x+w,y)
      g.stroke()
      for(const u of [x,x+w]){
        g.fillStyle='#d5a967'
        g.fillRect(u-w*.082,y-h,w*.068,h)
        g.fillRect(u-w*.156,y-h-.012*w,w*.313,w*.09)
        g.fillRect(u-w*.191,y-w*.157,w*.394,w*.157)
      }
    }
    for(const dir of signs){
      g.save()
      if(dir<0){g.translate(960,0);g.scale(-1,1)}
      for(let i=0;i<4;i++)arch(66+i*69,274-i*13,91-12*i,121-21*i)
      for(let j=0;j<17;j++){
        const x=rand()*366,y=rand()*131,h=288-y
        g.fillStyle='#4c402b'
        g.fillRect(x,y+36,6,h)
        for(let i=0;i<36;i++){
          const a=rand()*6.284,r=rand()*43
          stroke(x+r*Math.sin(a),y+53+r*Math.cos(a)*.631,9+rand()*26,3+rand()*12,
            i%7===1?'#69613d':j%3?'#3a4639':'#535338')
        }
      }
      g.restore()
    }
  },26))
}

export function paintYard({body,trim}:YardWork){
  const front=new Batch(),p=scenery.pos
  for(const [i,[x,n,w]] of sets.entries()){
    const top=5.813,bottom=.239
    const l=x-w/2,r=x+w/2
    body.wood.box(0xc3a57a,scenery,x,(top+bottom)/2,n,w,top-bottom,.108)
    const a=p(l,bottom,n-.066),b=p(l,top,n-.066),c=p(r,top,n-.066),d=p(r,bottom,n-.066)
    const u=i/3,t=u+.3332
    front.tri(0xe4d2ae,a,b,c,[u,0],[u,1],[t,1])
    front.tri(0xe4d2ae,a,c,d,[u,0],[t,1],[t,0])
    for(const y of [bottom,2.411,4.183,top]){
      body.wood.box(oak,scenery,x,y,n+.112,w+.119,.156,.121)
      if(y===bottom||y===top)body.wood.box(0x9b754b,scenery,x,y,n-.076,w+.153,.083,.061)
    }
    for(const s of signs){
      const u=x+s*(w/2-.397)
      body.wood.box(tar,scenery,u,2.938,n+.226,.167,5.876,.158)
      body.wood.box(oak,scenery,u,.118,n+.611,.211,.234,2.247)
      beam(body.wood,oak,p(u,.196,n+1.692),p(u,3.966,n+.21),.139,.144)
      beam(trim.wood,oak,p(u,.252,n+.327),p(x,2.441,n+.301),.071,.11)
      body.wood.box(0x765034,scenery,x+s*w/2,3,n-.072,.097,5.718,.097)
    }
    contact(scenery,x,n,w,.739)
  }
  front.mesh(body.group,vista())
}

export function sails({body,trim}:YardWork){
  const fabric=new Textiles()
  for(const f of [rail,canvas]){
    const p=f.pos,d=f===rail?7:6,h=f===rail?6.611:5.731
    for(let i=0;i<4;i++){
      const at=f.point(d*i,0)
      body.wood.post(tar,at,0,h+.64,.156,.109,8)
      for(const y of [.339,h-.19,h+.237])
        trim.iron.post(0x5d493c,at,y-.058,y+.046,y<1?.165:.132,y<1?.165:.132)
    }
    for(let i=0;i<3;i++){
      const x=i*d
      const hem=(i===1&&f===canvas)?2.611:.784
      const q=(u:number,v:number)=>{
        const billow=Math.sin(u*Math.PI)
        const ripple=Math.sin(29*u+v*1.41+i)
        return p(x+.27+u*(d-.54)-v*v*.141,h-(h-hem)*v-.27*billow+.112*v*ripple,
          .1+.073*ripple+.634*v*billow+.457*billow*Math.sin(v*Math.PI))
      }
      fabric.patch([0xe5cfaa,0xe0d4bd,0xb9a689][i],30,13,[d-.53,h],q,0,5.683)
      for(let j=0;j<15;j++){
        const a=j/15,b=(j+1)/15
        rod(trim.wood,rope,q(a,0),q(b,0),.035,5)
      }
      rod(body.wood,oak,p(x,h+.161,0),p(x+d,h+.161,0),.071)
      for(let j=0;j<=10;j++)rod(trim.wood,rope,p(x+.269+j*(d-.54)/10,h+.153,0),q(j/10,0),.021,5)
    }
  }
  fabric.finish(body.group)
}
