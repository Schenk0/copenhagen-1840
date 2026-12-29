import * as T from 'three'
import {along,Batch,type Frame,type V} from '../geometry'
import {arch,archFace,bead,sides,type Work,wall} from '../mason'
import {paint} from '../materials'
import {raised,rod} from '../moulding'
import {gold,granite,gunmetal,ledge,lightStone,sandstone,sphere} from './carving'
import {drum,gateHigh,gateWidth,inside,point,tangent,threshold} from './site'

import {sculpture} from './relief'

const skew=along(point(-7.679,-1),point(-7.895,1))
const outside=tangent(0,0)
const rx=gateWidth*.5

function passage(main:Work,middle:Work,fine:Work,indoors:Work){
  const front=archFace(skew,0,gateHigh,rx,rx)
  const inner=Math.sqrt(inside*inside-rx*rx)
  const rear=archFace(outside,0,2.184,rx,.675)
  const barrel=indoors.get('whitewash')
  for(let i=0;i<24;i++){
    const a=i*Math.PI/24,d=(i+1)*Math.PI/24
    barrel.quad(0xe4d4bc,front(a,0,.03),front(d,0,.03),rear(d,0,inner),rear(a,0,inner))
    const at=(p:V,y:number):V=>[p[0],y,p[2]]
    barrel.quad(0xe2d6c1,rear(a,0,inner),at(rear(a,0,inner),2.88),at(rear(d,0,inner),2.88),rear(d,0,inner))
  }
  main.stone.quad(0xac9f87,skew.pos(-rx,threshold,.36),outside.pos(-rx,threshold,inner-.32),outside.pos(rx,threshold,inner-.32),skew.pos(rx,threshold,.36))
  for(const s of sides){
    const u=s*rx
    barrel.quad(0xccbda4,skew.pos(u,0,.042),skew.pos(u,gateHigh,.042),outside.pos(u,2.184,inner),outside.pos(u,0,inner))
    const a=outside.point(u,inner+.149),b=skew.point(u,.006)
    const door=along(s<0?b:a,s<0?a:b)
    const left=s<0?.171:.006
    middle.wood.box(0x443425,door,left+.651,1.303,.098,1.286,2.472,.134)
    for(let i=0;i<10;i++){
      const x=left+(i+.5)*.13
      fine.wood.box(0x634936,door,x,1.278,.16,.126,2.319,.043)
    }
    for(const y of [.394,1.104,2.189]){
      fine.wood.box(0x583f2b,door,left+.634,y,.201,1.23,.132,.065)
      fine.iron.box(gunmetal,door,left+.633,y,.242,1.039,.044,.032)
      for(let j=0;j<4;j++)rod(fine.iron,0x443b31,door.pos(left+.171+j*.299,y,.24),door.pos(left+.171+j*.299,y,.272),.014)
    }
  }
}

export function diamond(b:Work,f:Frame,x:number,h:number,n:number,w:number,size:number){
  raised(b.stone,0xc0ad8e,f,x,h,n,w,size,.198,.037)
  const at=(u:number,y:number)=>f.pos(x+w*.377*u,h+size*.37*y,n+.198)
  const apex=f.pos(x,h,n+.296)
  for(const s of sides){
    b.stone.tri(sandstone,at(s,-1),apex,at(s,1))
    b.stone.tri(lightStone,at(-1,s),apex,at(1,s))
  }
}

