import {workingAnvil} from '../anvil'
import {promenade} from '../company'
import {hearthLight} from '../embers'
import {block,brass,iron,oak,pine,tar} from '../fladen/kit'
import {Batch,random,type Frame} from '../geometry'
import {onDuty,teal} from '../holmen/yard/exterior'
import {writingDesk} from '../ledger'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {ceiling,depth,divisions,door,entrance,half,head,opening,pitch,shop as f,width} from './workrooms'

const p=f.pos,pt=f.point,put=dress(f),set=stand(f)
const lime=0xd4c9ac,green=0x46584b,walnut=0x573821
const {PI,sin,cos}=Math

function rooms({body,trim}:YardWork){
  const wash=trim.get('whitewash'),b=trim.wood
  const wall=(l:number,r:number,a:number,d:number)=>{
    wash.box(lime,f,(l+r)/2,ceiling/2,(a+d)/2,r-l,ceiling,d-a)
    b.box(green,f,(l+r)/2,.183,(a+d)/2,r-l+.025,.334,d-a+.043)
  }
  trim.get('floorboards').quad(0xc8a27a,p(.022,.021,0),p(.022,.021,depth),p(width,.021,depth),p(width,.021,0),depth/3.18,width/2.721)
  wash.box(0xdacdb2,f,width/2,ceiling+.076,depth/2,width,.154,depth)
  wall(0,width,depth-.093,depth+.093)
  wall(width-.088,width+.088,0,depth)
  // Limewash around the real panes. Keep the sill and its reveal in
  // the same bay as the sash on the outside.
  const lining=(g:Frame,x:number,span:number)=>{
    for(const [h,y] of [[.913,.473],[ceiling-2.773,(ceiling+2.773)/2]])
      wash.box(lime,g,x,y,.169,span,h,.113)
    for(const s of sides){
      const w=span/2-.584
      wash.box(lime,g,x+s*(.584+w/2),1.863,.169,w,1.851,.113)
    }
    b.box(pine,g,x,.887,.234,1.396,.101,.249)
    b.box(green,g,x,.196,.231,span,.348,.056)
    b.box(oak,g,x,.74,.236,span,.054,.096)
  }
  for(let i=0;i<14;i++){
    lining(f,(i+.5)*pitch,pitch)
    b.box(0x736047,f,i*pitch,ceiling-.084,depth/2,.154,.177,depth)
  }
  const end=at(f,0,4*entrance/5,PI/2)
  for(const x of [entrance/5,3*entrance/5])lining(end,x,2*entrance/5)
  wall(.082,.218,4*entrance/5,entrance-door)
  wall(.082,.218,entrance+door,depth)
  wash.box(lime,f,.155,(head+ceiling)/2,entrance,.192,ceiling-head,2.1)
  for(const s of sides){
    // The paint on the pair of leaves is a reconstruction.
    const n=entrance+s*door
    b.box(green,f,.209,head/2,n,.271,head,.131)
    const a=at(f,-.09,n,-s*1.417)
    for(let i=0;i<6;i++)b.box(teal,a,0,1.198,s*(.064+i*.137),.102,2.357,.132)
    for(const h of [.223,1.305,2.169]){
      b.box(teal,a,0,h,s*.414,.171,.112,.823)
      trim.iron.box(iron,a,-.093,h,s*.276,.027,.063,.583)
    }
    for(const u of [-.062,.062])b.box(teal,a,u,1.205,s*.779,.074,2.341,.091)
    body.iron.post(brass,a.point(-.129,s*.714),1.109,1.197,.048,.048,8)
    block(a,0,s*.412,.139,.814)
  }
  for(const x of divisions){
    wall(x-.09,x+.09,.112,opening-half)
    wall(x-.09,x+.09,opening+half,depth)
    wash.box(lime,f,x,(head+ceiling)/2,opening,.181,ceiling-head,2*half)
    for(const n of [opening-half,opening+half])b.box(green,f,x,1.212,n,.286,head,.093)
    b.box(green,f,x,head,opening,.282,.164,2*half+.26)
    b.box(oak,f,x,.039,opening,.297,.046,half*2)
  }
}

