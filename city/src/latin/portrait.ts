import type {V} from '../geometry'
import {sides} from '../mason'
import {tau} from './site'
import {type Figure,type Node,cream,grey,shade,white} from './studio'

export interface Portrait {
  turn:number
  inclination:number
  beard:number
  hair:'curls'|'part'|'long'|'tonsure'
}

export function head(f:Figure,origin:V,{turn,inclination,beard,hair}:Portrait,scale=1){
  const co=Math.cos(turn),si=Math.sin(turn),cb=Math.cos(inclination),sb=Math.sin(inclination)
  function at(x:number,y:number,z:number):V{
    const d=z*cb+y*sb
    return [origin[0]+scale*(x*co+d*si),origin[1]+scale*(y*cb-z*sb),origin[2]+scale*(d*co-x*si)]
  }
  function line(c:number,a:Node[]){
    f.curve(c,a.map(([x,y,z,r])=>[...at(x,y,z),scale*r]),5)
  }
  function spot(c:number,x:number,y:number,z:number,w:number,h:number,d:number){
    f.oval(c,at(x,y,z),w*scale,h*scale,d*scale,7)
  }
  f.rings(white,[
    [0,-.116,.046,.006,.02],[0,-.11,.041,.039,.045],
    [0,-.084,.019,.058,.067],[0,-.043,.005,.076,.085],
    [0,-.012,.003,.085,.089],[0,.008,-.006,.082,.084],
    [0,.03,.002,.083,.086],[0,.061,.003,.081,.082],
    [0,.094,-.006,.073,.068],[0,.114,-.013,.051,.041],[0,.121,-.01,0,0],
  ],14,([x,y,z])=>at(x,y,z))

  // The shallow eyelids avoid the appearance of painted pupils.
  for(const s of sides){
    spot(cream,.081*s,-.014,-.006,.012,.024,.016)
    const x=s*.029
    spot(cream,x,.003,.076,.014,.006,.006)
    line(shade,[[x-.014,.002,.08,.001],[x,.008,.082,.003],[x+.014,.002,.078,.001]])
    line(white,[[.005*s,.015,.083,.006],[x,.019,.085,.008],[.054*s,.012,.068,.004]])
    line(white,[[.013*s,-.051,.081,.003],[.034*s,-.021,.083,.006],[.057*s,-.012,.066,.005]])
  }
  line(white,[[0,.023,.079,.011],[0,-.019,.098,.012],[0,-.028,.105,.011],[0,-.037,.091,.007]])
  for(const s of sides)spot(cream,.011*s,-.031,.095,.009,.006,.009)
  line(white,[[-.024,-.058,.083,.002],[0,-.054,.09,.005],[.025,-.058,.083,.002]])
  line(grey,[[-.023,-.059,.083,.001],[0,-.059,.091,.002],[.023,-.059,.083,.001]])
  line(cream,[[-.017,-.062,.085,.002],[0,-.064,.089,.005],[.017,-.062,.085,.002]])
  if(beard>0){
    for(const s of sides){
      line(cream,[[.002*s,-.042,.092,.008],[.022*s,-.048,.09,.011],[.032*s,-.062,.084,.013],[.048*s,-.084,.081,.006]])
    }
    const cut=beard*.084
    for(let i=-5;i<=5;i++){
      const a=i/5,v=Math.abs(a),h=.124+cut*(1-v*v)
      line(i%2?white:cream,[
        [.078*a,-.069+.059*v*v,.083-.059*v*v,.013],[.071*a,-.091+.029*v*v,.088-.061*v*v,.016],
        [.057*a+.004,-.047-.481*h,.089-.038*v*v,.019],[.049*a-.006,-h+.018,.081-.029*v*v,.017],
        [.039*a,-h-.008*Math.sin(i*2),.098-.031*v*v,.004],
      ])
    }
  }
  const long=hair==='long'||hair==='part',bald=hair==='tonsure'
  f.patch(cream,20,6,(u,v)=>{
    const a=u*tau
    const front=Math.max(0,Math.cos(a))
    const b=(1.87-.982*front-(bald?1.32*front:0))*v
    const dl=.005*Math.cos(a*11+v*1.216)
    return at((.099+dl)*Math.sin(b)*Math.sin(a),.128*Math.cos(b),-.011+(.114+dl)*Math.sin(b)*Math.cos(a))
  },true)
  for(const s of sides){
    if(long){
      for(let j=0;j<7;j++){
        const d=j/6
        const l=(hair==='long'?.223:.107)+.03*Math.sin(j*3.54)
        const z=.062-.14*d,hi=.072-.039*d
        const a=(.081+.012*Math.sin(d*3.5))*s
        line(j%3?cream:white,[
          [.007*s,.096+.021*d,z,.019],[.054*s,.079-.017*d,z+.008,.024],
          [a,hi-.019,z-.009,.021],[a+.006*s,.018,z+.004,.016],
          [a+.011*s,-.039,z-.004,.021],[a+.004*s,-.073,z+.003,.019],
          [a+.024*s,-.056-.461*l,z+.006,.021],[a+.044*s,-l,z-.003,.016],
          [a+.048*s,-l-.03,z+.021,.003],
        ])
      }
    }else{
      for(let j=bald?3:0;j<9;j++){
        const a=(j+.433)*Math.PI/9
        const x=s*.092*Math.sin(a),z=.096*Math.cos(a)-.009
        const h=.014+.052*Math.cos(a)
        line(j%2?white:cream,[
          [x*.8,h+.038,z*.844,.021],[x,h+.019,z,.022],
          [x+.008*s,h-.011,z+.002,.011],[x,h-.017,z-.008,.005],
        ])
      }
    }
  }
}
