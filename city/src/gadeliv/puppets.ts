import {Group,Vector3} from 'three'
import {frame,type V} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import {boardClacks} from './signals'
import {booth} from './plan'
import {applause,black,blue,bone,box,cream,gilt,green,oak,oval,piece,red,smooth,staging,
  tau,umber,type Stage} from './stage'

const {sin,cos,PI}=Math
const damask=0x8c2926,orange=0xc9712b,cold=0x599294,pink=0xe7a674
const sill=1.493

function theatre(stage:Stage){
  const {f,cloth,work:w,occupy}=stage
  const front=frame(booth.p,-f.dx,-f.dz)
  occupy(0,0,3.456,2.117)
  const back=w.wood
  const paint=w.get('chips')
  // A miniature painted harbour, behind a shelf deep enough to conceal
  // both wrists. Keep the skyline below the faces on the audience side.
  back.box(blue,f,0,.732,0,3.29,1.428,2.019)
  back.box(0x688c95,f,0,2.104,.817,3.112,1.317,.123)
  for(const s of sides){
    const x=s*1.537
    back.box(blue,f,x,2.048,-.034,.112,1.426,1.9)
    for(const n of [-1.051,1.051]){
      const u=s*1.664
      back.post(blue,f.point(u,n),.01,2.939,.087,.067,10)
      for(const y of [.23,1.468,2.671])back.post(gilt,f.point(u,n),y,y+.061,.105,.106)
      sphere(w.iron,gilt,f,u,3.037,n,.111,10)
    }
    beam(back,blue,f.pos(x,2.861,-.97),f.pos(0,3.69,-.97),.211,.219)
    const high=2.866,rise=.854
    for(let i=0;i<7;i++){
      const c=i%2?damask:bone
      cloth.patch(6,7,.331,{field:c,trim:gilt,braid:2},(u,v)=>({
        p:f.pos(1.817*s*v,high+rise*(1-v)+.027*sin(PI*u),-1.228+(i+u)*.351),
        grain:[u*.351,v*1.989],slack:.073*sin(PI*v),hem:1.817*v
      }))
      cloth.patch(5,5,.31,{field:c,trim:cream,braid:1},(u,v)=>({
        p:f.pos(s*(1.71+.017*sin(PI*u)),2.829-2.727*v,-1.082+(i+u)*.309),
        grain:[u*.309,2.73*v],slack:.114*v,hem:2.728*(1-v)
      }))
    }
    for(let i=0;i<11;i++){
      const c=i%2?cold:blue
      cloth.patch(5,7,.306,{field:c,trim:cream,braid:1},(u,v)=>({
        p:f.pos((i+u)*.303-1.666,1.467-1.369*v,s*(1.049+.035*sin(PI*u))),
        grain:[u*.303,1.371*v],slack:.103*v,hem:1.371*(1-v)
      }))
    }
    const edge=(u:number,v:number)=>{
      const draw=.518*(1-v)**3+.122+.135*smooth(v,.561,1)
      const n=-1.047-.073*sin(u*24.71)-.027*sin(u*15.54+v)
      return f.pos((1.517-draw*u)*s,2.786-1.263*v,n)
    }
    cloth.patch(29,13,.547,{field:damask,trim:gilt,braid:3},(u,v)=>({
      p:edge(u,v),grain:[u*.713,v*1.304],slack:.061+v*.061,hem:u*.669
    }))
    for(let i=0;i<18;i++)rod(w.wood,gilt,edge(1,i/18),edge(1,(i+1)/18),.021,5)
    sphere(w.wood,gilt,f,s*1.321,1.907,-1.101,.043,8,.117)
    back.box(blue,f,s*1.589,2.021,-1.122,.141,1.778,.144)
  }
  for(const s of sides){
    const end=s*1.859
    back.tri(blue,f.pos(0,3.738,s*1.158),f.pos(end,2.827,s*1.158),f.pos(-end,2.827,s*1.158))
    beam(back,gilt,f.pos(0,3.771,-1.199),f.pos(end,2.832,-1.199),.069,.074)
  }
  for(let j=0;j<10;j++){
    const a=j*PI/10
    const p=(a:number,r:number)=>front.pos(r*cos(a),3.327+r*sin(a),1.187)
    paint.tri(gilt,p(a,.13),p(a+.116,.246),p(a+.204,.133))
  }
  sphere(back,gilt,front,0,3.327,1.199,.129)
  for(const [c,h,y,d] of [[blue,2.869,.344,.186],[gilt,2.711,.039,.209],[gilt,3.04,.061,.213],
    [blue,1.431,.14,.657],[gilt,1.471,.053,.693]])back.box(c,f,0,h,-.997,3.627,y,d)
  back.box(blue,front,0,2.899,1.202,3.456,.254,.169)
  for(const y of [2.77,3.021])back.box(gilt,front,0,y,1.265,3.509,.032,.093)
  lettering(w.iron,cream,front,0,2.819,1.312,'GAASEN OG MATROSEN',.152,2.945)
  // Blunt-cut scenery in the manner of paper wings.
  for(let i=0;i<12;i++){
    const u=i*.241-1.332,h=1.639+.047*sin(i*10.83)
    paint.box(i%2?0x937763:0xd9a962,f,u,h-.114,.728,.242,.278,.043)
    paint.tri(damask,f.pos(u-.126,h,.692),f.pos(u,h+.154,.692),f.pos(u+.126,h,.692))
    for(const s of sides)paint.box(blue,f,u+s*.054,h-.027,.701,.039,.064,.023)
  }
  for(const x of [-1.021,.312,1.079]){
    const h=x<0?2.19:1.971
    paint.box(0xdac99d,f,x,1.699,.648,.117,.354,.047)
    paint.tri(green,f.pos(x-.088,1.841,.614),f.pos(x,h,.614),f.pos(x+.088,1.841,.614))
  }
}

