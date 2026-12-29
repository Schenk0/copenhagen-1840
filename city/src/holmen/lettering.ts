import * as T from 'three'
import {Batch, frame} from '../geometry'
import {paint} from '../materials'
import {crossing, north, point} from './plan'

export function inscription(parent:T.Group){
  const f=frame(point(north,0),crossing.dz,-crossing.dx)
  const map=paint(1024,1024,g=>{
    g.fillStyle='#ffdea2'
    g.textBaseline='middle'
    g.textAlign='center'
    g.font='68px Georgia, serif'
    g.fillText('GAAR IND AD HERRENS PORTE MED TAKSIGELSE',512,47,992)
    g.fillText('AD HANS FORGAARDE MED LOV. PS. 100. V. 4',512,121,992)
    g.font='bold 190px Georgia, serif'
    g.fillText('יהוה',512,304,644)
    g.font='bold 157px Georgia, serif'
    g.fillText('R   F   P',512,517,739)
    for(const [x,year] of [[256,'16'],[768,'41']] as const)g.fillText(year,x,708)
    g.font='bold 232px Georgia, serif'
    g.fillText('C',512,913)
    g.font='bold 111px Georgia, serif'
    g.fillText('4',536,912)
  })
  const b=new Batch()
  function gild(x:number,h:number,n:number,w:number,y:number,l:number,t:number,r:number,d:number){
    const a=f.pos(x+w/2,h-y/2,n),q=f.pos(x+w/2,h+y/2,n),c=f.pos(x-w/2,h+y/2,n),v=f.pos(x-w/2,h-y/2,n)
    b.tri(0xffffff,a,q,c,[l,1-d],[l,1-t],[r,1-t])
    b.tri(0xffffff,a,c,v,[l,1-d],[r,1-t],[r,1-d])
  }
  gild(0,3.088,.345,1.663,.224,0,0,1,.161)
  gild(0,3.828,.479,1.122,.307,.183,.17,.817,.409)
  gild(0,16.004,.037,2.411,.391,.092,.424,.908,.592)
  gild(2.781,11.967,.061,1.019,.564,.035,.61,.465,.782)
  gild(-2.781,11.967,.061,1.019,.564,.535,.61,.965,.782)
  gild(0,17.356,.023,1.119,.99,.384,.782,.616,1)
  gild(0,2.783,.346,.159,.161,.384,.782,.616,1)
  b.mesh(parent,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.446,metalness:.378,alphaTest:.31}),false)
}
