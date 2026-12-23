import {type Frame,type P} from '../geometry'
import {type Chapel,ivory,pier} from '../latin/craft'
import {sides} from '../mason'
import {capital} from '../frelsers/ornament'
import {course,raised,rod} from '../moulding'
import {mould,pointed,turnings} from '../trinity/carving'
import {back,balcony,ends,floor,lengths,side,widths} from './site'

export const dove=0xd6d4c9,cloud=0xc0bfb7,marble=0x9d9a8f,line=0x817e79,flute=0xb3ada1
const dark=0x918a7f,seat=0x745038
const tiers=[.302,3.019,5.697,8.514]
// The bays round the corner each contained two separately rented boxes.
// Inventory numbers run from the south-west corner to the north-west.
// The third tier had 22 boxes. Only its no. 49 had a curtain in 1840.
const curtain=new Set([1,7,9,11,12,19,20,49])
const loges=[[18],[10,11],[17],[12],[15,16],[13,14],[1],[8,9],[2],[7],[3,4],[5,6]]

function mouldings(w:Chapel,g:Frame,a:number,b:number){
  const {body,trim}=w
  const bottom:P[]=[[-.264,-.083],[-.256,.089],[-.174,.126],[-.149,.209],[-.116,.209],[-.093,.276],[-.039,.28],
    [-.033,.329],[.048,.332],[.071,.294],[.102,.202],[.161,.182],[.211,.136],[.212,-.069]]
  const cap:P[]=[[-.59,-.116],[-.578,.101],[-.519,.137],[-.459,.14],[-.406,.203],[-.33,.211],
    [-.313,.156],[-.197,.168],[-.151,.253],[-.077,.292],[-.076,.377],[.044,.381],[.079,.246],[.097,.164],[.119,-.042]]
  course(body.stone,marble,g,a,b,floor+tiers[1],bottom)
  course(body.stone,marble,g,a,b,floor+tiers[3],cap)
  for(const k of [.029,2.573,3.247,3.938,5.278,6.148,7.862,9.016,9.174]){
    course(trim.stone,k===.029||k===9.174?line:dove,g,a,b,k+floor,[[-.072,-.033],[-.054,.064],[-.014,.102],[.049,.101],[.094,-.067]])
  }
}
function column(w:Chapel,g:Frame,x:number){
  const base=floor+3.681,top=floor+7.962
  const {body,trim}=w
  body.stone.box(marble,g,x,floor+1.399,.047,.439,2.791,.254)
  for(const s of sides)trim.stone.box(flute,g,x+s*.167,floor+1.514,.169,.069,2.452,.064)
  for(const [y,b,h] of [[.139,.583,.272],[.359,.495,.163],[2.617,.541,.134],[2.748,.598,.091],[2.864,.634,.107]]){
    body.stone.box(flute,g,x,floor+y,.103,b,h,.361)
  }
  trim.stone.box(marble,g,x,floor+3.379,.125,.489,.644,.362)
  trim.stone.box(flute,g,x,floor+3.409,.281,.352,.411,.077)
  body.stone.box(line,g,x,base-.023,.126,.547,.093,.438)
  body.stone.post(marble,g.point(x,.084),base+.086,top-.334,.193,.162,16)
  turnings(trim.stone,flute,g,x,.084,[[base,.219],[base+.031,.25],[base+.097,.242],
    [base+.129,.181],[base+.178,.217],[base+.217,.208],[base+.23,.192]],14)
  capital(trim.stone,flute,g,x,top,.084,.173)
}

function lattice(w:Chapel,g:Frame,a:number,b:number,y:number,h:number,tier:number){
  const {body,trim,fine}=w
  const width=(b-a)/4,top=y+h,p=g.pos
  for(let i=0;i<4;i++){
    const u=a+width*(i+.5),r=width*.47
    const glass=body.get('crownGlass')
    if(tier===0){
      glass.quad(0xd5d9d4,p(u-r,y,0),p(u-r,top,0),p(u+r,top,0),p(u+r,y,0),3,4)
      for(const s of sides)fine.get('whitewash').box(ivory,g,u+s*width/6,y+h*.5,.014,.017,h,.043)
      for(let j=1;j<=3;j++)fine.get('whitewash').box(ivory,g,u,y+h*j/4,.021,2*r,.017,.041)
    }else if(tier===1){
      glass.quad(0xced3d5,p(u-r,top-.291,0),p(u-r,top,0),p(u+r,top,0),p(u+r,top-.291,0),3,1)
      trim.stone.box(ivory,g,u,top-.31,0,2*r,.038,.063)
      for(const s of sides)fine.stone.box(ivory,g,u+s*width/6,top-.161,.009,.021,.292,.035)
    }else{
      const k=top-r
      const arch=pointed(g,u,k,r,r)
      for(const s of sides){

        for(let i=0;i<4;i++){
          const left=arch(s*i/4,0,0),right=arch(s*(i+1)/4,0,0)
          body.stone.tri(dove,p(u+s*r,top,0),left,right)
          glass.tri(0xd6d9d5,p(u,k,0),left,right)
        }
        rod(fine.stone,ivory,p(u+s*.079,k+.064,.01),arch(s*.447,0,.01),.009,4)
      }
      mould(trim.stone,ivory,arch,[[0,.039],[.038,.039],[.039,-.026]],10)
      mould(fine.stone,ivory,arch,[[-r+.098,.022],[-r+.117,.022]],7)
      trim.stone.box(ivory,g,u,k,0,2*r,.031,.053)
    }
  }
  for(let i=0;i<=4;i++)trim.stone.box(ivory,g,a+i*width,y+h*.5,.007,.063,h+.031,.084)
  for(const v of [y,top])trim.stone.box(ivory,g,(b+a)*.5,v,.011,b-a+.047,.058,.103)
}

