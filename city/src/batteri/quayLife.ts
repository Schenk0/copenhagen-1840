import {barrow} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam,ring} from '../timbers'
import {pt,quay,route} from '../toejhus/site'
import {turnings} from '../trinity/carving'
import {spread} from '../wilders/earth'
import type {YardWork} from '../wing'
import {angle,conversation,occupy,stage} from './life'
import {oven,roofed} from './site'

const tar=0x43332a,spar=0x88633e,iron=0x413b32,rope=0xb08a58

function loads(f:Frame,kind:'wine'|'cases'|'sacks'|'wood',count:number){
  const put=dress(f),set=stand(f),rnd=random(Math.round(f.x*6713))
  if(kind==='wood'){
    for(let i=0;i<count;i++){
      set('deals',0,i*1.644,.027*i)
      if(!i)put('deals',.119,.752,0,-.013,.882)
    }
    return
  }
  for(let i=0;i<count;i++){
    const u=i-(count-1)*.5
    if(kind==='wine'){
      const k=.964+rnd()*.233
      set('cask',u,.092*rnd(),rnd(),k)
      if(i%3!==2&&count>2)put('cask',u,.873*k,.072,rnd(),k*.944)
      if(i===1)set('cask',u+.133,.999,.273)
    }else if(kind==='cases'){
      const theta=.133*rnd()-.066
      for(const s of sides)set('case',u,.264*s,theta,1.109)
      put('case',u,.39,.021,Math.PI*.5-theta)
      if(i%2===0)put('bundle',u,.744,.043,rnd()+.681,.922)
    }else{
      set('sack',u*.628,.086*rnd(),.433*rnd(),1.214)
      set('bundle',u*.628,.597+rnd()*.172,-.373*rnd(),1.093)
    }
  }
}

function cooper(f:Frame){
  const set=stand(f),put=dress(f)
  set('table',0,0)
  put('board',.017,.811,.049,.097)
  put('saw',.031,.849,.023,-.082)
  set('case',-1.071,.001,-.034)
  put('axe',-1.061,.355,.031,.13)
  set('tub',1.134,.148)
  set('nested',1.266,-.667)
  set('cask',-1.778,-.862,.536)
  onDuty(f.point(.051,.864),f.point(.013,.029),3,'tend')
  onDuty(f.point(1.932,-.236),f.point(1.021,-.077),2,'stoop')
}

