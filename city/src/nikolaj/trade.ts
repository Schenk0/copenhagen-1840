import {counter} from '../display'
import {dress,dimensions} from '../models'
import {random} from '../geometry'
import {rod} from '../moulding'
import {garment} from '../marketDrapery'
import type {Booth} from './booths'
import type {Joiner} from './woodwork'

const level=.909
const tints=[0xc9d1c5,0xe8c4ac,0xe8c892,0xf7e5cd,0x99acb4,0xc0ad9a]

// Meat hangs on the street side, clear of the seller and the counter.
// A seller, block, balance and hooks together make a working space.
function butcher(b:Joiner,o:Booth){
  const {g,end,id,top,trade,hut}=o
  const put=dress(g),r=random(4512+id*3911)
  const table=counter(b.shadows,g,level,0)
  const front=hut?.483:-.063
  const edge=end-.185
  const height=top-(hut?.318:.227)
  for(const s of [-1,1]){
    const x=s*edge
    rod(b.iron,0x544235,g.pos(x,height,front),g.pos(x,top-.084,0),.013)
    rod(b.iron,0x46342a,g.pos(x,height,front),g.pos(x,height,.015),.013)
  }
  rod(b.iron,0x4a3729,g.pos(-edge,height,front),g.pos(edge,height,front),.02,8)
  const hand=id%2===0?1:-1
  for(const s of [-1,1]){
    const length=s===hand||id%5===1?2+id%2:1
    let x=edge-.173
    for(let j=0;j<length&&x>.582;j++){
      const name=(j===0&&s===hand||r()<.32)?'gammon':'links'
      const k=name==='links'?.788+r()*.227:.927+r()*.248
      const u=x*s,h=height-(.043+r()*.057)
      const n=front+.013*r()
      rod(b.iron,0x42362d,g.pos(u,height+.012,front),g.pos(u-.014,h,n),.009)
      rod(b.iron,0x42362d,g.pos(u-.014,h,n),g.pos(u+.026,h+.013,n+.029),.008)
      put(name,u,h-dimensions[name][1]*k,n,r()-.48,k,0,0,r()<.533?0xffe6ce:0xffffff)
      x-=name==='links'?.251:.346
    }
  }
  const meat=trade==='butcher'
  const u=Math.min(end-.412,.649+.414*r())*hand
  if(meat||id%2===0){
    table('block',u,-.024,id*.921)
    put('bacon',u+.019,level+.213,-.026,.288*hand)
    if(id%3===0)put('knife',u+.086,level+.306,-.057,1.324,.919)
  }else table('bowl',u,.017,.127,1.372)
  const v=hand*(.224-r()*.147)
  table('board',v,-.077,-.064)
  put(id%4===0?'knife':'bacon',v,level+.042,-.067,.181,.984)
  table('knife',v+.01,.149,3.051*hand,1.277)
  if(id%3!==0||o.w>3.74){
    table('balance',-.687*hand,-.064,-.09,.86)
    if(end>1.662)table(meat?'ewer':'bowl',-hand*(end-.261),.084,r()*3,1.093)
  }else{
    table('bowl',-.659*hand,-.084,r(),1.288)
    table(meat?'bacon':'flagon',-hand*(end-.341),.053,r()-.43,.91)
  }
  if(end>1.815){
    table('bacon',hand*(end-.297),.057,-.122)
    if(id%2===0)put('bacon',hand*(end-.306),level+.093,.064,.017)
  }
  if(hut)put('pail',-hand*(end-.511),.033,-.692,id,.854)
}

function dairy(b:Joiner,o:Booth){
  const {g,id,end}=o
  const put=dress(g),stock=counter(b.shadows,g,level,0)
  const hand=id%3===0?-1:1
  stock('eggs',hand*(end-.412),.041,id*.357,.948)
  stock('balance',hand*.46,-.054,-.082,.835)
  stock('cheese',-hand*.212,-.077,-.049,1.12)
  stock('cheese',-hand*.564,.112,.433,.976)
  stock('ladle',-hand*.109,.151,-1.349)
  if(end>1.659)stock('rye',-hand*1.029,.023,.11,.986)
  stock('pitcher',-hand*(end-.237),-.096,.277,1.178)
  stock('ewer',-hand*(end-.317),.146,-.346)
  put('cheese',-hand*.217,level+.169,-.073,-.18,.97,0,0,0xffeec5)
  b.cloth.throw(g,hand*(end-.473),level,.052,.762,.691,id)
}

