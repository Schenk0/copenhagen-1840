import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,type Frame,type V} from '../geometry'
import type {Work} from '../mason'
import {paint} from '../materials'

// Share one small page of cut lettering between door stones and graves.
// The last inscription runs over the curved cover, so follow its section.
const labels={
  gate:['VENITE ET ASCENDAMVS','AD MONTEM DOMINI','ET AD DOMVM','DEI IACOB','IES. II'],
  east:['DOMVS MEA','DOMVS ORATIONIS','VOCABITVR','IES. LVI'],
  west:['IPSI VELVTI VIVI','LAPIDES ÆDIFICATI','FIATIS DOMVS','SPIRITVALIS','I. PET. II'],
  fischer:['HIER RUHET','OLFERT FAS FISCHER','MIT FRAU UND KINDERN'],
  fumars:['ÉTIENNE DE FUMARS','DE MARSEILLE','1743      1806'],
  monod:['SUSANNE MADELAINE','PUERARI','VEUVE DE GASPARD JOEL MONOD','1799'],
  bruguier:['Her under hviler','MARIE JACOBÉE BRUGUIER','Død den 23 April 1793','Icy git','MARIE JACOBÉE BRUGUIER','morte le 23 avril 1793'],
  jordan:['HER GIEMMES STØVET','AF','JUDITHE HENRIETTE JORDAN','FØD I MAGDEBURG DEN XXXIᴰᴱ JULY','MDCCXIII','DØD I KIØBENHAVN DEN Xᴰᴱ JUNY','MDCCLXXXXVII'],
}
type Label=keyof typeof labels
const entries=Object.entries(labels)
const cell=384,rows=4

export class Lettering{
  private sheet=new Batch()
  add(key:Label,point:(u:number,v:number)=>V,columns=1){
    const i=entries.findIndex(([id])=>id===key)
    const uv=(a:number,b:number):[number,number]=>[(i%2+a)/2,1-(Math.floor(i/2)+b)/rows]
    for(let j=0;j<columns;j++){
      const l=j/columns,r=(j+1)/columns
      const a=point(l,0),b=point(l,1),c=point(r,1),d=point(r,0)
      this.sheet.tri(0xffffff,a,b,c,uv(l,0),uv(l,1),uv(r,1))
      this.sheet.tri(0xffffff,a,c,d,uv(l,0),uv(r,1),uv(r,0))
    }
  }
  tablet(key:Label,f:Frame,y:number,n:number,width:number,h:number){
    this.add(key,(u,v)=>f.pos((.5-u)*width,y+(.5-v)*h,n))
  }
  finish(work:Work){
    const map=paint(cell*2,cell*rows,g=>{
      g.textAlign='center'
      g.textBaseline='middle'
      for(const [i,[key,lines]] of entries.entries()){
        const x=cell*(.5+i%2),top=cell*Math.floor(i/2)
        for(const [j,line] of lines.entries()){
          const y=top+cell*(.05+.9*(j+.5)/lines.length)
          g.font=(key==='bruguier'&&j%3!==1?'italic ':'bold ')+Math.floor(263/lines.length)+'px Georgia, serif'
          g.fillStyle='#eddabe'
          g.fillText(line,x+1,y+2,cell-23)
          g.fillStyle=key==='gate'?'#644822':'#382e28'
          g.fillText(line,x,y,cell-23)
        }
      }
    })
    const mesh=this.sheet.mesh(work.group,new MeshStandardMaterial({
      map,alphaTest:.36,side:DoubleSide,roughness:.96,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
    }),false)
    if(mesh)mesh.name='Reformert Kirke · indskrifter'
  }
}