// The long sheds have tall hatches towards the water and matching loading
// doors inland. Keep both ways round the hanging pallets open to walkers.
export function workers(w:YardWork){
  spread(w.body.group,'Havnegaarden',quay,116,-210,72,42,
    [[147,-153,26,12],[154,-172,21,11],[175,-166,17,14],[199,-181,22,10],[205,-155,29,17],[236,-186,24,12]])
  loads(at(roofed,3.719,1.362),'wine',5)
  loads(at(roofed,12.803,1.722),'cases',4)
  tally(at(roofed,8.183,.794,.028))
  onDuty(roofed.point(1.394,.353),roofed.point(2.232,.936),3,'stoop')
  stand(roofed)('chest',6.893,1.438,.074)
  stand(roofed)('stool',9.658,2.127,-.211)
  loads(at(roofed,17.093,-1.388,.176),'sacks',5)
  onDuty(roofed.point(16.927,.226),roofed.point(16.431,-1.37),5,'watch')
  stand(roofed)('tub',18.509,1.161)
  const put=dress(roofed)
  w.body.wood.box(tar,roofed,10,4.267,2.071,20.271,.164,.184)
  for(const x of [3.341,13.775,18.271]){
    rod(w.trim.iron,iron,roofed.pos(x,4.267,2.071),roofed.pos(x,3.124,2.071),.016)
    put('lantern',x,2.714,2.071,.316)
  }

  loads(stage(127.196,181.599,.177),'wood',2)
  loads(stage(134.253,177.852,.194),'cases',5)
  cooper(stage(140.578,178.151,.24))
  loads(stage(149.159,181.585,.182),'wine',4)
  onDuty(pt(146.881,179.452),pt(145.332,183.663),3,'haul')
  conversation(stage(153.482,180.681,.628),13,2)
  barrow(pt(166.928,181.591),angle(quay)+.287,'food')
  marketCart(pt(166.097,170.311),angle(quay)+1.391,4,'tubs')
  onDuty(pt(163.959,171.99),pt(164.961,172.281),5,'talk')
  onDuty(pt(164.541,170.816),pt(163.959,171.99),3,'watch')
  loads(stage(131.921,145.332,.042),'wood',2)
  loads(stage(143.831,142.812,-.114),'sacks',6)
  barrow(pt(152.736,148.793),angle(quay)+.738,'cargo')
  onDuty(pt(152.987,147.434),pt(151.816,147.814),2,'watch')
  conversation(stage(135.927,154.456,.509),4,3)
  loads(stage(165.512,154.016,-.488),'wine',4)
  loads(stage(179.104,155.433,-.547),'cases',4)
  loads(stage(198.608,144.994,-.523),'wood',2)
  barrow(pt(209.094,140.622),angle(quay)+2.854,'empty')
  onDuty(pt(210.922,140.353),pt(210.241,141.213),3,'stoop')
  conversation(stage(187.866,152.082,-.619),7,3)
  loads(stage(189.733,184.773,.188),'sacks',5)
  marketCart(pt(180.794,185.434),angle(quay)+.111,3,'bundles')
  onDuty(pt(179.464,184.14),pt(180.415,185.413),3,'haul')
  onDuty(pt(184.428,184.029),pt(182.974,185.213),2,'talk')
  tally(stage(190.317,187.163,.223))
  loads(stage(204.122,189.517,.19),'wine',5)
  loads(stage(211.767,191.998,.279),'cases',3)
  onDuty(pt(204.117,187.819),pt(204.584,189.892),3,'stoop')
  stand(quay)('hawser',213.313,-190.793,-.781)
  loads(stage(191.463,173.771,-.524),'wood',1)
  cooper(stage(201.722,168.487,-.517))
  loads(stage(211.733,162.237,-.432),'wine',3)
  barrow(pt(212.871,174.146),angle(quay)-2.047,'cargo')
  conversation(stage(216.416,181.189,-.212),5,7)
  errands(route([128.415,172.842],[143.252,174.523],[164.728,176.86],[185.32,179.47],
    [209.174,183.414],[219.254,187.561],[220.742,190.821],[212.52,187.973],[186.866,181.871],
    [164.947,178.896],[136.118,171.316],[129.582,169.915]),[2,3,7,3,5,11,13,3,7,5],1.107,[1,3,7])
  errands(route([153.118,159.143],[165.81,159.441],[180.161,159.276],[198.145,149.666],
    [209.441,142.768],[215.774,139.015],[216.272,140.512],[207.925,146.781],[185.135,160.814],
    [167.491,162.631],[152.887,161.044]),[3,5,3,4,11,2],1.223,[2])

  // Leave the riverside edge of each portal open. Cast-off hawsers sit
  // near the tide poles while cargo is stacked against the dry wall.
  for(const [x,v,kind,count]of [
    [135.616,192.488,'cases',4],[151.57,195.965,'wine',2],[166.897,196.761,'sacks',3],
    [180.819,201.036,'cases',3],[199.261,205.409,'sacks',3],[213.773,208.222,'wine',2],
    [228.124,211.017,'cases',3],[245.883,214.904,'sacks',4],
  ] as const)loads(stage(x,v,.207),kind,count)
  for(const [x,v]of [[145.183,198.921],[169.031,203.381],[189.331,207.528],[215.483,212.729],
    [241.321,218.034],[251.123,219.264]]){
    stand(quay)('hawser',x,-v,-.173)
    onDuty(pt(x+1.12,v-.118),pt(x-.142,v-.203),x>200?13:3,'stoop')
  }
  conversation(stage(177.407,204.767,.27),2,3)
  onDuty(pt(208.463,209.982),pt(208.433,207.334),3,'watch')
  onDuty(pt(225.132,214.454),pt(227.013,219),13,'watch')
  errands(route([130.473,193.528],[133.817,193.997],[149.216,197.327],[170.637,201.442],
    [190.017,205.231],[215.925,210.438],[240.474,215.381],[252.101,217.552],[257.229,219.574],
    [251.197,218.163],[236.074,215.763],[214.364,211.018],[190.123,206.097],[166.143,201.713],
    [140.327,195.918],[130.54,194.345]),[3,4,3,7,5,2,3,13,4,5,3],1.112,[0,2,6,10])
}

