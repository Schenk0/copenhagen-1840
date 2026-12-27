import type {PerspectiveCamera,Texture,WebGLRenderer} from 'three'
import {clamp} from '../geometry'
import {school,type Location} from './sites'
import {silverImage} from './image'

const tiltHint='Move left or right to tilt the silver'
const seconds=5
type Stage='glass'|'exposing'|'silver'

export function daguerreotype(camera:PerspectiveCamera,renderer:WebGLRenderer,el:(id:string)=>HTMLElement,slide:(open:boolean)=>void){
  const panel=el('darkcloth'),frame=el('fullplate')
  const step=el('operate'),save=el('print'),hint=el('caption'),line=el('exposure')
  let image:ReturnType<typeof silverImage>|undefined
  const comparison=el('comparison'),compare=el('compare')
  let split=.5,site=school
  let stage:Stage='glass'
  let pan=0,tilt=0,angle=0,elapsed=0
  function divide(x:number){
    split=clamp(x,0,1)
    comparison.style.setProperty('--split',split*100+'%')
    el('sourcePlate').hidden=split<.213
    el('ownPlate').hidden=split>.78
  }
  function inspect(){
    if(stage!=='silver'||!site.reference)return
    if(comparison.hidden){
      const original=el(site.reference).querySelector('img')!
      const side=original.cloneNode() as HTMLImageElement
      side.loading='eager'
      el('archival').replaceChildren(side)
      hint.textContent=site.label+' · Slide left or right'
      compare.innerHTML='<b>C</b> Return'
      divide(.5)
    }else{
      hint.textContent=tiltHint
      compare.innerHTML='<b>C</b> Compare'
    }
    comparison.hidden=!comparison.hidden
    compare.setAttribute('aria-pressed',String(!comparison.hidden))
    step.hidden=save.hidden=!comparison.hidden
  }
  compare.onclick=inspect
  function show(next:Stage){
    if(!comparison.hidden)inspect()
    compare.hidden=next!=='silver'||!site.reference
    stage=next
    panel.dataset.step=next
    const focusing=next==='glass',working=next==='exposing'
    hint.textContent=focusing?'Inverted view on ground glass':working?'Exposing the silver plate':tiltHint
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
    if(image&&stage==='silver'&&comparison.hidden)image.save(renderer,site.file)
  }
  step.onclick=advance
  save.onclick=print
  function key(code:string){
    if(!image)return false
    if(code==='KeyC')inspect()
    else if(code==='Space'&&comparison.hidden)advance()
    else if(code==='KeyP')print()
    else return false
    return true
  }
  function resize(){
    if(!image)return
    const rect=frame.getBoundingClientRect()
    image.crop.set(rect.width/innerWidth,rect.height/innerHeight)
  }
  function open(location:Location){
    site=location
    el('cameraName').textContent=site.name+', 1840'
    image??=silverImage()
    pan=tilt=0
    panel.hidden=false
    show('glass')
    resize()
  }
  function close(){
    if(!image)return
    if(stage==='exposing')slide(false)
    if(!comparison.hidden)inspect()
    el('archival').replaceChildren()
    panel.hidden=true
    image.clear()
    image=undefined
  }
  function zoom(){
    return (image?.crop.y??1)*Math.tan(camera.fov*Math.PI/360)/site.field
  }
  function aim(){
    camera.position.set(...site.lens)
    camera.lookAt(...site.target)
    camera.rotateY(-pan)
    camera.rotateX(-tilt)
  }
  function look(dx:number,dy:number){
    if(stage==='glass'){
      // Inverted image on the back of the box. Keep the opening inside
      // the actual window rather than looking through the jamb.
      pan=clamp(pan-dx*.37,-.092,.078)
      tilt=clamp(tilt-dy*.37,-.085,.106)
    }else if(!comparison.hidden)divide(split+dx*.84)
    else if(stage==='silver')angle=clamp(angle+dx*2.52,-1,1)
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
    image.draw(renderer,source,stage==='glass',weight,comparison.hidden?angle:0)
    return true
  }
  return {using:()=>!!image,crowdAt:()=>image?site.crowdAt:undefined,developed:()=>!!image&&stage==='silver',open,close,zoom,aim,look,key,resize,render}
}