function figures(stage:Stage){
  const sailor=piece(stage.root,b=>{
    for(const s of sides){
      oval(b,pink,.119*s,.471,.011,.034,.049)
      oval(b,black,.052*s,.502,.109,.016,.018,8)
      oval(b,bone,.048*s,.508,.121,.005,.006,5)
      oval(b,red,.062*s,.444,.096,.027,.014)
    }
    b.post(blue,[0,0],-.37,.314,.161,.107,13)
    for(let i=0;i<3;i++)b.post(bone,[0,0],.137+i*.057,.164+i*.057,.128-.006*i,.124-.006*i,14)
    b.post(cream,[0,0],.308,.415,.056,.052)
    oval(b,pink,0,.482,0,.131,.146,16)
    oval(b,umber,0,.546,-.023,.133,.105,14)
    oval(b,orange,0,.47,.128,.03,.021)
    for(const s of sides)rod(b,umber,[0,.412,.12],[s*.038,.419,.107],.006)
    oval(b,red,0,.31,.101,.039,.038,9)
    rod(b,red,[-.011,.293,.128],[.041,.182,.161],.021)
  })
  const sleeves=sides.map(s=>{
    const arm=piece(sailor,b=>{
      rod(b,blue,[0,0,0],[s*.17,-.017,.043],.046,9)
      rod(b,bone,[s*.157,-.011,.041],[s*.182,-.023,.049],.049,9)
      oval(b,pink,s*.207,-.019,.063,.043,.045,10)
    })
    arm.position.set(s*.088,.259,.023)
    return arm
  })
  const cap=piece(stage.root,b=>{
    b.post(red,[0,0],-.016,.077,.154,.122,16)
    b.post(blue,[0,0],-.033,.014,.151,.152,16)
    oval(b,red,0,.065,0,.138,.049)
    oval(b,gilt,0,.123,0,.041)
    box(b,black,0,-.024,.134,.198,.016,.152)
  })
  const bird=piece(stage.root,b=>{
    b.post(bone,[0,0],-.359,.235,.13,.082,12)
    oval(b,bone,.016,.174,0,.154,.173,14)
    rod(b,bone,[.049,.239,0],[.069,.464,0],.058,9)
    oval(b,bone,.087,.491,0,.099,.098)
    for(const s of sides){
      oval(b,black,.114,.524,s*.077,.021,.021,8)
      oval(b,cream,.122,.53,s*.093,.006,.007,6)
    }
    rod(b,orange,[.164,.476,0],[.299,.461,0],.036,9)
    oval(b,orange,.298,.459,0,.035,.021)
    oval(b,black,.206,.502,.021,.009)
  })
  const wing=piece(bird,b=>{
    oval(b,cream,-.072,-.017,0,.108,.073)
    for(let i=0;i<3;i++)oval(b,bone,-.126-.012*i,.015-.031*i,.021,.088,.027,9)
  })
  wing.position.set(.03,.199,.114)
  const bill=piece(bird,b=>rod(b,orange,[0,0,0],[.138,-.008,0],.021))
  bill.position.set(.163,.431,0)
  const top=new Vector3(),tip=new Vector3()
  stage.cue(time=>{
    const t=time%12
    const lunge=smooth(t,5.63,6.392)*(1-smooth(t,6.521,7.24))
    const jump=smooth(t,6.466,6.791)*(1-smooth(t,6.791,7.181))
    const bob=sin(5.71*t)*.034+.016*sin(11.36*t)
    const dive=boardClacks.reduce((d,u)=>u===6.45?d:Math.max(d,1-smooth(Math.abs(u-t),.009,.187)),0)
    const lift=smooth(t,9.361,9.787)*(1-smooth(t,9.828,10.36))
    const bow=smooth(t,10.851,11.44)*(1-smooth(t,11.44,11.952))
    const air=smooth(t,6.741,8.274)*(1-smooth(t,8.274,9.474))
    sailor.position.set(.503-.133*lunge+.296*jump,sill+.105+bob+.186*jump-.179*bow,.461)
    sailor.rotation.set(.611*bow,-.676+.283*sin(tau*t*.5),.14*sin(3.14*t)+.221*lunge-.294*jump)
    for(const [j,arm] of sleeves.entries()){
      const s=sides[j]
      arm.rotation.z=s*(-.325+.726*sin(6.283*t+j)+1.104*jump+.977*air)
      arm.rotation.y=-s*.494
    }
    bird.position.set(-.564+.455*lunge-.092*jump,sill+.056+.234*lunge+.093*lift-.063*bow+
      .039*sin(tau*t)-.201*dive,.551)
    bird.rotation.set(.365*bow,-.313,-.736*dive+.172*sin(2*PI*t)+.228*air+.16*lift)
    wing.rotation.z=.137+.363*air+.673*air*sin(20.37*t)-.613*dive
    bill.rotation.z=-.194-.164*sin(24.47*t)-.293*dive
    // Interpolate in the booth's space. Between release and return the
    // cap sails on a short arc, spinning clear of the two puppet heads.
    top.set(0,.614,0).applyQuaternion(sailor.quaternion).add(sailor.position)
    tip.set(.296,.474,0).applyQuaternion(bird.quaternion).add(bird.position)
    const toss=smooth(t,9.742,10.416)
    const held=smooth(t,6.347,6.493)*(1-toss)
    cap.position.lerpVectors(top,tip,held)
    cap.position.y+=1.17*toss*(1-toss)
    cap.rotation.set(.114*held+.614*bow,-.541+.977*held,sailor.rotation.z*(1-held)+
      (bird.rotation.z+.322)*held+tau*toss)
  })
}

export function puppetShow(parent:Group){
  const stage=staging(parent,booth,'Gaasen og Matrosen')
  theatre(stage)
  figures(stage)
  stage.set('chest',2.181,.371,.19)
  stage.set('basket',.369,-1.679)
  stage.set('case',-2.061,-.537)
  stage.crowd([2.864,.835,4],[-1.733,3.948,11],[-2.331,4.259,3],[-1.761,2.613,19],
    [-2.661,2.09,9],[-.773,2.981,19],[2.718,3.348,10],[3.343,2.616,1],[3.135,4.616,7])
  applause(stage,1.493,2.73,19,12,[6.91,7.123,7.419,10.63,10.916,11.182],true)
  applause(stage,2.156,3.72,17,12,[7.06,7.31,10.731,10.936,11.16])
  return stage.finish()
}