function masonry(main:Work,middle:Work,fine:Work){
  const f=skew
  const p=archFace(f,0,gateHigh,rx,rx)
  const width=2.442
  const left=2.146
  const shoulder=4.526
  const plaster=main.get('whitewash')
  const colour=0xcabda6
  const head=(u:number)=>{
    const t=Math.abs(u)/width
    return shoulder+1.819-1.947*Math.sqrt(t)+.331*Math.sin(t*Math.PI)+.128*t
  }
  for(const s of sides){
    const edge=s*width
    wall(plaster,colour,f,Math.min(edge,s*rx),Math.max(edge,s*rx),-.08,shoulder,.022)
    plaster.quad(colour,f.pos(edge,-.08,.022),f.pos(edge,shoulder,.022),f.pos(edge,shoulder,-1.23),f.pos(edge,-.08,-1.23))
    main.stone.box(granite,f,edge,.158,-.494,.136,.339,1.182)
    main.stone.box(granite,f,s*(width+rx)*.5,.161,.025,width-rx+.014,.333,.154)
    const outer=rx+.275
    main.stone.box(sandstone,f,outer*s,1.278,.084,.631,2.512,.289)
    main.stone.box(ledge,f,outer*s,.21,.203,.741,.432,.551)
    middle.stone.box(sandstone,f,outer*s,2.184,.259,.817,.239,.651)
    middle.stone.box(lightStone,f,outer*s,2.294,.317,.896,.087,.689)
    middle.stone.box(ledge,f,outer*s,.481,.212,.708,.125,.579)
    for(let i=0;i<5;i++)diamond(fine,f,outer*s,.731+i*.288,.224,.563,.276)
    for(const n of [.082,.183])middle.stone.box(ledge,f,s*1.686,1.322,n,.069,1.747,.278)
    for(const k of [.652,2.019]){
      middle.stone.box(sandstone,f,s*1.671,k,.181,.235,.096,.441)
      raised(fine.stone,ledge,f,s*1.721,k,.318,.156,.163,.119,.043)
    }
  }
  for(let i=0;i<30;i++){
    const a=i*Math.PI/30,d=(i+1)*Math.PI/30
    const above=(a:number,h:number)=>f.pos(Math.cos(a)*rx,h,.022)
    plaster.quad(colour,p(a,0,.022),above(a,shoulder),above(d,shoulder),p(d,0,.022))
    const plane=Math.sqrt(drum*drum-rx*rx)
    const inArch=archFace(outside,0,gateHigh,rx,rx)
    const u=inArch(a,0,plane-.02),v=inArch(d,0,plane-.02)
    plaster.quad(0xd2c3ad,u,[u[0],3.474,u[2]],[v[0],3.474,v[2]],v)
  }
  arch(main.stone,0xcbb693,p,0,.422,.023,.276,13)
  bead(middle.stone,lightStone,p,.052,.281,.073)
  bead(middle.stone,ledge,p,.41,.256,.077)
  bead(middle.stone,lightStone,p,.48,.191,.063)
  for(let i=0;i<13;i++){
    const a=(i+.5)*Math.PI/13,r=Math.PI/31
    const top=p(a,.237,.436)
    const q=[p(a-r,.108,.299),p(a-r,.386,.299),p(a+r,.386,.299),p(a+r,.108,.299)]
    q.forEach((v,j)=>fine.stone.tri(0xc8b28e,v,q[(j+1)%4],top))
  }
  for(let i=0;i<32;i++){
    const u=(i/16-1)*width,v=((i+1)/16-1)*width
    const a=head(u),d=head(v)
    plaster.quad(colour,f.pos(u,shoulder,.022),f.pos(u,a,.022),f.pos(v,d,.022),f.pos(v,shoulder,.022))
    main.stone.quad(ledge,f.pos(u,a,-.944),f.pos(u,a,.136),f.pos(v,d,.136),f.pos(v,d,-.944))
    main.stone.quad(lightStone,f.pos(u,a,.169),f.pos(u,a+.088,.169),f.pos(v,d+.088,.169),f.pos(v,d,.169))
    rod(middle.stone,sandstone,f.pos(u,a-.044,.132),f.pos(v,d-.044,.132),.073,6)
    if(i===0||i===31){
      const x=i===0?u:v
      main.stone.box(ledge,f,x,shoulder-.051,-.367,.157,.147,1.293)
    }
  }
  for(const u of [-left,0,left]){
    const y=head(u)
    const h=u===0?.883:.724
    const x=u===0?.173:.123
    main.stone.box(ledge,f,u,y+.111,.013,x+.124,.236,x+.124)
    middle.stone.box(lightStone,f,u,y+.244,.013,x+.179,.086,x+.179)
    main.stone.post(sandstone,f.point(u,.013),y+.287,y+h,x,.016,4)
    sphere(middle.iron,gold,f,u,y+h,.013,.067)
    if(u!==0){
      const q=middle.stone
      sphere(q,lightStone,f,u,y+.421,.199,.092)
      for(const s of sides)q.tri(lightStone,f.pos(u,y+.451,.213),f.pos(u+s*.192,y+.552,.197),f.pos(u+s*.14,y+.453,.237))
    }
  }
}