// Conical sugar moulds drain point down into catch jars. The finished
// loaves stand on their broad ends, some newly out of the blue paper.
function moulds(w:YardWork,f:Frame){
  const clay=w.trim.get('render'),board=w.body.wood
  const r=random(728)
  const table=4.611
  for(const s of sides){
    for(const n of [-.26,.26])board.box(tar,f,2.043*s,.47,n,.102,.946,.103)
    board.box(spar,f,0,.843,s*.314,table,.155,.095)
    board.box(spar,f,0,.823,s*.126,table,.102,.187)
    board.box(tar,f,0,.178,s*.213,table,.095,.191)
  }
  occupy(f,0,0,table,.728)
  for(let i=0;i<11;i++){
    const u=(i-5)*.406
    const brown=[0x865237,0xb96a46,0xb98056,0xaa654a][i%4]
    turnings(clay,brown,f,u,0,[[.228,.066],[.327,.143],[.471,.153],[.561,.067],[.608,.068],
      [.622,.089],[.664,.089],[.667,.05],[.561,.041]],9)
    turnings(clay,brown,f,u,0,[[.542,.016],[.641,.043],[1.138,.161],[1.153,.179],
      [1.209,.181],[1.213,.153],[1.159,.149],[.718,0]],12)
    if(i>1){
      const h=1.147+r()*.042
      turnings(clay,i%3?0xc19464:0x9e6843,f,u,0,[[h,.152],[h,0]],11)
    }
  }
  onDuty(f.point(-.337,.766),f.point(-.551,0),3,'tend')
  onDuty(f.point(1.91,.934),f.point(1.11,0),2,'watch')
}

function loaves(w:YardWork,f:Frame){
  const put=dress(f),set=stand(f)
  for(const s of sides)set('table',.576*s,0)
  put('balance',.764,.811,0,.141,.763)
  for(let i=0;i<8;i++){
    const u=-.953+Math.floor(i*.5)*.383,n=i%2?.162:-.138
    const paper=i===0||i===3||i===7
    turnings(w.trim.get('chips'),paper?0x395875:0xf2e5c4,f,u,n,
      [[.804,.133],[.963,.122],[1.438,.041],[1.471,.022],[1.475,0]],10)
    if(paper)for(const y of [.901,1.216]){
      const r=y>1?.09:.131
      turnings(w.trim.wood,0xd5bf86,f,u,n,[[y-.009,r],[y+.009,r]],10)
    }
  }
  set('case',1.803,.056,.194)
  set('sack',2.357,.551,.123)
  set('stool',-1.723,.129,.331)
  onDuty(f.point(.437,-.721),f.point(.329,.106),5,'tend')
  onDuty(f.point(.089,.861),f.point(.521,-.342),3,'browse')
}

function shade(w:YardWork,f:Frame,cloth:MarketCloth,width:number,colour:number){
  const b=w.body.wood,h=3.224
  for(const s of sides){
    const u=s*width*.5
    b.box(tar,f,u,h*.5,0,.134,h,.138)
    occupy(f,u,0,.135,.138)
    rod(b,spar,f.pos(u,h,-1.944),f.pos(u,h,1.941),.083)
    beam(b,spar,f.pos(u,h-.927,0),f.pos(u,h-.058,1.138),.081,.089)
    beam(b,spar,f.pos(u,h-.927,0),f.pos(u,h-.058,-1.138),.081,.089)
    b.box(tar,f,0,h,s*1.866,width+.288,.102,.122)
    b.box(tar,f,u,h+.172,0,.104,.457,.104)
    for(const n of sides)beam(b,spar,f.pos(u,h+.026,1.839*n),f.pos(u,h+.376,0),.086,.092)
  }
  b.box(spar,f,0,h+.387,0,width+.197,.11,.14)
  for(const s of sides)cloth.patch(24,7,width,{field:colour,trim:0x71412e,braid:1},(u,v)=>{
    const y=h+.458-.34*v-.14*Math.sin(Math.PI*v)+.029*Math.sin(74*u+2*v)
    return {p:f.pos(width*(u-.5),y,v*1.923*s),grain:[u*width,v*1.923],hem:(1-v)*1.923,slack:v*.439}
  })
}

