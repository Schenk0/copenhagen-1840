import {Group} from 'three'

// Three.js evaluates bone matrices even inside invisible groups. Keep the
// off-site company out of that traversal and out of the baked reflections.
export class Activity extends Group{
  constructor(name:string){
    super()
    this.name=name
    this.userData.moving=true
    this.visible=false
  }

  override updateMatrixWorld(force?:boolean){
    if(this.visible)super.updateMatrixWorld(force)
  }
}
