// Derive low relief from the density of Thurah's 1746 engraving.
// See src/gates/REFERENCE.md for the plate. Run from city with the
// unscaled 1536 by 2480 scan as the first argument.
import {execFileSync} from 'node:child_process'
import {mkdirSync,writeFileSync} from 'node:fs'

const pieces=[
  ['539x232+498+780',197,85],
  ['1244x72+144+1071',611,31],
  ['162x91+283+1158',103,55],['162x91+1091+1158',103,55],
  ['128x61+301+1609',71,35],['128x61+1100+1609',71,35]
]
const data=pieces.map(([crop,w,h])=>{
  const ink=execFileSync('magick',[process.argv[2],'-crop',crop,'+repage','-colorspace','Gray',
    '-blur','0x1.12','-resize',w+'x'+h+'!','-contrast-stretch','3%x3%','-depth','8','gray:-'])
  if(ink.length!==w*h)throw Error('Use the full size plate')
  const size=Buffer.alloc(4)
  size.writeUInt16LE(w,0)
  size.writeUInt16LE(h,2)
  return Buffer.concat([size,ink])
})
mkdirSync('assets/gates',{recursive:true})
writeFileSync('assets/gates/reliefs.bin',Buffer.concat(data))
