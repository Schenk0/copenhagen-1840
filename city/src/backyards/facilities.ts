import {type Frame} from '../geometry'
import type {Work} from '../mason'
import {beam} from '../timbers'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {prop} from '../world'
import {runoff} from '../traffic'
import type {MarketCloth} from '../marketCloth'
import {type Shop,iron,oak,umber,setting,shelves} from './tradesFixtures'

const {sin,cos,PI}=Math

// Place repair jobs alongside the incoming timber, leaving clear
// space to tilt a wheel or swing the adze in the middle of the yard.
function wheelwright({work:w,f,put,actor,set,occupy,rnd,n}:Shop){
  for(const x of [1.341,3.519]){
    for(const s of [-1,1]){
      const y=x===1.341?
        [f.pos(x-.216,.015,n+s*.381),f.pos(x+.147,.787,n+s*.259)]:
        [f.pos(x+.216,.015,n+s*.381),f.pos(x-.147,.787,n+s*.259)]
      beam(w.wood,oak,y[0],y[1],.097,.127)
    }
    w.wood.box(umber,f,x,.773,n,.158,.096,.93)
  }
  for(const s of [-1,1])w.wood.box(0x9a683c,f,2.38,.871,n+s*.138,3.827,.136,.185)
  w.wood.box(iron,f,2.078,.854,n,.246,.218,.44)
  occupy(2.396,n,3.691,.749)
  put('saw',1.944,.981,n,.37)
  put('axe',3.65,.954,n,-.198)
  set('wheel',.817,-2.881,1.37,.978)
  if(rnd()<.64)set('wheel',1.989,-3.102,1.76,.895)
  set('case',4.405,-2.648,.706)
  actor(3.094,n-.648,3.296,n,1,'tend')
}

function barrelYard({work:w,f,actor,put,set,occupy,n,rnd}:Shop){
  for(const [i,x] of [.737,1.634,2.572,3.49,4.355].entries()){
    const k=.808+.265*rnd()
    const z=-2.936-.154*rnd()
    set('cask',x,z,rnd()*PI,k)
    if(i===2||i===3&&k>1)put('cask',x,k*.853,z,1.247,.944)
  }
  const x=1.712
  // Staves around a hollow centre, held by two temporary hoops.
  for(let i=0;i<18;i++){
    const a=2*PI*i/18,b=2*PI*(i+1)/18
    const at=(r:number,h:number,t:number)=>f.pos(x+r*cos(t),h,n+r*sin(t))
    const y=.846+.059*rnd()
    w.wood.quad(i%3===0?0x684329:oak,at(.322,0,a),at(.391,y,a),at(.391,y,b-.014),at(.322,0,b-.014))
    for(const h of [.153,.649]){
      const r=.335+h*.081
      w.iron.quad(iron,at(r,h,a),at(r,h+.051,a),at(r,h+.051,b),at(r,h,b))
    }
  }
  occupy(x,n,.812,.811)
  actor(x-.538,n+.261,x,n+.026,3,'stoop')
  set('case',3.021,-.884,.105)
  put('axe',2.92,.337,-.88,1.671)
  set('tub',4.31,-.699,.351)
}

function cistern({work:w,f,put,set,actor,occupy,x,n}:Shop){
  const k=.888,lever=.31,c=cos(lever),s=sin(lever),pivot=3.554
  put('pump',x,0,n,0,k)
  put('leverBeam',x,k*pivot,n-.17*k,0,k,lever)
  put('pumpRod',x,(pivot-.047*c-.438*s)*k,n-(.17-.047*s+.438*c)*k,0,k)
  put('piston',x,(pivot+.026*c+.17*s)*k,n+(-.17+.17*c-.026*s)*k,0,k)
  occupy(x,n-.117,.432,.826)
  set('waterPail',x+.653,n+.118,.382,.954)
  set('washTub',x-1.026,n-.655,.183)
  set('pail',x-.662,n+.273,.872)
  for(const s of [-1,1]){
    w.stone.box(0x807064,f,x+s*.212,.051,n+.947,.079,.159,1.391)
  }
  w.get('water').box(0x849190,f,x,.047,n+.947,.36,.025,1.38)
  actor(x+1.273,n+.026,x,n-.04,10,'watch')
  runoff([f.point(x,n+.09),f.point(x,n+1.529),f.point(x-.139,-.223),f.point(x+.827,.49)])
}