function garden(b:Joiner,o:Booth){
  const {g,id,end,top,hut}=o
  const hand=id%2?1:-1
  const put=dress(g),stock=counter(b.shadows,g,level,0)
  stock(id%3===0?'greens':'roots',hand*(end-.422),.037,.224,.91)
  stock('radishes',hand*.512,.038,.16,1.041)
  stock('leeks',hand*.027,-.116,3.161,1.013)
  stock('leeks',hand*.116,.113,.087,.983)
  stock(id%2?'asparagus':'potatoes',-hand*(end-.438),.031,-.072,.912)
  stock('cabbage',-hand*.428,-.059,id)
  stock('cabbage',-hand*.617,.117,id*3.1,.813)
  if(end>1.899)stock('cabbage',-hand*.797,-.091,id*.458,.961)
  if(hut){
    for(let j=0;j<3;j++){
      const k=.723+j*.176
      put('braid',hand*(end-.244-j*.192),top-.125-dimensions.braid[1]*k,.002,2.4*j,k)
    }
    put('bundle',-hand*(end-.416),.028,-.667,1.12*id)
  }
  if(id%3!==2)b.cloth.throw(g,hand*(end-.613),level,.049,1.056,.587,3)
}

function oldClothes(b:Joiner,o:Booth){
  const {id,g,end,top}=o
  const put=dress(g),stock=counter(b.shadows,g,level,0)
  for(let i=0;i<3;i++){
    const u=(i-1)*Math.min(end-.497,1.164)
    const k=1.148+.162*Math.sin(i+id)
    const c=tints[(i+id)%tints.length]
    stock('rugs',u,.009,-.092,k,c)
    if((i+id)%3===1)put('rugs',u-.02,level+k*.142,.014,.078,.917,0,0,tints[(i+3)%tints.length])
    b.cloth.throw(g,u,level,.052,.827,.667+.231*Math.sin(1.307*i-id),i+id)
  }
  if(o.hut){
    for(const s of [-1,1]){
      const x=s*(end-.423)
      rod(b.iron,0x4b3b32,g.pos(x,top-.071,0),g.pos(x,top-.071,.409),.017)
      garment(b.cloth,b.wood,b.iron,g,x,top-.081,.402,id+s,.914)
      b.cloth.hanging(g,x-s*.555,top-.093,-.012,.476,.948,id+1)
    }
  }
}

function ironwork(b:Joiner,o:Booth){
  const {id,g,end,trade}=o
  const hand=id%2===0?-1:1
  const put=dress(g),stock=counter(b.shadows,g,level,0)
  if(trade==='iron'){
    stock('pan',-hand*(end-.164),.038,-.27,1.121)
    stock('potlid',-hand*(end-.527),-.038,.497,1.137)
    stock('axe',-hand*.216,.129,-.042)
    stock('saw',-hand*.343,-.147,.074,1.149)
    stock('utensils',hand*(end-.598),-.013,.012,1.066)
    if(end>1.73){
      stock('ladle',hand*.408,-.031,.312)
      stock('sconce',hand*.537,-.125,.021,.733)
    }
  }else{
    stock('books',-hand*(end-.318),-.034,.148,1.108)
    put('books',-hand*(end-.342),level+.183,-.024,-.091,.926)
    stock('potlid',-hand*(end-.798),-.037,id*1.811,1.044)
    stock('candles',-hand*.283,.026,-.722)
    stock('bowl',hand*.053,-.067,.127,1.059)
    stock('ladle',.027,.149,1.229)
    stock('rugs',hand*.584,.036,.122,.972)
    stock('pitcher',hand*(end-.451),.076,.277,1.241)
    stock('flagon',hand*(end-.303),-.109,-.241)
    b.cloth.throw(g,hand*.59,level,.046,.855,.767,id)
  }
}

export function sell(b:Joiner,o:Booth){
  switch(o.trade){
    case 'butcher':
    case 'tripe':butcher(b,o);break
    case 'garden':garden(b,o);break
    case 'dairy':dairy(b,o);break
    case 'clothes':oldClothes(b,o);break
    case 'dealer':
    case 'iron':ironwork(b,o);break
  }
  if(!o.hut)return
  const {id,g,end,depth}=o
  const behind=counter(b.shadows,g,1.042,-depth+.177)
  const above=counter(b.shadows,g,1.539,-depth+.133)
  for(const s of [-1,1]){
    const x=s*(end-.412)
    behind(id%2?'basket':'bowl',x,.067,id,.916)
    if(id%3!==2||s===1)behind('rugs',x-.528*s,.022,.114,.884,tints[(id+3)%tints.length])
    above('ewer',x,.026,id*2.016,.972)
    if(id%3===0)above('flagon',x-.247*s,.009,id*.21,1.067)
    if(id%3===1)above('hamper',x-.395*s,.027,id*.44,.972)
  }
}
