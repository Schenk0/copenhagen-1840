import type {PerspectiveCamera,Texture,WebGLRenderer} from 'three'
import {clamp,dist,type P} from '../geometry'
import {floor,instrument,point,pos} from '../kongens/study/site'
import {silverImage} from './image'

const x=instrument.x+.301
const station=point(x,instrument.d+.41)
const lens=pos(x,1.736,instrument.d-.186)
const target=pos(x-.567,3.126,-105)
const field=Math.tan(20.81*Math.PI/360)
const seconds=5
type Stage='glass'|'exposing'|'silver'

export function daguerreotype(camera:PerspectiveCamera,renderer:WebGLRenderer,el:(id:string)=>HTMLElement,slide:(open:boolean)=>void){
  const panel=el('darkcloth'),frame=el('fullplate')
  const step=el('operate'),save=el('print'),hint=el('caption'),line=el('exposure')
  let image:ReturnType<typeof silverImage>|undefined
  let stage:Stage='glass'
  let pan=0,tilt=0,angle=0,elapsed=0
  function ready(p:P,height:number){
    return Math.abs(height-floor)<.13&&dist(p,station)<1.956
  }
  function show(next:Stage){
    stage=next
    panel.dataset.step=next
    const focusing=next==='glass',working=next==='exposing'
    hint.textContent=focusing?'Inverted view on ground glass':working?'Exposing the silver plate':'Move left or right to tilt the silver'
    step.innerHTML='<b>Space</b> '+(focusing?'Expose plate':working?'Cancel':'New plate')
    line.hidden=!working
    save.hidden=next!=='silver'
    angle=elapsed=0
  }
  function advance(){
    if(stage==='glass'){
      slide(true)
      line.style.transform='scaleX(0)'
      show('exposing')
    }else{
      if(stage==='exposing')slide(false)
      show('glass')
    }
  }
  function print(){
    if(image&&stage==='silver')image.save(renderer)
  }
  step.onclick=advance
  save.onclick=print
  function key(code:string){
    if(!image)return false
    if(code==='Space')advance()
    else if(code==='KeyP')print()
    else return false
    return true
  }
  function resize(){
    if(!image)return
    const rect=frame.getBoundingClientRect()
    image.crop.set(rect.width/innerWidth,rect.height/innerHeight)
  }
  function open(){
    image??=silverImage()
    pan=tilt=0
    panel.hidden=false
    show('glass')
    resize()
  }
  function close(){
    if(!image)return
    if(stage==='exposing')slide(false)
    panel.hidden=true
    image.clear()
    image=undefined
  }
  function zoom(){
    return (image?.crop.y??1)*Math.tan(camera.fov*Math.PI/360)/field
  }
  function aim(){
    camera.position.set(...lens)
    camera.lookAt(...target)
    camera.rotateY(-pan)
    camera.rotateX(-tilt)
  }
  function look(dx:number,dy:number){
    if(stage==='glass'){
      // Inverted image on the back of the box. Keep the opening inside
      // the actual window rather than looking through the jamb.
      pan=clamp(pan-dx*.37,-.092,.078)
      tilt=clamp(tilt-dy*.37,-.085,.106)
    }else if(stage==='silver')angle=clamp(angle+dx*2.52,-1,1)
  }
  function render(source:Texture,dt:number){
    if(!image)return false
    let weight=0
    if(stage==='exposing'&&dt>0){
      const step=Math.min(seconds-elapsed,dt)
      elapsed+=step
      weight=step/elapsed
      line.style.transform='scaleX('+elapsed/seconds+')'
      if(elapsed>=seconds){
        slide(false)
        show('silver')
      }
    }
    image.draw(renderer,source,stage==='glass',weight,angle)
    return true
  }
  return {ready,using:()=>!!image,developed:()=>!!image&&stage==='silver',open,close,zoom,aim,look,key,resize,render}
}