function freight(shop:Shop){
  const {f,work:w,set,actor,rnd,put}=shop
  const pile=Math.floor(2+rnd()*3)
  for(let i=0;i<pile;i++){
    const x=.792+i*.916
    set('case',x,-3.082,.14*rnd())
    for(let j=1;j<=i;j++)put('case',x,.349*j,-3.082,(rnd()-.5)*.177)
  }
  const u=3.352,n=-1.477
  set('chest',u,n,1.532)
  put('ledger',u,.461,n,.067)
  put('inkstand',u+.362,.458,n-.053)
  w.wood.box(umber,f,u,.091,n,.42,.056,.442)
  actor(u-.157,n-.531,u,n,5,'stoop')
  for(const [j,x]of [.746,1.251,1.817].entries())set('sack',x,-1.811+j%2*.496,.437*j,.975+.184*rnd())
  actor(2.885,-.613,u,n,2,'talk')
}

function boards({work:w,f,n,rnd,actor,set,put,occupy}:Shop){
  const sawn=rnd()<.46
  set(sawn?'lumber':'deals',2.537,-2.817,0,sawn?.923:1)
  for(const x of [1.174,3.495]){
    for(const sign of [-1,1]){
      beam(w.wood,umber,f.pos(x+sign*.25,0,-.726),f.pos(x-sign*.09,.792,-.726),.131,.166)
      beam(w.wood,umber,f.pos(x+sign*.25,0,-1.43),f.pos(x-sign*.09,.792,-1.43),.131,.166)
    }
    w.wood.box(oak,f,x,.692,-1.082,.163,.128,1.039)
  }
  const y=.857
  w.wood.box(0x9a7046,f,2.535,y,-1.081,3.813,.193,.471)
  for(let i=0;i<42;i++){
    const u=.887+rnd()*3.061
    const v=n+.176+.926*rnd()
    w.wood.quad(i%2?0xa4764b:0xc79561,f.pos(u,.006,v),f.pos(u-.016,.029,v-.115),f.pos(u+.026,.009,v-.083),f.pos(u+.036,.007,v+.021))
  }
  occupy(2.377,-1.054,3.821,.788)
  actor(2.058,-1.734,1.832,-1.087,3,'tend')
  put('saw',3.27,.953,-1.082,1.282)
}

function parcels(shop:Shop){
  const {f,work:w,put,actor,n,x,side,table,rnd,set}=shop
  const h=table(x,n,2.386)
  for(const [i,name] of (['calf','ledger','stationery','inkstand','quill'] as const).entries()){
    put(name,x+[.835,-.031,-.774,.517,.406][i],h+.01,n+(rnd()-.5)*.135,rnd()*.317)
  }
  put('lantern',x-.87,h+.127,n-.18,1.117,.802)
  shelves(shop,side,-2.621,1.064,[.32,.914,1.488])
  for(const y of [.34,.941,1.521])put('volumes',side,y,-2.631,rnd()*.168,.842)
  set('bundle',side,-1.515,1.06,1.312)
  actor(x,n-.66,x+.041,n,5,'write')
  if(rnd()<.478)actor(x+.461,n+.792,x-.074,n-.02,4,'watch')
  for(const s of [-1,1])w.wood.box(0x4c3b2b,f,x+s*.921,h-.34,n,.052,.082,.625)
}

