import * as T from 'three'
import {paint} from './materials'
import {random} from './geometry'

// Sample entries to give a page the scale of a working daybook. These
// are invented transactions. They do not purport to be a merchant's books.
export function daybook(loose=false){
  // The loose leaf has this morning's first page on top and yesterday's
  // last entries underneath. Leave the other shop ledgers unchanged.
  const pages=paint(loose?888:1776,loose?592:1184,g=>{
    if(loose)g.scale(.5,.5)
    g.fillStyle='#fffcf6'
    g.fillRect(0,0,1776,1184)
    const rng=random(loose?91:90)
    const items=loose?['Bøger og Hefter','Haand-Bog','Indbinding','Papir og Penne',
      'Efter Regning','Historisk Børne-Lærdom','For Vognleie','Forseglet Pakke',
      'For Breve til Hamborg','Bud til Postgaarden','Betalt ved Anviisning']:
      ['Fracht og Omkostninger','Huusleie','Til Contoiret','Efter Regning',
      'For Breve til Hamborg','1 Fad Smør','Tilbage fra Comptoiret','For Vognleie',
      'Forseglet Pakke','Bud til Postgaarden','Papir og Penne','Betalt ved Anviisning','Indkommet']
    for(let i=0;i<2;i++){
      g.save()
      g.translate(i*888,0)
      function rule(x:number,y:number,u:number,v:number,red=false){
        g.strokeStyle=red?'#9c5446':'#807575'
        g.lineWidth=red?2.36:1.824
        g.beginPath()
        g.moveTo(x,y)
        g.lineTo(u,v)
        g.stroke()
      }
      for(const x of [103,667,741,808])rule(x,124,x+1,1091,true)
      rule(675,124,676,1091,true)
      rule(50,119,822,119,true)
      function pen(x:number,y:number,text:string,w:number,size=59){
        g.save()
        g.translate(x,y)
        g.rotate((rng()-.5)*.021)
        g.font=size+'px Muellerhoff, cursive'
        g.fillStyle=rng()>.57?'#473c31':'#2e2a25'
        g.lineWidth=1.27
        g.strokeStyle=g.fillStyle
        g.strokeText(text,0,0,w)
        g.fillText(text,0,0,w)
        g.restore()
      }
      const today=i===(loose?0:1)
      pen(267,89,today?'Den 10de Junii 1840':'Den 9de Junii 1840',449,78)
      pen(676,102,'Rbd.',62,49)
      pen(750,103,'Sk.',62,49)
      for(let j=0;j<14;j++){
        const y=188+j*69
        rule(53,y,821,y)
        if((!loose&&i&&j>8)||j===5)continue
        const title=items[(3*j+5*i)%items.length]
        pen(53,y-11,String(j+i*14+1),53)
        pen(126+16*rng(),y-12,title,493,67+rng()*5)
        pen(681,y-13,String(Math.floor(rng()*19+1)),51)
        pen(754,y-12,String(Math.floor(rng()*22+1)*4),49)
      }
      g.restore()
    }
  },7)
  pages.wrapS=pages.wrapT=T.ClampToEdgeWrapping
  return pages
}
