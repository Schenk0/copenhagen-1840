import {type P} from '../geometry'
import {core,eaves,floor,gallery,gate,local,stoneTop,tau,tower,vase} from './site'
import {edgeAt,entrance,heightAt,innerAt,mouth,radius,start,turns} from './helix'
import {bellframe,berths,dais,decks,machine,drumInside,halfRoom,insideBox,loft,passage,runs,shaft,slope,stairDoor,stoneRun,transept,upper,vestibule} from './landings'

function spire(u:number,n:number,y:number){
  const r=Math.hypot(u,n),a=Math.atan2(n,u)
  if(y>vase+.12&&r<(y<vase+1.885?.793:y<vase+2.82?1.09:1.415))return true
  const gap=Math.abs(a-entrance)<mouth-.044&&y<gallery+2.085
  if(!gap&&r<innerAt(y)+.147&&r>innerAt(y)-.538)return true
  if(r<2.635&&y>=gallery+2.112&&y<gallery+3.09)return true
  if(y<gallery+1.452&&Math.abs(r-radius(a))<.173)return true
  const first=(a-start+tau)%tau
  for(let j=0;j<turns;j++){
    const t=(first/tau+j)/turns
    const above=y-heightAt(t),rim=edgeAt(t)
    if(above<-.842||above>1.298||r>rim+.147||r<innerAt(heightAt(t))-.154)continue
    if(above<.218||r>rim-.105)return true
  }
  return false
}

export function blocked(p:P,y:number){
  if(Math.abs(p[0]-shaft.x)>12||Math.abs(p[1]-shaft.z)>12)return
  const [x,n]=local(p),u=x-tower
  const s=Math.abs(n),a=Math.abs(u),reach=Math.max(s,a)
  if(y>gallery+.126)return spire(u,n,y)
  if(y<loft-.163){
    if(reach>9.027 || u< -core-.451 || u>core+.332)return
    if(y<floor+.123)return true
    if(u< -halfRoom+.167)return s>gate-.218 || y>3.512
    if(u>halfRoom-.161)return true
    if(n>vestibule-.161||n>vestibule-.631&&u<-.466&&u> -2.467&&y<1.702)return true
    if(n> -passage-.168 && n< -vestibule+.161){
      return Math.abs(u-stairDoor.x)>stairDoor.r-.154|| y>4.673 ||y<stoneRun.slope(n)+.114
    }
    if(n< -transept+.134)return true
    if(n> -vestibule&&y>7.183)return true
  }else if(y<eaves+.431){
    if(a>halfRoom-.163 || n>halfRoom-.163 || n< -transept+.159)return true
    if(n<=-halfRoom+.153 && n>=-passage-.151)return u<2.154||u>3.324
  }else if(y<stoneTop){
    if(reach>upper-.169)return true
  }else{
    if(reach>drumInside-.165||a+s>(drumInside-.165)*Math.SQRT2)return true
  }
  for(const r of runs){
    if(u<r.left-.11||u>r.right+.11||n<r.south-.093||n>r.north+.093)continue
    const h=slope(r,u)
    if(y<h-.375||y>h+1.105)continue
    if(y<h+.142||Math.min(n-r.south,r.north-n)<.138)return true
  }
  for(const d of decks){
    const dy=y-d.y
    if(dy<-.663||dy>3.869)continue
    if(dy<.136&&insideBox(u,n,d.box,.073)&&!(d.well&&insideBox(u,n,d.well,-.149)))return true
    if(d.equipment?.some(box=>(box===machine||box===bellframe||box===berths&&dy<2.231||box===dais&&dy<.78)&&insideBox(u,n,box,.159)))return true
  }
  return false
}