function provisions(shop:Shop){
  const {put,actor,set,s,n,side,x,rnd,table}=shop
  const h=table(x,n,2.081)
  put('balance',x,h,n,0)
  put('basket',x+s*.74,h,n,.112,1.151)
  put('cheese',x-s*.721,h,n,-.284)
  put('knife',x-s*.512,h,n+.259,-1.318)
  shelves(shop,side,n-1.11,1.262,[.341,.941,1.543])
  for(const [j,stock] of (['rye','wicker','tub'] as const).entries()){
    put(stock,side,.342+j*.601,n-1.074,.146,.947)
  }
  actor(x-.523*s,n-.739,x,n,18,'tend')
  if(rnd()<.42)actor(x-.691*s,n+.812,x,n,6,'browse')
  set('basket',side,n+.608,1.371,1.257)
  set('sack',side-.221*s,n-.13,.468,1.062)
}

function netLoft({work:w,f,put,actor,set,rnd,occupy}:Shop){
  const y=2.451,p=f.pos
  for(const x of [.344,4.76]){
    w.wood.box(umber,f,x,y*.5,-3.446,.122,y,.122)
    occupy(x,-3.446,.182,.182)
  }
  const knot=(t:number,v:number)=>p(.344+4.416*t,y-.062-.863*t*(1-t)-1.794*v,-3.446+.148*v*sin(8*t))
  // Crossed lines are hung in shallow scallops between the two stakes.
  for(let i=0;i<20;i++){
    const t=i/20,e=(i+1)/20
    rod(w.wood,0xb5916b,knot(t,0),knot(e,0),.018,4)
    if(i%3===0)w.wood.box(0x87542e,f,.344+4.416*t,y-.069-.863*t*(1-t),-3.446,.134,.093,.092)
    for(let j=0;j<7;j++){
      const a=j/7,b=(j+1)/7
      for(const s of [-1,1]){
        const v=s===1?a:b,u=s===1?b:a
        w.wood.quad(0x70583d,knot(t,v),knot(e,u),knot(e,u+.012),knot(t,v+.012))
      }
    }
  }
  set('stool',1.856,-1.911,.077)
  actor(1.856,-1.911,2.002,-.259,14,'net')
  set('hawser',.852,-1.342,1.764,.873)
  set('washTub',2.97,-1.41,.57)
  set('case',4.064,-2.324,.114)
  for(let j=0;j<3;j++)put('herring',3.786+j*.181,.364,-2.34,rnd()*.482)
}

function basketry({work:w,f,s,actor,put,n,x,side,set,occupy,rnd}:Shop){
  const h=.724
  w.wood.box(oak,f,x,h-.074,n,2.047,.139,.811)
  for(const du of [-.868,.868])w.wood.box(umber,f,x+du,h*.465,n,.13,h*.87,.681)
  occupy(x,n,2.083,.822)
  put('hamper',x-s*.551,h,n,.389,1.243)
  put('wicker',x+s*.547,h,n,0,.828)
  for(let i=0;i<17;i++){
    const u=x-.21+rnd()*.432
    rod(w.wood,i%3?0xcd9955:0xb88441,f.pos(u,h+.015,n+.101),f.pos(u+(rnd()-.5)*.371,h+.321+rnd()*.324,n+.125),.008,4)
  }
  actor(x,n-.653,x-.015,n+.155,10,'tend')
  set('barrelBasket',side,n,.82)
  set('nested',side-s*.168,-2.65,.142,.863)
  set('bundle',side-s*.58,n+.349,.57)
  if(rnd()<.6)actor(x-.246*s,n+.951,x,n,3,'watch')
}