const tablets=[
  ['SOLI TRIVNI DEO S.','QVAM SPECTAS HOSPES','ÆDEM SACRAM','AVGVSTAM MVSARVM SEDEM','MATHEMATICAM SPECVLAM','FVNDATORIS MVNIFICENTIA','INVENTORVM ET ARTIFICVM','INGENIO OMNIQVE CVLTV','CVM VETERVM MAGNIFICENTIA','CERTANTEM','TERRIS NOSTRIS OLIM AVG.','CAPVT DATVM NVNC VERO','CŒLESTE DEPOSITVM','REX DAN. ET NORRIG.','GLORIOSÆ MEMORIÆ','CHRISTIANVS QVARTVS','FVNDAVIT ET DEI TER OPT.','MAX. GLORIÆ CONSECRAVIT','STATVENS SVA MANV PRIMVM','REGALIS HVIVS STRVCTVRÆ','LAPIDEM ANNO J. CHR.','MDCXXXVII VII IVLII'],
  ['QVOD PIA CVRA REGIS','IN CÆLIS GLORIOSISSIMI','DOMINI','CHRISTIANI QVARTI','FVNDATVM EST','TERGEMINVM DANIÆ','MAJESTATIS MONVMENTVM','SACROSANCTÆ TRINITATIS','TEMPLVM','LIBRARIVM PALATIVM','ET ADMIRANDI OPERIS','STELLÆBVRGVM','AVG. DAN. ET NORV. REX','FRIDERICVS TERTIVS','PERFECIT ET QVOD GLORIOSVM','FELIX FAVSTVMQVE SIT','PIETATI ET PVBLICÆ','STVDIORVM VTILITATI','DICAVIT ANNO J. CHR. MDCLVI'],
]

function inscriptions(b:Work){
  const map=paint(1536,768,g=>{
    g.fillStyle='#484136'
    g.fillRect(0,0,1536,768)
    g.lineWidth=5
    g.fillStyle=g.strokeStyle='#e7c282'
    g.textBaseline='middle'
    g.textAlign='center'
    tablets.forEach((lines,j)=>{
      g.strokeRect(j*512+10,9,492,750)
      g.strokeRect(j*512+23,21,466,724)
      g.font='bold 29px Georgia, serif'
      lines.forEach((s,i)=>g.fillText(s,j*512+256,47+668*i/(lines.length-1),444))
    })
    g.font='bold 47px Georgia, serif'
    g.fillText('SOLI TRIVNI DEO S.',1280,162,502)
  },17)
  const f=skew
  const surface=new Batch()
  const label=(x:number,y:number,n:number,w:number,h:number,index:number,z0=0,z1=768)=>{
    const x0=(index+.008)/3,x1=(index+.992)/3
    const a=f.pos(x+w*.5,y-h*.5,n),d=f.pos(x+w*.5,y+h*.5,n),e=f.pos(x-w*.5,y+h*.5,n),p=f.pos(x-w*.5,y-h*.5,n)
    surface.tri(0xffffff,a,d,e,[x0,1-z1/768],[x0,1-z0/768],[x1,1-z0/768])
    surface.tri(0xffffff,a,e,p,[x0,1-z1/768],[x1,1-z0/768],[x1,1-z1/768])
  }
  for(const s of sides){
    const x=s*1.996
    raised(b.stone,ledge,f,x,3.937,.061,.902,1.167,.223,.061)
    raised(b.stone,lightStone,f,x,3.937,.269,.832,1.071,.051,.021)
    label(x,3.937,.322,.744,.994,s>0?1:0)
    for(const d of sides){
      b.stone.box(sandstone,f,x,3.937+d*.588,.204,.968,.069,.334)
      b.stone.box(ledge,f,x,3.937+d*.651,.162,1.063,.073,.427)
    }
  }
  // Banner undulates above the cartouche and meets both side wreaths.
  const wave=(u:number)=>5.413+.247*Math.cos(u*2.495)
  const at=(u:number,h:number,n:number)=>f.pos(.842*u,wave(u)+h,n)
  for(let i=0;i<24;i++){
    const u=i/12-1,v=(i+1)/12-1
    const l=1-(i+1)/24,r=1-i/24
    const a=at(v,-.071,.153),d=at(v,.068,.153),e=at(u,.068,.153),p=at(u,-.071,.153)
    const s=(u:number)=>(2.01+.98*u)/3
    surface.tri(0xe4cc9f,a,d,e,[s(l),.762],[s(l),.82],[s(r),.82])
    surface.tri(0xe4cc9f,a,e,p,[s(l),.762],[s(r),.82],[s(r),.762])
    for(const z of [-.079,.077]){
      b.stone.quad(ledge,at(u,z,.019),at(u,z,.148),at(v,z,.148),at(v,z,.019))
      rod(b.stone,lightStone,at(u,z,.153),at(v,z,.153),.016)
    }
  }
  surface.mesh(b.group,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.674}),false)
  sculpture(b,f)
}

export function portal(main:Work,middle:Work,fine:Work,indoors:Work){
  passage(main,middle,fine,indoors)
  masonry(main,middle,fine)
  inscriptions(fine)
}
