import type {Group} from 'three'
import type {P} from '../geometry'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {carriage,pair} from './coach'
import {school} from './longe'
import {detail} from './march'
import {coach,stage,sheer,wheelwright,yardCentre} from './site'
import {flats} from './stage'
import {rack,winch} from './sheers'
import {workshop} from './wright'
import {harbour} from './strand'
import {court,observers} from './life'
import {rounds} from './rounds'

let lift:ReturnType<typeof winch>
let drill:ReturnType<typeof detail>
let longe:ReturnType<typeof school>
let team:ReturnType<typeof pair>

export function buildExercits(areas:Group){
  function project(name:string,centre:P,make:(w:YardWork)=>void){
    const body=new Work(),trim=new Work()
    make({body,trim})
    body.finish(areas,name,centre,173)
    trim.finish(areas,name+' · detaljer',centre,69)
  }
  lift=winch(areas)
  drill=detail(areas)
  longe=school(areas)
  team=pair(areas,coach)
  project('Gallakareten',coach.point(0,0),w=>carriage(w,coach))
  project('Hoftheatrets Kulisser',stage.point(0,0),flats)
  project('Søbatteriet',sheer.point(0,0),rack)
  project('Hjulmagernes Gaard',wheelwright.point(16,0),workshop)
  project('Provianthusets Strand',yardCentre,harbour)
  court()
  observers()
  rounds()
}
export function updateExercits(pos:P,clock:number,dt:number){
  lift(pos,clock)
  drill(pos,clock,dt)
  longe(pos,clock,dt)
  team(pos,clock)
}
