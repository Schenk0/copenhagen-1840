import {frame, type P} from './geometry'
import {dress} from './models'
import {groundContact} from './traffic'
import {prop} from './world'

export function barrow(p:P,a:number,cargo:'cloth'|'food'|'cargo'|'empty'){
  const f=frame(p,Math.cos(a),Math.sin(a))
  const put=dress(f)
  put('barrow',0,.002,0,0,1,0,0,cargo==='food'?0xe9ded2:0xfffdfa)
  prop([f.point(-1.12,-.91),f.point(1.1,-.91),f.point(3.15,-.54),f.point(3.15,.54),f.point(1.1,.91),f.point(-1.12,.91)])
  groundContact(p,a,2.1,1.56,.69)
  for(const s of [-1,1]){
    groundContact(f.point(0,.775*s),a,.31,.16)
    groundContact(f.point(.811,.506*s),a,.093,.092)
  }
  if(cargo==='empty')return
  const y=.717
  if(cargo==='food'){
    put('case',-.511,y,.259,.022)
    put('case',-.511,y,-.217,.04)
    put('sack',.713,y,.238,.32)
    put('sack',.177,y,.216,-1.13)
    put('bundle',.671,y,-.284,1.21,.962)
    put('bundle',.126,y,-.259,1.4)
    for(const n of [-1,1]){
      put('roots',-.572,y+.334,.246*n,n*.11,.916)
      put('cabbage',-.221,y+.341,.226*n,-n)
    }
  }else if(cargo==='cloth'){
    put('chest',-.249,y,-.194,-Math.PI*.49)
    put('case',-.499,y,.323,-.006,.913)
    put('rugs',-.24,y+.454,-.21,.034)
    put('rugs',-.227,y+.591,-.194,-.127,.915,0,0,0xd5eeda)
    put('rugs',-.668,y+.323,.324,.084,.886,0,0,0xeddfc9)
    put('bundle',.713,y,-.231,2.141)
    put('bundle',.658,y,.256,-.843,1.127)
    put('bundle',.432,y+.257,.024,-.827,1.146,.312,.625)
  }else{
    put('cask',.554,y,.12,-.37,.94)
    put('case',-.496,y,.232)
    put('case',-.483,y,-.216,-.028)
    put('case',-.483,y+.352,-.039,.22)
    put('bundle',.163,y,-.292,.47,.763)
  }
}

export function mailCoach(p:P,a:number){
  const f=frame(p,Math.cos(a),Math.sin(a))
  dress(f)('kuglepost',0,.003,0)
  for(const [x,w] of [[-1.11,1.43],[1.054,.94]]){
    for(const s of [-1,1])groundContact(f.point(x,.794*s),a,w*.29,.16)
  }
  prop([f.point(-1.786,-.869),f.point(1.583,-.869),f.point(1.583,.869),f.point(-1.786,.869)])
}