// Use the militia rack at Strandgade as a reference for the arms in store.
function rack({trim}:YardWork,x:number,n:number){
  const g=at(f,x,n,PI)
  const {wood,iron:metal}=trim,q=g.pos
  for(const s of sides){
    wood.box(oak,g,1.581*s,.815,0,.131,1.617,.136)
    wood.box(walnut,g,1.581*s,.116,0,.174,.196,.581)
  }
  for(const h of [.163,1.095])wood.box(pine,g,0,h,0,3.319,.153,.133)
  for(let i=0;i<11;i++){
    if(i===2||i===8&&x<9)continue
    const u=.279*(i-5)
    beam(wood,i%3?walnut:oak,q(u,.045,.36),q(u,.608,.194),.068,.123)
    beam(wood,oak,q(u,.617,.195),q(u,1.42,.12),.046,.058)
    rod(metal,iron,q(u,.451,.264),q(u,1.531,.155),.03,7)
    for(const [h,a] of [[.102,.348],[.497,.251],[1.281,.16]]){
      metal.box(brass,g,u,h,a,.083,.045,.125)
    }
    metal.box(iron,g,u-.046,.531,.267,.035,.117,.091)
  }
  block(f,x,n-.123,3.339,.672)
}

function worktop({trim}:YardWork,x:number,id:number){
  const g=at(f,x,.785,id%2?.014:-.012)
  const q=g.pos,{wood,iron:metal}=trim
  for(const d of sides){
    for(const s of sides)wood.box(oak,g,s*1.593,.408,d*.315,.143,.816,.148)
    wood.box(walnut,g,0,.694,d*.32,3.389,.194,.088)
    for(const y of [.271,.829])wood.box(y<.4?oak:pine,g,0,y,.211*d,3.706,.087,.419)
    wood.box(oak,g,d*1.602,.235,.001,.083,.082,.781)
    const u=d*1.188
    wood.box(0x875333,g,u,.704,.39,.723,.172,.051)
    metal.box(0x493733,g,u,.702,.43,.207,.04,.063)
  }
  block(g,0,0,3.758,.906)
  for(const s of sides){
    rod(wood,oak,q(-.937,.895,-.16*s),q(.646,.895,-.152*s-.093),.028,7)
    rod(metal,0x645f56,q(-.613,.93,-.169*s),q(.659,.93,-.15*s-.098),.023)
  }
  const vice=id%2?-.983:.947
  for(const dx of [-.102,.102])metal.box(iron,g,vice+dx,.952,.355,.069,.214,.198)
  metal.box(iron,g,vice,.86,.337,.332,.076,.296)
  rod(metal,iron,q(vice,.888,.377),q(vice,.867,.641),.043)
  rod(metal,0x816c52,q(vice-.126,.664,.61),q(vice+.116,1.072,.61),.012)
  for(const s of sides){
    const u=-vice*1.412
    rod(wood,oak,q(u,.894,.345*s),q(u+.12,.894,.02*s),.024)
    metal.box(iron,g,u+.121,.916,.02*s,.16,.073,.071)
  }
  const use=dress(g)
  use('case',-1.024,.317,0,.022,.457)
  if(id%2)use('pot',1.489,.874,-.116,0,.416)
  else use('candles',-1.653,.878,-.15,.064,.811)
}

function fire(work:YardWork){
  const {trim}=work,brick=trim.get('red')
  const x=6*pitch,n=5.338
  brick.box(0x854531,f,x,.426,n,2.184,.852,1.39)
  brick.box(0x472924,f,x,1.357,n+.597,2.182,1.113,.22)
  for(const d of sides){
    brick.box(0x713625,f,x+d*.923,1.374,n+.031,.201,1.095,1.28)
    trim.iron.box(iron,f,x+d*.84,1.718,n-.45,.079,.53,.127)
  }
  trim.stone.box(tar,f,x,.871,n,2.311,.092,1.552)
  trim.get('whitewash').box(0x93806a,f,x,2.586,n,2.139,1.189,1.484)
  trim.iron.box(iron,f,x,1.996,n,2.31,.153,1.573)
  coals(work,x,n)
  block(f,x,n,2.302,1.456)
  workingAnvil(work,at(f,x-.114,3.981,.348),'armourer')
  set('pail',14.31,5.434,-.16)
  set('tub',11.126,5.421,.163,.799)
}


