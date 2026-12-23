import * as T from 'three'
import {Batch, type Frame} from '../geometry'
import {paint} from '../materials'
import {raised, rod} from '../moulding'
import {outline} from '../trinity/carving'
import type {YardWork} from '../wing'
import {gilding, ink, iron, shadow} from './stonework'

const {cos,sin,PI}=Math

function dial(){
  const map=paint(512,512,g=>{
    g.translate(256,256)
    g.fillStyle='#283130'
    g.fillRect(-256,-256,512,512)
    g.lineWidth=7
    g.strokeStyle='#cc9f58'
    for(const r of [241,216,141]){
      g.beginPath();g.arc(0,0,r,0,2*PI);g.stroke()
    }
    g.fillStyle='#f6d69a'
    g.font='bold 71px Georgia, serif'
    g.textBaseline='middle'
    g.textAlign='center'
    for(const hour of ['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']){
      g.fillText(hour,0,-174,79)
      g.rotate(PI/6)
    }
    for(let i=0;i<48;i++){
      g.fillRect(-2,-236,4,19)
      g.rotate(PI/24)
    }
    for(let i=0;i<4;i++){
      g.beginPath()
      g.moveTo(187,221);g.quadraticCurveTo(221,177,243,240);g.quadraticCurveTo(177,221,187,221)
      g.fill()
      g.rotate(PI/2)
    }
  },23)
  return new T.MeshStandardMaterial({map,roughness:.532,metalness:.27,side:T.DoubleSide})
}

export class Dials {
  private faces=new Batch()
  // The four dials had only hour hands until the 1846 alterations.
  face({body,trim}:YardWork,f:Frame,y:number,size:number){
    const r=size*.5, p=f.pos
    raised(body.stone,shadow,f,0,y,.003,size+.171,size+.171,.129,.054)
    body.iron.box(ink,f,0,y,.17,size+.044,size+.044,.1)
    this.faces.quad(0xffffff,p(r,y-r,.227),p(r,y+r,.227),p(-r,y+r,.227),p(-r,y-r,.227))
    outline(trim.iron,gilding,f,0,y,.244,r*.948,r*.948,.019,44)
    const a=8.75*PI/6
    const at=(d:number,s:number)=>p(-r*(d*sin(a)+s*cos(a)),y+r*(d*cos(a)-s*sin(a)),.268)
    for(const s of [-1,1]){
      body.iron.tri(gilding,at(.91,0),at(.422,s*.076),at(-.31,0))
      body.iron.tri(gilding,at(-.46,0),at(-.294,s*.082),at(-.21,0))
    }
    rod(body.iron,iron,p(0,y,.179),p(0,y,.323),r*.078,10)
    rod(trim.iron,gilding,p(0,y,.312),p(0,y,.346),r*.054,10)
  }
  finish({body}:YardWork){this.faces.mesh(body.group,dial(),false)}
}
