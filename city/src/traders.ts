import {type Frame,Batch,random} from './geometry'
import {type Work,legend,sides} from './mason'
import {counter} from './display'
import {booth,type Workshop,sill,hang,shelfEdge} from './booth'
import {porticoHeight as level} from './boursePlan'
import {broadside} from './letterpress'
import {pictureFrame,print,printMesh} from './prints'
import {writingDesk} from './ledger'
import {resident} from './crowd'
import {dress} from './models'
import plan from '../assets/interiors/sterm.webp'

export function cityPlan(t:Work,f:Frame,u:number,h:number,n:number,w:number){
  const high=w*1690/2048
  const mount=pictureFrame(t,f,u,h,n,w,high,.055)
  const map=new Batch()
  print(map,f,u,h,mount,w,high)
  printMesh(t,map,plan)
}

type Dealer=ReturnType<typeof booth>

function keeper(f:Frame,x:number,outfit:number,a=0){
  resident(f.point(x,-1.061),Math.atan2(f.dz,-f.dx)+a,outfit,'tend')
}

// Kraks Vejviser 1840, pp. 481 and 154. The same booth had commissions
// for Frederiksværk, as well as Richter's silk and woollen trade.
export function richter(work:Workshop,d:Dealer){
  const {f,front,shelf,w,top,put}=d
  const {trim}=work
  legend(trim,f,0,top-.187,.167,2.733,.292,['Nº 4.    H. W. Richter.'])
  const r=random(40128)
  const shades=[0xf2dad1,0xacc5dc,0xf5edbd,0xfacfc1,0xe5effd]
  for(let row=0;row<4;row++){
    const stock=shelf(.803+.458*row)
    for(let i=0;i<5;i++){
      const x=w*(i-2)/5.5
      const k=.987+r()*.08
      const tint=shades[(i+2*row)%shades.length]
      if(row%2&&i%2){
        stock('bolts',x,-.01,Math.PI*.5,.837,tint)
        continue
      }
      stock('rugs',x,0,.061-r()*.167,k,tint)
      put('rugs',x,level+.803+.458*row+.141*k,shelfEdge-.152,.125-r()*.197,.939,0,0,
        shades[(i+row+1)%shades.length])
    }
  }
  const rack=hang(trim,f,top,w)
  rack(-1.593,1.695,1.693,0xabc8e8)
  rack(-.964,1.164,1.249,0xffcbaf)
  rack(1.386,1.61,1.516,0xe5eda7)
  rack(1.794,.706,1.003,0xe7d2c9)
  front('bolts',-1.42,.022,1.602,1.108)
  front('rugs',-.731,.044,-.12,.969,0xbbe8ff)
  front('candles',-.364,.108,.323,.876)
  front('candles',-.518,-.098,.114,1.084)
  front('ledger',.177,-.078,3.239,1.014)
  front('rugs',.803,.011,.13,1.017)
  put('rugs',.815,sill+.147,-.273,-.039,.847,0,0,0xe1eccc)
  front('pan',1.291,-.021,.18,.958)
  front('potlid',1.694,-.035,-.118,.929)
  keeper(f,.073,5,-.172)
}

