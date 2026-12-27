import {random,type P} from '../geometry'
import {paint} from '../materials'

type Sheet=CanvasRenderingContext2D
const {cos,sin,PI}=Math
const black='#47342b',paper='#f2e3bf'
const labels=['Soldater','Papir','Kort','Billeder']
const crop=(l:number,t:number,w:number,h:number):[number,number,number,number]=>
  [l/1024,t/1024,(l+w)/1024,(t+h)/1024]
export const plate={
  fascia:crop(8,5,1008,57),number:crop(624,108,159,83),backdrop:crop(5,79,599,317),
  sound:crop(7,412,542,594),faces:crop(632,252,366,333),balloon:crop(605,611,388,397),
  bundles:labels.map((_,i)=>crop(798,78+42*i,213,38))
}
function path(g:Sheet,points:P[]){
  g.beginPath()
  for(const [x,y] of points)g.lineTo(x,y)
}
function fill(g:Sheet,colour:string,points:P[]){
  path(g,points)
  g.fillStyle=colour
  g.fill()
}
function oval(g:Sheet,c:string,x:number,y:number,w:number,h=w){
  g.beginPath()
  g.ellipse(x,y,w,h,0,0,PI*2)
  g.fillStyle=c
  g.fill()
}
function words(g:Sheet,x:number,y:number,text:string,font:string,w:number){
  g.font=font+'px Georgia, serif'
  g.fillText(text,x,y,w)
}
function letters(g:Sheet){
  g.fillStyle='#284539'
  g.fillRect(0,0,1024,69)
  g.fillRect(616,100,175,99)
  const gilt=g.createLinearGradient(0,6,0,61)
  gilt.addColorStop(0,'#d9aa62')
  gilt.addColorStop(.42,'#fff2b0')
  gilt.addColorStop(.85,'#d6a25f')
  g.fillStyle=gilt
  words(g,512,38,'C. A. BLANKENSTEINER','bold 52',577)
  words(g,108,36,'KONSTHANDEL','bold 26',176)
  words(g,916,36,'SØKAARTER','bold 26',157)
  for(const x of [214,810]){
    g.fillRect(x-1,15,2,37)
    g.fillRect(x-4,29,8,9)
  }
  g.fillStyle=g.strokeStyle='#ffdc8d'
  g.lineWidth=3
  g.strokeRect(628,112,151,75)
  words(g,704,154,'Nº 68','bold 57',133)
  g.fillStyle=g.strokeStyle=black
  g.lineWidth=1.5
  for(const [i,name] of labels.entries()){
    g.strokeRect(802,81+42*i,205,32)
    words(g,904,99+42*i,name,'italic 28',161)
  }
}

