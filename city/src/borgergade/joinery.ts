import {occupy} from '../backyards/domesticPlants'
import {trade} from '../backyards/trades'
import {barrow} from '../carts'
import {errands} from '../errands'
import type {Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {stand} from '../placement'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {path,pt,spot} from './site'
import {angle,axis,chat,garden,iron,leaf,oak,pine,plank,put,seat,set,tea} from './yard'

const {PI,cos,sin}=Math

function oakPew(w:YardWork,f:Frame){
  const b=w.trim.wood,sun=0x9d6c3e
  const p=f.pos
  b.box(oak,f,0,.723,-.293,2.656,.826,.072)
  b.box(sun,f,0,.466,.017,2.655,.083,.614)
  b.box(oak,f,0,.231,-.158,2.66,.443,.07)
  b.box(sun,f,0,1.128,-.284,2.669,.074,.134)
  b.box(oak,f,0,.753,-.413,2.591,.032,.222)
  for(const s of sides){
    const u=s*1.271
    b.box(oak,f,u,.567,0,.116,1.123,.677)
    raised(b,sun,f,u,.486,.369,.166,.842,.052,.016)
    b.box(sun,f,u,1.112,0,.201,.068,.756)
    for(const n of [-.282,.291])sphere(b,oak,f,u,1.179,n,.084,7)
    for(const v of [-1,1])rod(b,sun,p(u+.061*s,.126,v*.21),p(u+.061*s,.982,v*.21),.029,6)
    raised(b,pine,f,s*.571,.773,-.268,1.055,.514,.034,.014)
  }
  occupy(f,0,-.013,2.674,.876)
}

function pipes(w:YardWork,f:Frame,rows:number){
  const b=w.trim.wood,p=f.pos,length=5.728
  for(const s of sides){
    b.box(oak,f,s*1.973,.087,0,.167,.174,1.306)
    for(const d of sides)b.box(leaf,f,s*1.973,.579,d*.587,.102,1.163,.09)
  }
  for(let i=0;i<rows;i++)for(let j=0;j<3-i;j++){
    const n=(j-1+i*.5)*.352,y=.348+i*.304
    rod(b,(i+j)%2?0x745131:0x684828,p(-2.836,y,n),p(2.84,y,n),.176,11)
    for(const s of sides){
      const cut=(v:number,r:number)=>p(length*.5*s,y+r*cos(v*PI*2/11),n+r*sin(v*PI*2/11))
      for(let k=0;k<11;k++){
        b.quad(0xb3824b,cut(k,.176),cut(k+1,.176),cut(k+1,.058),cut(k,.058))
        b.tri(0x302318,cut(k,.058),cut(k+1,.058),p(2.844*s,y,n))
      }
      rod(w.trim.iron,iron,p(2.685*s,y,n),p(2.747*s,y,n),.183,11)
    }
  }
  occupy(f,0,0,length,1.227)
}

export function joinery(w:YardWork){
  const {bed,bloom,home,herb,finish}=garden(w,773)
  // Under the long eaves oak panels and benches wait to go out, while
  // the turning shop makes the spindles and smaller pieces.
  for(let i=0;i<3;i++)oakPew(w,spot(143.282+i*1.447,51.631,PI/2))
  oakPew(w,spot(149.942,52.393,-.144))
  set('sack',146.263,-46.719,.577)
  set('sack',146.007,-47.48,1.22)
  set('ladder',142.863,-46.111,PI/2)
  set('deals',144.332,-46.686,PI/2)
  trade(w.trim,spot(147.389,39.492,PI/2),1,445)
  set('chest',146.343,-38.68,.127)
  stand(spot(145.099,36.73,PI/2))('roundwood',0,0)
  onDuty(pt(146.631,49.294),pt(147.203,50.644),3,'stoop')
  onDuty(pt(149.882,51.22),pt(149.114,52.489),5,'watch')
  set('lumber',151.486,-35.077,.026)
  pipes(w,spot(162.581,35.019),3)
  pipes(w,spot(162.624,36.85),2)
  set('pump',163.115,-43.154,1.149)
  set('pump',164.007,-43.187,1.223)
  set('cask',162.174,-42.616,.707)
  set('waterPail',162.421,-43.663)
  set('cask',163.971,-41.772,.123)
  tally(spot(161.37,39.832,-1.936))
  plank(w,166.763,33.653,166.753,45.839)
  onDuty(pt(154.656,35.227),pt(154.672,36.621),1,'talk')
  onDuty(pt(154.531,36.453),pt(154.664,35.16),2,'watch')
  barrow(pt(161.774,46.224),angle(-.337),'cargo')
  set('broom',154.573,-56.625)
  set('sack',153.391,-56.221,.216)
  seat(w,158.914,58.951,-PI/2,2.103)
  errands(path([147.897,37.76],[150.201,37.432],[154.816,38.304],[156.536,41.914],
    [158.577,48.226],[156.68,54.883],[153.773,51.086],[148.682,49.382],[148.027,46.627],
    [149.108,42.736],[149.051,39.789]),[1,3,5],1.085,[0])

  // The formal side of the house opens onto an inhabited narrow yard.
  for(const v of [68.841,71.024,78.813,80.976]){
    put('plantpot',147.127,0,-v,.247*v,2.141)
    put(v<76?'daisies':'roseTray',147.127,.441,-v,.141*v,.821)
    occupy(axis,147.127,-v,.481,.481)
  }
  seat(w,147.024,74.922,PI/2,2.832)
  set('basket',148.324,-75.852)
  chat(148.322,74.49,8,7,1.484)
  set('cask',152.661,-73.367,.451)
  set('cask',152.714,-72.497,.874)
  set('waterPail',152.797,-74.256)
  set('pump',153.177,-75.627,-1.741)
  onDuty(pt(152.238,75.284),pt(153.242,75.974),19,'watch')
  set('stand',152.89,-65.964)
  set('case',152.983,-67.273,.447)
  put('bowl',152.934,.357,-67.23,-.511)
  set('deals',152.819,-81.056,PI/2,.828)
  home(169.72,67.561,3,PI/2)
  home(169.137,74.419,0,PI/2)
  bed(159.937,63.207,164.31,66.883)
  bloom(160.445,63.812,163.956,63.669,.774)
  set('nested',165.729,-80.867,.541)
  set('chest',165.973,-82.747,.409)
  seat(w,166.121,84.571)
  errands(path([148.853,83.701],[149.271,76.244],[149.054,69.433],[149.066,65.319],
    [150.57,65.544],[151.297,71.561],[150.877,80.135],[150.594,84.073]),[6,5],.971)

  // A pair of finishers work on the older Borgergade side.
  home(153.659,17.886,3,-PI/2)
  set('cask',154.625,-11.239,.524)
  set('cask',155.496,-11.127)
  set('waterPail',155.085,-12.216)
  airingRack()
  home(144.021,19.694,0)
  bed(162.143,11.631,164.963,24.614)
  bloom(163.971,12.068,163.937,23.772,.827)
  herb(161.799,19.017,164.773,23.206,1)
  seat(w,160.714,23.792,-PI/2)
  chat(156.053,21.615,5,14,.693)
  plank(w,166.013,13.691,166.167,26.578)
  tea(143.211,24.806,.773)
  finish()
}

function airingRack(){
  const f=spot(147.277,23.781)
  const set=stand(f),put=dress(f)
  for(let i=-1;i<=1;i++){
    const x=i*.964
    set('case',x,0,.021*i)
    put('plantpot',x,.357,0,.474,1.491)
    put('posy',x,.667,0,.184*i,.781)
  }
}
