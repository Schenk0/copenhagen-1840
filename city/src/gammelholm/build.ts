import type {Group} from 'three'
import {Work} from '../mason'
import {paintYard,sails} from './backdrop'
import {hull,storehouse} from './boatyard'
import {battens,boats,boatStock,cooperStock,dockTimber,pt,ropeStock,stocks} from './layout'
import {crane,laying} from './machines'
import {cooperage,metalwork} from './makers'
import {staging,store} from './timber'
import {workday} from './workday'
export {updateGammelholm} from './machines'

export function buildGammelholm(parent:Group){
  function project(name:string,x:number,n:number){
    const body=new Work(),trim=new Work(),p=pt(x,n)
    return {body,trim,finish(){
      body.finish(parent,name,p,346)
      trim.finish(parent,name+' · beslag',p,121)
    }}
  }
  const planks=project('Tømmerbroen',7,55)
  for(const pile of stocks)store(planks,pile)
  staging(planks)
  crane(planks)
  planks.finish()

  const canvas=project('Rebslagerne',28,69)
  for(const pile of [...battens,...ropeStock])store(canvas,pile)
  paintYard(canvas)
  sails(canvas)
  laying(canvas)
  canvas.finish()

  const smiths=project('Jernhaven',0,-27)
  for(const pile of cooperStock)store(smiths,pile)
  store(smiths,dockTimber)
  metalwork(smiths)
  cooperage(smiths)
  smiths.finish()

  const boatshed=project('Træskuret',148,18)
  for(const pile of boatStock)store(boatshed,pile)
  storehouse(boatshed)
  for(const boat of boats)hull(boatshed,boat)
  boatshed.finish()
  workday()
}
