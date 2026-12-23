"""Reconstructed theatre bill of 10 June 1840. See src/kongens/REFERENCE.md.
Supply Unifraktur Cook Bold and Maguntia Book as plain TrueType files.
No typeface files are embedded in the game.
"""
from pathlib import Path
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

letters=Path(sys.argv[1])
bold,regular=[letters/name for name in ('UnifrakturCook-Bold.ttf','UnifrakturMaguntia-Book.ttf')]
sheet=Image.new('L',(1000,1500),255)
d=ImageDraw.Draw(sheet)

def setline(s,y,pts,x=500,font=regular,anchor='mm'):
    d.text((x,y),s,font=ImageFont.truetype(font,pts),anchor=anchor,fill=8)
def line(y,w,n):
    d.line([(500-w,y),(500+w,y)],width=n,fill=27)

for j,weight in [(26,4),(37,1),(43,2)]:
    d.rectangle((j,j,1000-j,1500-j),outline=23,width=weight)

setline('Det Kongelige Theater.',126,91,font=bold)
line(203,442,5)
line(211,442,1)
setline('Onsdagen den 10de Juni 1840.',270,56)
setline('Sommerforestilling.',350,59,font=bold)
line(407,158,3)
setline('Elverhøi.',503,164,font=bold)
setline('Skuespil i fem Acter af J. L. Heiberg.',635,49)
setline('Musiken af Fr. Kuhlau.   Dandsen af P. Funck.',692,42)
line(743,112,2)
parts=[
    ('Christian den Fjerde','Ryge'),
    ('Erik Walkendorff','Hass'),
    ('Elisabeth Munk','Mad. E. Hansen'),
    ('Albert Ebbesen','W. Holst'),
    ('Agnete','Fru Heiberg')]
for i,(role,player) in enumerate(parts):
    y=790+47*i
    setline(role,y,42,110,anchor='lm')
    setline(player,y,42,890,anchor='rm')
    setline('· · · · ·',y,34,533)
line(1033,364,2)
setline('Derefter:',1077,46)
setline('Emilies Hjertebanken.',1166,88,font=bold)
setline('Vaudeville-Monolog af J. L. Heiberg.',1263,45)
setline('Musiken arrangeret af L. Zinck.',1321,43)
setline('Emilie  .  .  .  .  .  .  .  .  .  Fru Heiberg.',1400,47,font=bold)

rng=np.random.default_rng(1031840)
def grain(x,y):
    field=Image.fromarray(rng.normal(size=(y,x)).astype('f'))
    return np.asarray(field.resize(sheet.size,Image.Resampling.BICUBIC))
y,x=np.indices((1500,1000))
ink=np.asarray(sheet)/255
base=np.array([44,34,25])+(np.array([201,190,168]))*ink[:,:,None]
bloom=grain(573,1283)*3+grain(91,103)*2+grain(9,8)*2
pulse=np.abs(np.sin(y*np.pi/750))**.056
crease=(np.gradient(pulse,axis=0)*70-pow(1-pulse,.497)*9)
noise=(bloom+crease+grain(1000,1500)*5)[:,:,None]
paper=Image.fromarray(np.uint8(np.clip(base+noise,0,255)))
paper.resize((844,1266),Image.Resampling.LANCZOS).save(Path(__file__).parents[3]/'assets/kongens/juni.webp',quality=83)