// A shallow bed. Fractured dark coke covers a red seam, with the
// interior of the hood picking up light from the same material.
function coals({trim}:YardWork,x:number,n:number){
  const fire=new Batch(),rng=random(2719)
  const glow=p(x,1.072,n-.117)
  fire.box(0x513028,f,x,1.4,n+.474,1.805,.957,.027)
  fire.box(0x492f25,f,x,1.928,n-.054,1.741,.021,1.107)
  for(const s of sides)fire.box(0x4c3021,f,x+s*.804,1.416,n-.045,.027,1.018,1.09)
  for(let i=0;i<352;i++){
    const a=2*PI*rng(),d=Math.sqrt(rng()),u=x+.742*d*cos(a),z=n-.079+.468*d*sin(a)
    const r=.031+.057*rng()
    const base=.932+.127*(1-d*d)
    const c=d<.788&&rng()<.245?0xc44a21:rng()<.521?0x2f2922:0x66514d
    const tip=p(u+(rng()-.5)*r,base+r*(.29+rng()*.52),z)
    const edge=(k:number)=>p(u+r*cos(k*PI/3+a),base-.024,z+r*sin(k*PI/3+a))
    const foot=(k:number)=>p(u+r*cos(k*PI/3+a),.915,z+r*sin(k*PI/3+a))
    for(let k=0;k<6;k++){
      fire.tri(c,edge(k),tip,edge(k+1))
      fire.quad(c,edge(k),edge(k+1),foot(k+1),foot(k))
    }
  }
  fire.mesh(trim.group,hearthLight(glow,.276))
}

function toolBoard({trim}:YardWork,x:number){
  const n=depth-.213
  for(let i=0;i<6;i++)trim.wood.box(i%2?walnut:oak,f,x,1.007+.182*i,n,2.978,.179,.063)
  for(const h of [.859,1.548,2.093])trim.wood.box(pine,f,x,h,n-.173,3.126,.067,.362)
  const rng=random(Math.floor(x*43))
  for(let i=0;i<10;i++){
    const u=x-1.231+i*.265,h=1.932-.154*rng()
    trim.iron.post(iron,pt(u,n-.071),1.607,h,.026,.018,6)
    trim.wood.post(0xaa7244,pt(u,n-.071),h,h+.108,.034,.024,7)
    if(i%3===0)trim.iron.box(0x676056,f,u,1.633,n-.071,.142,.047,.046)
    if(i%4===0)put('pot',u,.895,n-.18,0,.5)
    else trim.wood.box(tar,f,u,.948,n-.207,.234,.155,.254)
  }
  trim.wood.box(oak,f,x,.853,n-.328,3.2,.142,.687)
  for(const s of sides){
    trim.wood.box(oak,f,x+s*1.336,.452,n-.521,.115,.868,.121)
    beam(trim.wood,pine,p(x+s*1.336,.26,n-.523),p(x+s*1.014,.809,n-.523),.082,.071)
  }
  block(f,x,n-.358,3.21,.724)
}

function drawers({trim}:YardWork,x:number,n:number){
  trim.wood.box(walnut,f,x,1.064,n,1.496,2.101,.51)
  for(const h of [.147,2.118])trim.wood.box(0x92633d,f,x,h,n,1.621,.111,.612)
  for(let i=0;i<4;i++)for(let j=0;j<7;j++){
    const u=x+(i-1.5)*.352,h=.343+j*.258
    trim.wood.box((i+j)%3?pine:oak,f,u,h,n-.274,.342,.237,.066)
    trim.iron.box(brass,f,u,h,n-.311,.121,.072,.022)
    trim.iron.box(0x5d4931,f,u,h-.019,n-.333,.097,.022,.044)
  }
  block(f,x,n,1.563,.607)
}

