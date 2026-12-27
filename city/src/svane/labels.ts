import {DoubleSide,MeshStandardMaterial,type Group} from 'three'
import {Batch,type Frame} from '../geometry'
import {paint} from '../materials'
import {print} from '../prints'

// Decorative stock names, in the abbreviated Latin used on vessels.
// The cartouches are drawn once on a single sheet for the whole room.
const dry=[
  'CORTEX CINNAMOMI','GUMMI ARABICUM','FLORES ROSARUM','RAD. IRIDIS',
  'FOL. MENTHÆ','RAD. GLYCYRRH.','SEM. ANISI','FLORES CHAMOM.',
  'CORT. AURANT.','SEM. LINI','HERBA THYMI','FLOR. LAVAND.',
  'FOL. SALVIÆ','SEM. FŒNIC.','FLOR. TILIÆ','RAD. ZINGIB.',
  'FOL. MELISSÆ','FRUCT. JUNIP.','SEM. CARVI','RAD. ALTHÆÆ',
  'FLOR. MALVÆ','HERBA MAJORAN.','NUX MOSCH.','FLOR. SAMBUCI'
]
const liquids=[
  'AQ. ROSAR.','OL. OLIVÆ','OL. LINI','OL. ANISI',
  'AQ. MENTHÆ','AQ. CINNAM.','OL. LAURI','OL. LAVAND.',
  'OL. AMYGD.','AQ. FŒNIC.','OL. CITRI','AQ. MELISS.',
  'OL. ROSMAR.','OL. CARVI','AQ. TILIÆ','OL. MENTHÆ'
]
const vessel=dry.length+liquids.length
const cells=[...dry,...liquids,...dry]
const blue='#28334a',gold='#ba873e',egg='#f8e9be'

function album(){
  return paint(1024,1024,g=>{
    g.textBaseline='middle'
    g.textAlign='center'
    for(const [i,name] of cells.entries()){
      g.save()
      g.translate(i%8*128+64,Math.floor(i/8)*128+64)
      const [a,b]=name.split(' ')
      if(i>=vessel){
        g.fillStyle=egg
        g.fillRect(-62,-29,124,58)
        g.strokeStyle='#6e4a2d'
        g.lineWidth=3
        g.strokeRect(-59,-26,118,52)
        g.fillStyle='#452b19'
        g.font='bold 22px Georgia, serif'
        g.fillText(name,0,2,111)
      }else{
        const jar=i<dry.length
        const ink=jar&&i%3===0?'#874f24':blue
        if(!jar){
          g.fillStyle=egg
          g.beginPath()
          g.ellipse(0,0,62,54,0,0,Math.PI*2)
          g.fill()
        }
        // Twin stems with individually painted leaves around the title.
        for(const s of [-1,1]){
          g.save()
          g.scale(s,1)
          g.strokeStyle=gold
          g.lineWidth=2
          g.beginPath()
          g.moveTo(-4,49)
          g.bezierCurveTo(55,43,78,-14,22,-42)
          g.stroke()
          if(jar){
            g.fillStyle=i%2?gold:blue
            for(let k=0;k<8;k++){
              const angle=(k+1)*Math.PI/10
              g.beginPath()
              g.ellipse(51*Math.sin(angle),48*Math.cos(angle),6.5,2.4,-angle+.642,0,Math.PI*2)
              g.fill()
            }
          }
          g.restore()
        }
        // A tiny gold swan on the glazed jars, above the inscription.
        if(jar){
          g.fillStyle=gold
          g.beginPath()
          g.moveTo(-11,-37)
          g.bezierCurveTo(-17,-44,-10,-53,-17,-52)
          g.bezierCurveTo(-26,-53,-15,-62,-10,-56)
          g.bezierCurveTo(-4,-49,-12,-45,-6,-43)
          g.bezierCurveTo(6,-47,8,-40,20,-45)
          g.bezierCurveTo(14,-28,-5,-31,-11,-37)
          g.fill()
        }
        g.fillStyle=ink
        g.font='bold 19px Georgia, serif'
        g.fillText(a,0,-8,79)
        g.fillText(b,0,12,82)
      }
      g.restore()
    }
  })
}

export class Labels{
  private sheet=new Batch()
  drawer(f:Frame,x:number,y:number,w:number,index:number){
    const i=vessel+index%dry.length
    const l=i%8/8,m=(Math.floor(i/8)+.5)/8
    print(this.sheet,f,x,y,.325,w,.073,[l,m-.03125,l+.125,m+.03125])
  }
  // Match the arc exactly to the four front facets of the lathed body.
  jar(f:Frame,x:number,y:number,n:number,h:number,r:number,turn:number,bottle:boolean,index:number){
    const id=bottle?dry.length+index%liquids.length:index%dry.length
    const left=id%8/8,bottom=1-(Math.floor(id/8)+1)/8
    const at=(i:number,j:number)=>{
      const t=turn+(i-2)*Math.PI/6
      return f.pos(x-(r+.0013)*Math.sin(t),y+h*(bottle?.105+.362*j:.144+.561*j),n+(r+.0013)*Math.cos(t))
    }
    for(let i=0;i<4;i++){
      const a=left+i/32,b=a+1/32,top=bottom+.125
      this.sheet.tri(0xffffff,at(i,0),at(i+1,0),at(i+1,1),[a,bottom],[b,bottom],[b,top])
      this.sheet.tri(0xffffff,at(i,0),at(i+1,1),at(i,1),[a,bottom],[b,top],[a,top])
    }
  }
  finish(parent:Group){
    const m=new MeshStandardMaterial({map:album(),side:DoubleSide,roughness:.56,alphaTest:.39})
    this.sheet.mesh(parent,m,false)
  }
}