// Copper pans being scoured outdoors at the foot of the boiler chimneys.
function pans(w:YardWork,f:Frame){
  const metal=w.trim.iron
  for(const [x,k]of [[-1.631,1.108],[0,.977],[1.392,.817]]){
    const c=x===0?0xc68249:0x9e633c
    turnings(metal,c,f,x,0,[[.031,0],[.043,.273],[.176,.482*k],[.423,.641*k],[.716,.691*k],
      [.744,.728*k],[.789,.725*k],[.788,.648*k],[.439,.601*k],[.194,.428*k],[.056,.252],[.056,0]],18)
    occupy(f,x,0,1.329*k,1.329*k)
    for(const s of sides)ring(metal,iron,f,x,.574,.71*s*k,.111,.038,.087,9)
  }
  const set=stand(f)
  set('pail',-1.411,1.407,.091)
  onDuty(f.point(.346,1.256),f.point(0,.204),3,'stoop')
}

function tackles(w:YardWork,f:Frame){
  const b=w.body.wood,m=w.trim.iron,p=f.pos
  const tip=p(0,6.773,-1.378)
  for(const s of sides){
    const u=1.347*s
    beam(b,spar,p(u,0,0),tip,.271,.292)
    b.box(tar,f,u,.255,0,.364,.536,.494)
    occupy(f,u,0,.431,.492)
    rod(w.trim.wood,rope,tip,p(u,.492,2.957),.041)
    b.box(tar,f,u,.379,2.957,.239,.869,.289)
    occupy(f,u,2.957,.259,.297)
    for(const y of [.423,.611])w.trim.iron.box(iron,f,u,y,2.957,.267,.089,.321)
    beam(b,tar,p(.167*s,6.399,-1.208),p(.167*s,6.917,-1.379),.095,.387)
    rod(b,rope,p(s*.11,6.673,-1.377),p(s*.11,2.679,-1.377),.037)
    b.box(spar,f,s*.108,2.555,-1.377,.094,.468,.334)
    const y=.867
    for(const x of sides)rod(b,rope,p(0,2.39,-1.377),p(s*.533,y,-1.377+x*.384),.032)
  }
  rod(b,tar,p(-1.16,.728,.024),p(1.177,.728,.024),.163,11)
  const drum=at(f,0,.024,Math.PI*.5)
  for(let i=-6;i<=6;i++)ring(b,rope,drum,0,.728,i*.061,.194,.035,0,10)
  rod(b,rope,p(.034,.785,-.128),tip,.035)
  rod(b,iron,p(-.167,6.772,-1.378),p(.167,6.772,-1.378),.179,13)
  rod(m,iron,p(-.116,2.624,-1.378),p(.116,2.624,-1.378),.118,12)
  b.box(spar,f,0,.844,-1.377,1.194,.077,.882)
  dress(f)('case',0,.889,-1.379,.013,1.219)
  dress(f)('case',0,1.316,-1.379,-.071,.912)
  occupy(f,0,-1.377,1.202,.901)
  occupy(f,0,0,2.247,.319)
  onDuty(f.point(-.274,.788),f.point(.03,.231),3,'tend')
  onDuty(f.point(1.926,-.499),f.point(.239,-1.364),13,'watch')
}