function scene(g:Sheet){
  const r=random(6831),sky=g.createLinearGradient(0,0,0,201)
  sky.addColorStop(0,'#557595')
  sky.addColorStop(.51,'#a5bac1')
  sky.addColorStop(.95,'#ffd7a0')
  g.fillStyle=sky
  g.fillRect(0,0,609,206)
  oval(g,'#ffecb6',402,93,28)
  for(const [x,y,w] of [[121,76,108],[264,103,56],[368,117,43],[502,74,128],[54,126,37]]){
    for(let i=0;i<17;i++){
      const d=(r()-.5)*2
      oval(g,i<10?'#f8ead496':'#ffe6c099',x+w*d,y+r()*12-16*(1-d*d),r()*38+12,r()*14+3)
    }
  }
  g.fillStyle='#77a4a7'
  g.fillRect(0,201,609,125)
  for(let i=0;i<116;i++){
    const x=r()*609,y=201+r()*90
    g.fillStyle=Math.abs(x-402)<8+r()*42?'#fcebb4':i%3?'#d9dcc1':'#4c7881'
    g.fillRect(x,y,3+r()*27,.45+r()*1.7)
  }
  // Kronborg on the headland, a smaller sail and distant windmill.
  fill(g,'#617e79',[[0,169],[143,181],[169,192],[233,199],[263,202],[0,205]])
  fill(g,'#8e8980',[[609,178],[530,183],[501,193],[449,200],[609,206]])
  for(const [x,y,w,spire] of [[90,167,84,0],[57,139,16,30],[81,148,19,19],[121,126,16,41],[143,156,15,18]]){
    g.fillStyle='#c89162'
    g.fillRect(x-w/2,y,w,188-y)
    g.fillStyle='#935234'
    g.fillRect(x-w/2,y,w*.246,188-y)
    fill(g,'#54675d',[[x-w*.609,y],[x,y-11-spire],[x+w*.608,y]])
    if(spire)oval(g,'#416466',x,y-spire*.4,w*.412,w*.423)
    g.fillStyle=black
    for(let j=x-w/2+3;j<x+w/2;j+=6)for(let k=y+3;k<187;k+=9)g.fillRect(j,k,2,5)
  }
  fill(g,'#924b2c',[[121,87],[154,89],[121,81]])
  fill(g,'#906d54',[[535,191],[542,151],[554,151],[561,191]])
  for(let i=0;i<4;i++){
    const a=PI*.5*i+.546,p=(u:number,v:number):P=>[548+u*cos(a)+v*sin(a),155+u*sin(a)-v*cos(a)]
    fill(g,'#4c5653',[p(0,0),p(31,0),p(31,4),p(11,4)])
  }
  for(const [x,y] of [[318,85],[346,65],[357,92],[239,117],[431,141]]){
    fill(g,'#51463d',[[x-9,y-4],[x,y],[x+7,y-5],[x,y+3]])
  }
  fill(g,'#ffefcc',[[470,206],[483,175],[491,204]])
  fill(g,black,[[468,206],[495,206],[487,211],[473,211]])
}

// A diagrammatic chart. Ink, shore wash, course lines and lettering
// are separate passes, like the hand-tinted sheets in the drawer below.
function sundet(g:Sheet){
  const ink='#645139',wash='#d9c892',water='#d5dfce'
  g.fillStyle=water
  g.fillRect(0,0,542,594)
  const coast=(points:P[])=>{
    path(g,points)
    g.closePath()
    for(const [i,c] of ['#b2c0ad','#acc1bc','#83a49b',ink].entries()){
      g.strokeStyle=c
      g.lineWidth=[16,10,6,2.4][i]
      g.stroke()
    }
    g.fillStyle=wash
    g.fill()
  }
  coast([[0,28],[53,57],[107,45],[162,61],[182,81],[205,85],[244,71],[269,85],
    [251,101],[232,123],[220,162],[229,186],[208,225],[212,266],[224,283],[218,301],
    [228,336],[212,364],[222,382],[212,393],[190,415],[160,425],[111,418],[84,435],[46,504],[0,521]])
  coast([[331,0],[362,78],[318,123],[336,182],[362,203],[397,209],[413,232],[398,267],
    [429,286],[465,317],[447,351],[470,387],[450,409],[469,432],[453,468],[428,509],
    [399,498],[381,510],[406,522],[423,546],[477,545],[526,568],[542,574],[542,0]])
  coast([[229,398],[244,393],[261,412],[269,444],[245,458],[214,436]])
  coast([[295,390],[303,384],[322,406],[317,423],[309,413]])
  coast([[299,189],[326,177],[332,196],[317,211],[307,204]])
  g.lineWidth=.85
  for(const [x,y] of [[364,436],[162,201]]){
    for(let i=0;i<16;i++){
      const u=PI*i/16,a=849*cos(u),b=849*sin(u)
      g.strokeStyle=i%4?'#8554355e':'#82543bab'
      path(g,[[x+a,y+b],[x-a,y-b]])
      g.stroke()
    }
  }
  for(let i=0;i<16;i++){
    const a=PI*i/8,p=(d:number,q=0):P=>[364+d*cos(a)-q*sin(a),436+d*sin(a)+q*cos(a)]
    const tip=p(i%2?26:44)
    fill(g,i%2?ink:'#a3462e',[p(12,4),p(0),tip])
    fill(g,'#fff3cf',[p(12,-4),p(0),tip])
  }
  oval(g,ink,364,436,5)
  g.fillStyle=ink
  words(g,364,385,'N','bold 14',25)
  const names:[number,number,number,string][]=[
    [258,91,-43,'Helsingør'],[331,110,52,'Helsingborg'],[362,203,49,'Landskrona'],
    [222,381,-61,'Kjøbenhavn'],[228,341,-54,'Charlottenlund'],[228,189,-43,'Rungsted'],
    [315,194,-43,'Hven'],[244,429,-47,'Amager'],[307,404,-37,'Saltholm'],
    [465,384,32,'Malmøe'],[431,516,42,'Falsterbo']
  ]
  for(const [x,y,offset,name] of names){
    oval(g,'#8a301c',x,y,3)
    g.fillStyle=black
    words(g,x+offset,y-7,name,'italic 17',Math.abs(offset)*1.8)
  }
  words(g,116,287,'S I Æ L L A N D','bold 17',152)
  words(g,427,159,'S K A A N E','bold 17',149)
  g.fillStyle=paper
  g.fillRect(46,484,222,83)
  g.strokeStyle=ink
  g.strokeRect(52,490,210,71)
  g.fillStyle=black
  words(g,157,508,'Søkaart over','italic 18',132)
  words(g,157,539,'S U N D E T','bold 31',188)
  for(let i=0;i<4;i++){
    g.fillStyle=paper
    const l=i%2?594:542
    g.fillRect(-2,-3,l+4,18)
    g.fillStyle=g.strokeStyle=ink
    g.strokeRect(1,2,l-2,12)
    for(let j=2;j<l-15;j+=24)g.fillRect(j,6,12,8)
    g.translate(l,0)
    g.rotate(.5*PI)
  }
}