export function schubothe(work:Workshop,d:Dealer){
  const {f,top,w,shelf,front,put}=d
  const {trim}=work
  legend(trim,f,0,top-.183,.158,3.156,.309,['Nº 9.    J. H. Schubothes Boghandel.'])
  const r=random(98115)
  const dyes=[0xe8c5a5,0xf6efda,0xc0e2e8,0xdae2b2,0xecdee9]
  const interval=(w-.223)/8
  for(let j=0;j<5;j++){
    const y=.583+.381*j
    const stock=shelf(y)
    for(let i=0;i<8;i++){
      const x=(i-3.5)*interval
      const tint=dyes[Math.floor(r()*dyes.length)]
      if(r()<.171){
        stock('books',x,0,r()*.118,.944,tint)
        if(r()>.381)put('stationery',x+.046,level+y+.162,shelfEdge-.149,-.169,.96)
      }else{
        const id=(r()>.521)?'calf':'volumes'
        const scale=interval/(id==='calf'?.507:.552)
        stock(id,x,-.016-r()*.041,.03-r()*.061,scale,tint)
      }
    }
  }
  // An imagined announcement based on Berlingske Tidende, 10 June,
  // p. 3. It represents the title and date, not the original typography.
  const x=w*.5-.349
  trim.wood.box(0x653d21,f,x,sill+.438,-.233,.573,.739,.055)
  trim.wood.box(0x714e35,f,x,sill+.071,-.247,.541,.134,.32)
  broadside(trim,f,x,sill+.461,-.191,.507,.649,[
    [61,'Udkommen er'],[131,'Trælternen.'],[62,'En Skildring fra Fortiden.'],
    [41,'af Forfatterinden til'],[48,'„Præſidentens Døttre“,'],[48,'„Nabofamilierne“ etc.'],
    [22,''],[56,'Overſat af Julin-Fabricius.'],[28,''],[53,'J. H. Schubothes Boghandling.']
  ],.479)
  front('calf',-1.852,.034,-.012)
  front('books',-1.342,-.037,-.046,1.284)
  put('books',-1.34,sill+.216,-.313,.092,1.05)
  front('books',-.857,.023,-.163,1.127)
  const clerk=writingDesk(f,front)
  front('stationery',.346,.136,-.056,1.189)
  front('volumes',.864,.079,-.054,1.038)
  front('books',1.427,-.097,.112,.996)
  front('stationery',1.438,.147,-.052)
  resident(clerk,Math.atan2(f.dz,-f.dx),2,'write')
}

export function jensen(work:Workshop,d:Dealer){
  const {f,top,w,shelf,front,put}=d
  legend(work.trim,f,0,top-.193,.157,3.207,.357,
    ['Nº 14.    Hermann Jensen.','Meubel- og Galanterihandel.'])
  const back=shelf(1.168)
  const high=shelf(1.677)
  const ledge=shelf(2.117)
  for(const s of sides){
    const x=s*(w*.5-.497)
    put(s<0?'standur':'bornholm',x,level,-1.218,s*.124)
    high('saucers',.666*s,0,.074,1.073)
    high('flagon',s,0,.345,.848)
    for(let j=0;j<3;j++){
      const u=s*(.157+.277*j)
      back('coffeeCup',u,.038,j+1.195,.961)
      ledge(j===0?'decanter':'candles',u,-.091,.066,.949)
    }
    ledge('lampChimney',s*1.164,-.086)
  }
  high('decanter',0,-.013,.144)
  high('candles',-.294,.014,-.141)
  front('decanter',-1.608,-.046,-.42)
  front('decanter',-1.413,.094,.52,.78)
  front('coffeeCup',-1.143,.031,-.084)
  front('saucers',-.831,-.057)
  front('coffeeCup',-.486,.146,.871,.947)
  front('coffeeCup',-.521,-.108,-1.671,.949)
  front('saucers',-.086,.001,-.034,1.149)
  put('coffeeCup',-.11,sill+.095,-.294,.096)
  front('books',.411,-.021,.095)
  front('candles',.763,.071,-.448,1.19)
  front('candles',.911,-.109,-.143,.977)
  front('saucers',1.356,.084,.162,.918)
  front('lampChimney',1.602,-.112)
  front('lampChimney',1.796,.062)
  keeper(f,.196,10,-.23)
}

export function furnishings(work:Workshop,f:Frame,w:number,y:number,n:number){
  const put=dress(f)
  for(const s of sides){
    put('empireChair',s*(w*.5-.411),y,n+.274,s*.4,.988)
  }
  put('table',0,y,n)
  const stock=counter(work.shadows,f,y+.799,n)
  stock('stationery',.196,.107,.094)
  stock('decanter',-.361,-.091,.341)
  stock('coffeeCup',-.249,.146)
  stock('candles',.33,-.126,-.119,1.056)
}