function office(){
  const g=at(f,28.456,1.675,.016),place=dress(g)
  place('table',0,0,-.284,0,[1.3,1.207,.944])
  block(g,0,-.284,1.42,.652)
  const desk=writingDesk(g,(name,x,z=0,turn=0,k=1)=>place(name,x,.965,-.284+z,turn,k))
  place('volumes',.532,.965,-.199,.415,.716)
  onDuty(desk,g.point(-.198,.313),2,'bookkeeper')
  set('stool',28.962,4.709,-.115)
  put('books',28.299,2.176,5.816,.163,.78)
}

export function gunsmiths(work:YardWork){
  rooms(work)
  rack(work,2.375,5.849)
  rack(work,8.16,5.849)
  rack(work,16.98,5.847)
  rack(work,24.775,5.84)
  for(const [i,x] of [2.229,6.441,12.649,16.911,21.087,25.223].entries())worktop(work,x,i)
  // Waxed pegs and shallow shelves on the backs of the partitions.
  for(const [x,side] of [[divisions[0],-1],[divisions[1],1],[divisions[2],-1]]){
    const g=at(f,x+side*.112,4.994,side*PI/2),use=dress(g)
    work.trim.wood.box(walnut,g,0,1.56,0,1.988,.124,.056)
    for(let i=0;i<6;i++)rod(work.trim.wood,oak,g.pos(i*.286-.709,1.553,.015),g.pos(i*.286-.709,1.601,.14),.019)
    for(const n of [-.833,.833]){
      work.trim.wood.box(pine,g,n,1.244,.166,.051,1.908,.336)
      beam(work.trim.wood,oak,g.pos(n,.762,.095),g.pos(n,1.121,.365),.066,.062)
    }
    for(const y of [1.124,2.117])work.trim.wood.box(oak,g,0,y,.181,1.919,.056,.383)
    use('lantern',.584,1.152,.218,.153,.866)
    use('case',-.315,2.145,.162,.04,.809)
    use('board',-.323,1.152,.188,.107)
    use('saw',-.33,1.195,.221,.016,.781)
    block(g,0,.172,1.88,.419)
  }
  for(const x of [3.34,8.084,15.389,23.89]){
    put('case',x,.021,.743,0,.834)
    put('board',x-.172,.875,.713,.113,.842)
  }
  put('lantern',2.716,.876,.648,.117,.771)
  put('pitcher',16.558,.875,.878,-.125)
  put('saw',21.979,.875,.502,.185,.819)
  onDuty(pt(6.412,1.572),pt(6.628,.809),1,'tend')
  onDuty(pt(3.89,4.873),pt(3.461,5.64),3,'stoop')
  onDuty(pt(20.331,1.557),pt(20.531,.811),3,'tend')
  fire(work)
  office()
  set('stool',22.973,1.744,-.193)
  set('tub',8.661,1.195,.089,.844)
  toolBoard(work,20.915)
  drawers(work,5.267,5.876)
  drawers(work,28.387,5.864)
  set('pail',19.349,5.377,-.671)
  set('stool',5.04,1.92,.17,.89)

  // A pair moving between the yard and the quay. No goods for sale
  // outside the door. A single man waits for the entrance to clear.
  promenade([pt(-1.842,5.426),pt(-2.154,1.253),pt(-1.134,-2.36),pt(4.135,-3.67),
    pt(20.711,-3.931),pt(32.471,-3.45),pt(36.977,-1.709),pt(37.614,3.813),
    pt(36.483,10.017),pt(32.199,13.687),pt(21.54,14.211),pt(6.419,14.715),
    pt(.641,14.299),pt(-1.707,10.011)],113,[{at:0,clothes:[3],pause:[0,7.683]},{at:42.6,clothes:[5,4]}])
}