function dolls(g:Sheet){
  g.fillStyle=paper
  g.fillRect(0,0,366,333)
  for(let j=0;j<6;j++){
    const x=67+116*(j%3),y=86+161*Math.floor(j/3),colour=['#985836','#4b3225','#c18246'][j%3]
    oval(g,colour,x,y,48,69)
    oval(g,'#ffce99',x,y+8,42,52)
    for(const s of [-1,1]){
      oval(g,'#e68056',x+26*s,y+14,11,8)
      oval(g,'#fff4d8',x+16*s,y,11,6)
      oval(g,'#343c41',x+16*s,y,5,6)
      oval(g,'#fff4d8',x+16*s+2,y-2,1.8)
      for(let i=0;i<5;i++)oval(g,colour,x+s*(18+i*6),y-42+i*6,10,12)
    }
    oval(g,'#ba4a35',x,y+29,11,4)
    if(j>=3)fill(g,j%2?'#9c392b':'#316068',[[x,y-43],[x-24,y-74],[x-29,y-51],[x+24,y-69],[x+19,y-46]])
  }
}

function balloon(g:Sheet){
  g.fillStyle='#a5c1c1'
  g.fillRect(0,0,388,397)
  for(let i=0;i<7;i++)oval(g,'#f8e9c2',64*i,337-27*(i%3),73,33+i*7)
  for(let i=0;i<13;i++){
    const x=95+i*17
    g.strokeStyle=black
    g.lineWidth=1.5
    path(g,[[x,172],[162+i*5,313]])
    g.stroke()
  }
  for(let j=0;j<7;j++)oval(g,j%2?'#e1b458':'#456874',193,138,124-j*17,120)
  for(let i=0;i<7;i++){
    const x=97+i*32
    oval(g,'#9b462e',x,142,17,33)
    oval(g,'#f7d795',x,141,11,27)
  }
  fill(g,'#a44229',[[153,302],[237,302],[230,342],[162,342]])
  g.fillStyle=black
  words(g,194,372,'Le Ballon.','italic 27',260)
}

export function paintPlates(){
  return paint(1024,1024,g=>{
    g.fillStyle=paper
    g.fillRect(0,0,1024,1024)
    g.textAlign='center'
    g.textBaseline='middle'
    letters(g)
    const panel=(crop:number[],draw:(g:Sheet)=>void)=>{
      g.save()
      const [x,y,r,d]=crop.map(n=>Math.round(n*1024))
      g.translate(x,y)
      g.beginPath()
      g.rect(0,0,r-x,d-y)
      g.clip()
      draw(g)
      g.restore()
    }
    panel(plate.backdrop,scene)
    panel(plate.sound,sundet)
    panel(plate.faces,dolls)
    panel(plate.balloon,balloon)
  })
}