export function sugar(w:YardWork){
  const cloth=new MarketCloth()
  const wash=at(oven.f,4.81,1.464)
  pans(w,wash)
  const bench=stage(248.862,185.673,-.393)
  moulds(w,bench)
  shade(w,bench,cloth,5.768,0xcdb689)
  loaves(w,stage(239.571,178.077,.563))
  loads(stage(236.846,181.023,.986),'sacks',4)
  loads(stage(245.913,178.751,1.022),'wine',2)
  barrow(pt(259.844,191.327),angle(quay)+.897,'cargo')
  onDuty(pt(259.036,192.947),pt(259.889,192.04),3,'watch')
  loads(stage(265.811,199.996,-.508),'cases',4)
  loads(stage(267.218,190.817,.982),'wine',4)
  conversation(stage(265.173,192.053,-.721),5,2)
  conversation(stage(247.212,196.553,.341),3,13)
  loads(stage(235.612,194.997,.191),'cases',4)
  loads(stage(244.969,198.853,.291),'sacks',3)
  barrow(pt(222.952,197.942),angle(quay)-.171,'cargo')
  onDuty(pt(221.038,197.485),pt(223.377,197.469),3,'talk')
  // Beyond the works a narrow tail of land faces the anchorage.
  tackles(w,stage(281.083,224.491,-.027))
  loads(stage(268.347,219.143,-.488),'wine',3)
  loads(stage(289.103,219.521,-.438),'cases',3)
  loads(stage(293.734,207.177,.462),'sacks',4)
  onDuty(pt(297.615,214.473),pt(301.376,219.581),13,'watch')
  conversation(stage(286.276,201.909,1.33),2,3)
  errands(route([257.624,216.438],[260.629,218.975],[264.367,221.915],[270.286,221.184],
    [280.776,215.244],[282.773,214.674],[283.212,216.823],[277.114,219.416],[274.369,221.331],
    [266.219,222.891],[261.28,221.164],[256.687,217.875]),[2,3,13],1.084,[1])
  // Small boats use the blind Børsgrav. A line of stirred linen
  // marks the inhabited end of the lane behind the stores.
  loads(stage(255.766,163.159,.971),'sacks',4)
  onDuty(pt(254.657,163.012),pt(255.568,163.122),3,'stoop')
  marketCart(pt(248.81,142.876),angle(quay)-2.131,0,'tubs')
  conversation(stage(248.329,146.086,.946),7,3)
  onDuty(pt(253.071,149.827),pt(255.238,145.044),3,'watch')
  stand(quay)('tub',252.128,-148.31)
  dress(quay)('dipnet',252.214,.073,-148.569,.388)
  barrow(pt(233.051,126.649),angle(quay)+.973,'food')
  onDuty(pt(234.319,125.685),pt(233.134,127.336),7,'talk')
  onDuty(pt(234.911,126.817),pt(234.076,125.684),3,'watch')
  conversation(stage(214.864,90.881,.881),4,5)
  onDuty(pt(227.086,111.371),pt(234.257,109.553),13,'watch')
  const airing=stage(219.56,151.267,1.002)
  for(const x of [-4,4]){
    rod(w.body.wood,tar,airing.pos(x,0,0),airing.pos(x,3.559,0),.067)
    occupy(airing,x,0,.139,.139)
  }
  for(let i=0;i<19;i++){
    const p=(j:number)=>airing.pos((j/19-.5)*8,3.418-.324*Math.sin(Math.PI*j/19),0)
    rod(w.trim.wood,tar,p(i),p(i+1),.019)
  }
  for(let i=0;i<5;i++){
    const c=(i+.5)/5
    const length=i===3?1.64:1.291
    cloth.patch(13,9,1.341,{field:[0xf6e9d8,0xb3c3c4,0x83909c,0xefecdf,0xe3cdab][i],trim:0x706151,braid:i===1?2:0},
      (u,v)=>{
        const t=c+(u-.5)*.169
        return {p:airing.pos((t-.5)*8,3.418-.324*Math.sin(t*Math.PI)-length*v,v*.133+.034*Math.cos(u*11+v)),
          grain:[u*1.343,v*length],slack:.941*v,hem:length*(1-v)}
      })
  }
  stand(airing)('washTub',-.776,1.661)
  onDuty(airing.point(-1.473,1.676),airing.point(-.783,1.692),6,'stoop')
  onDuty(airing.point(.231,1.651),airing.point(.203,0),17,'watch')
  cloth.mesh(w.body.group)
}
