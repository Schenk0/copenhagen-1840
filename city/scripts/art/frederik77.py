"""Original reliefs for the gate of Kastellet, in metres. View from negative Z.

Run from city/ to rebuild both gates' shared ornament.
    out=$(mktemp -d)
    RAYS=16 blender -b --factory-startup --threads 2 --python-exit-code 1 -P scripts/art/frederik77.py -- "$out/port77.glb"
    gltfpack -i "$out/port77.glb" -o assets/frederik77/port77.glb -kn -kv -vpf -vtf -vn 12 -cc
    cp "$out/port77.json" assets/frederik77/
"""
from pathlib import Path
import sys

sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).parent))
from market import BRASS, IRON, catalogue, empty, model, plank, save, swivel

patina='59847a'
shadows='32514d'
light='75a28c'
stone=32


def bust(p):
    # Small static ornament above the pediment. Model the cloak as overlapping
    # arcs so that its silhouette and the two edges catch different light.
    for y,h,w,d,tone in [(.041,.082,.631,.559,'ad987e'),(.092,.038,.562,.478,'958775'),
                         (.151,.097,.424,.413,'827961'),(.217,.062,.543,.477,'a39175')]:
        plank(p,(0,y,-.178),(w,h,d),tone,stone,.022)
    p.ellipse([(0,.24,-.221,.173,.16),(0,.311,-.213,.35,.209),(0,.474,-.216,.468,.268),
               (0,.618,-.205,.371,.244),(0,.729,-.254,.147,.162),
               (0,.854,-.234,.117,.116)],patina,0,IRON,23,sub=2)
    for j in range(6):
        d=.014*j
        p.tube([(.388,.457+d,-.342),(.291,.336+d*2,-.435),(.133,.306+d*2.9,-.468),
                (-.098,.386+d*3.1,-.507),(-.272,.621+d,-.434)],
               [.015,.027,.039,.037,.021],light if j in [0,4] else patina,0,IRON,7,3)
    p.bead((.055,.518,-.513),(.067,.093,.028),light,0,BRASS,11,8)
    for s in [-1,1]:
        p.tube([(s*.079,.72,-.409),(s*.142,.622,-.466),(s*.187,.552,-.47),
                (s*.291,.378,-.463)],[.047,.069,.061,.014],light,0,IRON,8,2)
        for j in range(4):
            p.tube([(s*(.154+j*.032),.675,-.338), (s*(.219+j*.052),.63,-.424),
                    (s*(.28+j*.069),.514,-.407),(s*(.298+j*.053),.329,-.386)],
                   [.021,.056,.054,.007],patina,0,IRON,7,3)
    # Wig, curls and the turned face.
    start=len(p.pos)
    p.ellipse([(0,.737,-.303,.042,.044),(0,.757,-.294,.096,.101),
        (0,.862,-.252,.145,.143),(0,.993,-.261,.146,.149),
        (0,1.083,-.228,.134,.138),(0,1.164,-.217,.071,.069)],
        light,0,IRON,24,sub=2)
    p.bead((0,1.01,-.176),(.214,.216,.204),shadows,0,IRON,17,9)
    p.tube([(0,.861,-.386),(0,.88,-.43),(0,.932,-.406),(0,.973,-.414)],
           [.019,.031,.023,.012],light,0,IRON,9,3)
    for s in [-1,1]:
        p.bead((.062*s,.92,-.395),(.036,.017,.007),shadows,0,IRON,9,5)
        p.tube([(.007*s,.951,-.411),(.054*s,.963,-.414),(.111*s,.951,-.371)],
               [.017,.022,.005],patina,0,IRON,8,3)
        p.tube([(0,.846,-.422),(.055*s,.841,-.402),(.098*s,.852,-.362)],
               [.016,.024,.004],shadows,0,IRON,8,3)
        for i in range(4):
            d=i*.035
            p.tube([(s*.018,1.121+d,-.351+d),(s*(.132+d),1.125+d*.339,-.363+d),
                    (s*(.165+d),.945,-.28+d),(s*(.21+d),.837,-.343+d),
                    (s*(.19+d),.781,-.304+d),(s*(.235+d),.674,-.371+d)],
                   [.056,.077,.054,.06,.055,.009],patina if i%2 else shadows,0,IRON,9,3)
            p.bead((s*(.173+d),.787-.14*i,-.32+d),(.067,.066,.059),patina,0,IRON,9,6)
    swivel(p,start,(0,.811,-.214),yaw=-.225,pitch=-.061)


def cipher(p,low=False):
    # The frieze is read right-to-left along the gate's local x axis.
    def stroke(x,y,d,line,r=.023,kind=IRON,colour='756453'):
        p.tube([(x-u,y+v,-d) for u,v in line],r,colour,0,kind,4 if low else 7,1 if low else 3)
    one=[(-.058,.084),(.018,.138),(.018,-.133)]
    six=[(.091,.123),(.03,.134),(-.079,.058),(-.093,-.064),(-.037,-.134),
         (.064,-.127),(.094,-.019),(.036,.025),(-.04,.0),(-.079,-.069)]
    three=[(-.069,.104),(.017,.139),(.092,.084),(.016,.004),(.098,-.06),
           (.021,-.131),(-.081,-.099)]
    for x,line in [(1.916,one),(.64,six),(-.64,six),(-1.916,three)]:
        stroke(x,0,0,line)
    # Interlaced F and 3. The separate crown is also used on the church.
    for pts in [
        [(-.166,.201),(-.126,.251),(.139,.246),(.186,.177)],
        [(-.052,.247),(-.052,-.212),(-.125,-.258),(-.151,-.219)],
        [(-.162,.041),(.079,.095),(.119,.141)],
        [(-.068,.011),(.045,.054),(.149,.0),(.066,-.079),(.155,-.175),
         (.048,-.246),(-.13,-.101)]]:
        stroke(0,.881,.143,pts,.028,BRASS,'e6c283')


if __name__=='__main__':
    empty()
    catalogue.clear()
    model('kastelBuste',4870,524,False,False)(bust)
    model('kastelNavn',2384,651,False,False,proxy=True)(cipher)
    save(sys.argv[-1])