function linen(shop:Shop){
  const {f,work:w,actor,table,put,side,x,n,s,set,rnd}=shop
  const h=table(x,n,2.293,.851)
  shelves(shop,side,-2.499,1.056,[.237,.884,1.427],.58)
  for(let j=0;j<3;j++){
    const y=[.239,.892,1.438][j]
    put(j===2?'rugs':'bolts',side,y,-2.499,.178*j,.778)
  }
  put('shawl',x+s*.642,h,n,.036)
  put('bolts',x-s*.4,h,n,-.189,.814)
  put('bowl',x-s*.827,h,n+.159,.38)
  w.wood.box(oak,f,x,h+.037,n+.327,1.572,.041,.045)
  actor(x,n-.637,x-.301*s,n+.111,17,'tend')
  set('basket',side,-1.42,.713,1.42)
  if(rnd()<.48)actor(x-.135*s,n+.997,x,n,11,'talk')
}

const jobs=[wheelwright,barrelYard,cistern,freight,boards,parcels,provisions,netLoft,basketry,linen]
export function service(w:Work,f:Frame,kind:number,seed:number){
  jobs[kind-12](setting(w,f,seed))
}

// A roof on a back wall or a sun cloth across the bench. Avoid putting
// posts across either the working space or the opening towards the gate.
export function shelter(w:Work,cloth:MarketCloth,f:Frame,kind:number,seed:number){
  if([4,8,9,10,11,14,16,19].includes(kind))return
  const oven=kind===6
  const boards=oven||seed%4===0
  if(!boards&&seed%3===0)return
  const {pos:p}=f
  const timber=seed%3===0?0x514333:0x684a30
  const back=-3.577,span=4.879,left=.108
  const eaves=oven?3.311:2.551+.106*(seed%4)
  const length=oven?2.996:2.723+.34*(seed%3)
  const top=eaves+.582
  for(const x of [left,left+span]){
    w.wood.box(timber,f,x,top*.5,back,.142,top,.142)
    w.wood.box(timber,f,x,eaves*.5,back+length,.115,eaves,.115)
    for(const n of [back,back+length]){
      prop(rectangle(f,x,n,.169,.181))
      w.stone.box(0x827466,f,x,.119,n,.197,.278,.219)
    }
    beam(w.wood,umber,p(x,top,back),p(x,eaves,back+length),.127,.106)
    beam(w.wood,timber,p(x,eaves-.558,back+length),p(x,eaves+.071,back+length-.605),.083,.087)
  }
  for(const [y,n]of [[top,back],[eaves,back+length]]){
    w.wood.box(timber,f,2.547,y-.047,n,5.067,.129,.113)
  }
  if(boards){
    prop(rectangle(f,2.547,back-.032,5.069,.153))
    const panels=24
    for(let j=0;j<panels;j++){
      const x=.061+(j+.5)*4.969/panels
      w.wood.box(j%3?0x755537:0x694e35,f,x,top*.496,back-.045,.203,top*.998,.067)
    }
    for(const h of [.339,1.68,top-.116])w.wood.box(timber,f,2.547,h,back+.023,5.092,.131,.126)
    const v=back+length+.121
    w.roof.quad(seed%2?0x8c4a31:0x99422d,p(0,eaves+.038,v),p(0,top+.079,back-.115),
      p(5.094,top+.079,back-.115),p(5.094,eaves+.038,v),2.589,1.49)
    return
  }
  const field=[0xdac6a0,0x927c59,0xc0ad8e,0xc2b599,0xd4c59f][seed%5]
  const spec={field,trim:seed%2?0x80482c:0x475847,braid:seed%3===2?1:0}
  const hang=(u:number)=>sin(PI*u)*.212+.022*sin(20*u)
  cloth.patch(28,7,5.06,spec,(u,v)=>({
    p:p(.017+u*5.06,top+.106-.582*v-hang(u)*.557*sin(PI*v),back+v*length),
    grain:[u*5.06,v*length],slack:.355*sin(PI*v)*sin(PI*u),hem:.168+(1-v)*length
  }))
  cloth.patch(28,3,5.06,spec,(u,v)=>({
    p:p(.017+u*5.06,eaves+.106-v*(.219+.192*hang(u)),back+length+.056+.013*sin(23*u)),
    grain:[u*5.06,v*.279],slack:v*.59,hem:(1-v)*.217
  }))
}