function drapes(w:Chapel,g:Frame,x:number,y:number,width:number,h:number,colour:number){
  const b=w.fine.get('whitewash')
  w.trim.iron.box(0x6e5141,g,x,y+h,-.231,width+.053,.031,.039)
  for(const s of sides){
    const p=(j:number,t:number)=>g.pos(x+s*(width*.5-j*(.018+.016*(t-.51)**2*4)+.13*Math.sin(t*3.48)),
      y+t*h+.033*Math.cos(j*.61),-.201+.044*Math.cos(j*2.013))
    for(let i=0;i<15;i++)for(let j=0;j<7;j++)b.quad(colour,p(i,j/7),p(i,(j+1)/7),p(i+1,(j+1)/7),p(i+1,j/7))
  }
}

function bay(w:Chapel,g:Frame,a:number,b:number,id:number){
  const {body,trim}=w,x=(a+b)*.5,len=b-a
  const bkg=body.get('whitewash')
  for(let tier=0;tier<3;tier++){
    const y=floor+tiers[tier],high=floor+tiers[tier+1]
    const bottom=floor+[1.184,3.964,6.348][tier],top=floor+[2.514,5.22,7.831][tier]
    const start=tier===0?floor:y
    bkg.box(dove,g,x,(start+bottom)*.5,-.043,len,bottom-start,.144)
    bkg.box(cloud,g,x,(high+top)*.5,-.05,len,high-top,.148)
    body.wood.box(dark,g,x,high-.053,-1.856,len,.133,3.623)
    pier(bkg,cloud,g,a,b,y+.031,high-.053,-2.337,.103)
    for(const edge of [a,b])bkg.box(dark,g,edge,y+(high-y)*.5,-1.16,.116,high-y,2.325)
    for(const s of sides){
      const u=x+len*.219*s
      const h=tier===0?.518:tier===1?.439:.299
      const mid=bottom-.152-h*.5
      raised(trim.stone,cloud,g,u,mid,.011,len*.371,h,.049,.027)
      trim.stone.box(dove,g,u,mid,.063,len*.371-.127,h-.103,.019)
    }
    const l=a+.203,r=b-.203
    lattice(w,g,l,r,bottom,top-bottom,tier)
    for(const s of sides){
      const u=s===-1?a+.084:b-.084
      bkg.box(cloud,g,u,(bottom+top)*.5,-.041,.209,top-bottom,.119)
      trim.wood.box(seat,g,x+1.123*s,y+.495,-1.229,.321,.104,1.869)
    }
    if(tier<2){
      bkg.box(dark,g,x+.741,y+1.016,-2.249,.901,1.939,.052)
      for(const v of [.407,1.073,1.679])trim.stone.box(cloud,g,x+.741,y+v,-2.207,.741,.462,.072)
    }
    const rooms=tier===2?(id===2?[48,49]:[]):(loges[id-1]??[]).map(n=>n+tier*18)
    for(const [j,n] of rooms.entries())if(curtain.has(n)){
      const span=(b-a-.294)/rooms.length
      drapes(w,g,a+.147+span*(j+.5),bottom-.144,span,top-bottom+.171,n%2?0x465a43:0x784c42)
    }
  }
  const deck=floor+tiers[3]
  body.stone.box(dove,g,x,deck+.317,-.011,len,.712,.174)
  for(const s of sides)trim.stone.box(cloud,g,x+s*len*.236,deck+.357,.098,len*.402,.358,.097)
  trim.wood.box(marble,g,x,deck+.682,-.017,len,.093,.246)
  for(let i=0;i<3;i++)trim.wood.box(0x75614e,g,x,deck+.419+i*.168,-1.216-i*.64,len-.29,.111,.402)
}

export function galleries(w:Chapel){
  let k=1
  const f=side(0,balcony,-1,0)
  for(const s of sides){
    const g=side(s*ends,0,0,s)
    for(const x of widths)column(w,f,s*x)
    for(const n of lengths.slice(0,3))column(w,g,s*n)
    for(let i=0;i<3;i++){
      bay(w,g,s>0?lengths[i]:-lengths[i+1],s>0?lengths[i+1]:-lengths[i],k++)
      bay(w,f,s>0?widths[i]:-widths[i+1],s>0?widths[i+1]:-widths[i],k++)
    }
    mouldings(w,f,s>0?widths[0]:-ends,s>0?ends:-widths[0])
    mouldings(w,g,s>0?-back:-balcony,s>0?balcony:back)
    const n=(lengths[0]-back)*.5
    // The pair of blind bays screened the back stairs beside the altar.
    w.body.get('whitewash').box(0x969184,g,s*n,floor+4.658,-1.911,back+lengths[0],9.304,3.407)
    bay(w,g,s>0?-back:-lengths[0],s>0?lengths[0]:back,0)
    w.body.get('whitewash').box(cloud,f,s*1.683,floor+1.431,-1.813,.619,2.862,3.768)
    w.body.get('whitewash').box(cloud,f,s*ends,floor+4.516,-1.814,.237,9.037,3.713)
  }
}
