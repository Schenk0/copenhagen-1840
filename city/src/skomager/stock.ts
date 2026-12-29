import {lights} from '../facade'
import {sides,type Work} from '../mason'
import {raised,rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {beech,black,brass,chestnut,cordovan,oak,strap,walnut} from '../sadel/leather'
import {skomager} from '../shopfront'
import {stock} from './plan'
import {blue,elm,rack,side} from './room'
import {shoe} from './shoes'

const {f,floor,bay,base,pitch}=skomager
const {cos,sin,PI}=Math
const flax=0xffefcd,oxblood=0x803a29,ink=0x282425

// Two narrow shop boards behind the existing panes. The pale linen hangs
// inside the goods, leaving the full centre light clear above the workman.
function windows(b:Work,sill:number){
  const cloth=new Textiles()
  const step=(lights(base,pitch,0,3).head-sill)/6
  for(const s of sides){
    const x=bay*(2.5+s)
    const top=sill+step*2+.102,bar=sill+step*3+.041
    const width=1.162
    for(const k of sides){
      const u=x+k*.561
      b.wood.box(walnut,f,u,(sill+top)/2,-.416,.041,top-sill,.052)
      rod(b.iron,brass,f.pos(u,bar,-.349),f.pos(u,bar,-.562),.009)
    }
    rod(b.wood,oak,f.pos(x-.628,bar,-.549),f.pos(x+.628,bar,-.549),.014,8)
    cloth.patch(flax,26,6,[1.15,.953],(u,v)=>{
      const fold=13*PI*u+.26*sin(4*v+5*u)
      const spread=.971+.112*v+.068*cos(PI*v)
      return f.pos(x+spread*(u-.5)+.013*sin(9*v),bar-v*(bar-sill-.036+.011*sin(fold)),
        -.548+.024*cos(fold)+.009*v*sin(3*fold)-.015*sin(PI*v))
    })
    for(const y of [sill+.089,top]){
      b.wood.box(blue,f,x,y-.029,-.354,width,.051,.299)
      b.wood.box(elm,f,x,y-.017,-.199,width+.011,.031,.023)
      b.wood.box(beech,f,x,y-.007,-.356,width,.014,.289)
    }
    // A broadside view of the high boot, then an open pair at a slight angle.
    const bottom=sill+.089
    shoe(b,f,x-s*.333,bottom,-.343,'boot',{turn:s*1.215,colour:s<0?oxblood:black})
    shoe(b,f,x-s*.032,bottom,-.361,'boot',{turn:s*1.464,colour:s<0?ink:chestnut,scale:.951})
    shoe(b,f,x+s*.331,bottom,-.352,s<0?'shoe':'slipper',{turn:-s*1.375,colour:s<0?cordovan:flax})
    for(const k of [-1,1] as const)
      shoe(b,f,x-.291+k*.076,top,-.351,s<0?'slipper':'shoe',
        {turn:k*.215+.18*s,side:k,scale:s<0?.878:.936,colour:s<0?0xb3492c:0x493227})
    shoe(b,f,x+.251,top,-.355,s<0?'shoe':'slipper',{turn:-1.176,colour:s<0?0x613326:0xe4c792})
  }
  cloth.finish(b.group)
}

function drawers({wood,iron}:Work,x:number,y:number,width:number){
  wood.box(walnut,rack,x,y+.185,.211,width,.367,.291)
  for(const s of sides){
    const v=y+.184+s*.09
    raised(wood,beech,rack,x,v,.356,width-.019,.174,.029,.012)
    iron.box(brass,rack,x,v,.391,.099,.042,.022)
    wood.box(walnut,rack,x,v,.403,.055,.012,.007)
  }
}

function bootRack(b:Work){
  const {l}=stock,peg=floor+2.319
  const p=rack.pos
  // The iron peg runs through both pull loops. Varying shaft lengths
  // interrupt the line of soles without disturbing the row of fastenings.
  for(const [i,c] of [ink,black,chestnut,cordovan,black,0x513524].entries()){
    const x=l+.245+i*.388+(i>2?.236:0)
    const scale=[.979,1.076,.923,.984,1.058,1][i],s=i>2?-1:1
    rod(b.iron,0x3f352b,p(x,peg,.092),p(x,peg,.291),.006,6)
    rod(b.iron,brass,p(x,peg-.003,.289),p(x,peg+.025,.296),.01)
    shoe(b,rack,x+s*.076*scale,peg-.357*scale,.204,'boot',{colour:c,turn:s*PI/2,scale})
  }
  for(const i of [0,1,2]){
    const x=l+2.746+i*.104,end=peg-.374-.043*i
    rod(b.wood,oak,p(x,peg,.074),p(x,peg,.186),.018)
    strap(b.wood,[chestnut,black,beech][i],rack,[
      [x-.009,end,.146],[x+.037,peg-.21,.152],[x+.026,peg-.019,.136],[x+.013,peg+.023,.151],
      [x-.025,peg+.018,.161],[x-.039,peg-.03,.172],[x-.051,end+.027*i,.164]],.036)
  }

  const y=floor+.755
  drawers(b,l+.471,y,.725)
  drawers(b,l+2.691,y,.824)
  for(const k of [-1,1] as const){
    shoe(b,rack,l+1.228+k*.11,y,.243,'boot',{turn:.269+k*.141,side:k,colour:oxblood})
    shoe(b,rack,l+1.882+k*.101,y,.23,'boot',{turn:-.169+k*.113,side:k,colour:black})
  }
  const shelf=floor+1.287
  drawers(b,l+1.762,shelf,.824)
  for(const [i,offset] of [.212,.524,.776,1.096,2.411,2.661,2.961].entries()){
    shoe(b,rack,l+offset,shelf,.217,'last',{
      turn:[1.35,.914,.32,1.091,-.346,-.73,-1.47][i],
      scale:.872+.059*(i%4),colour:[elm,0xc38d5e,0xe6b37c][i%3]})
  }
  for(const [i,c] of [chestnut,black,oxblood].entries()){
    b.wood.box(c,rack,l+.512+i*.031,floor+1.733+.028*i,.234,.724,.028,.236)
  }
  shoe(b,side,5.183,floor+.423,.332,'boot',{turn:-1.284,colour:cordovan})
}

export function shoes(b:Work,sill:number){
  windows(b,sill)
  bootRack(b)
}
