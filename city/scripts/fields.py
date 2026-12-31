"""Build the mapped country approaches and a shallow, interpreted relief.

Run after waters.py. Keep the low shore continuous with the quay datum.
More detailed than a flat painted glacis, much gentler than a rampart.
"""

from base64 import b64encode
import json

import numpy as np
from shapely import LineString, Point, Polygon, box, contains_xy, union_all

from waters import ROOT, fields, lakes, norges, roads, surfaces, water


# The north exit of the citadel and four roads through the glacis. The
# secondary tracks are staged walks following the shore and field divisions.
drives = roads + [[(1002, -1796), (1006, -1821), (1025, -1871), (973, -1936),
                   (930, -1960), (815, -1988), (770, -1980), (719, -1909), (555, -1824), (420, -1779)]]

# On Sterm's Østerbro plate the carriage road follows the end of
# Sortedams Sø. Plot 109 faces the corner where the shore turns south.
south, north = np.array(lakes[2][5:7], dtype=float)
axis = (north - south) / np.linalg.norm(north - south)
across = np.array([axis[1], -axis[0]])


def strandvej(u, n):
    return tuple(np.round(north + axis*(u-16.48) + across*(n-12.4), 5))


drives[2] = [*roads[2][:4], strandvej(-202, 0), strandvej(0, 0), strandvej(121, 0),
             *roads[2][6:]]


def bleach(u,n):
    l = np.hypot(226,305)
    return (round(-761 + (226*u - 305*n)/l,2), round(-1239 - (305*u + 226*n)/l,2))


footways = [
    # Old lakes and the waterworks. The walks stay on one bank.
    [(-999, -866), (-825, -888), (-690, -1036), (-545, -1191),
     (-416, -1364), (-252, -1562), (-107, -1784), (13, -1976), strandvej(-198, 0)],
    [(-662, -792), (-676, -849), (-658, -921), (-614, -984), (-575, -1052),
     (-579, -1154), (-545, -1191)],
    [(-658, -921), (-615, -899), (-587, -813), (-566, -732)],
    [(-825, -888), (-792, -857), (-833, -806), (-923, -690), (-1082, -435)],
    [(-1043, -895), (-1105, -795), (-1162, -665), (-1220, -554)],
    [(-1027, -900), (-905, -1060), (-721, -1295), (-581, -1496),
     (-485, -1617), (-299, -1936), (-214, -2084)],
    [bleach(-452,220),bleach(-357,226),bleach(267,227),bleach(920,229)],
    [bleach(-397,31),bleach(-366,27),bleach(-365,218),bleach(-400,362)],
    [bleach(-57,27),bleach(-57,227),bleach(-162,390),bleach(-146,512)],
    [bleach(131,24),bleach(131,229),bleach(160,396),bleach(237,569)],
    [bleach(373,27),bleach(373,227),bleach(350,366),bleach(259,451)],
    [bleach(562,24),bleach(562,229),bleach(620,380)],
    # From the field outside the east gate through the gardens to the sound.
    [(264, -1858), (143, -1810), (51, -1790), (-107, -1784)],
    [(414, -1794), (394, -1902), (354, -2016), (262, -2176)],
    [(719, -1909), (725, -1991), (699, -2101)],
    [(973, -1936), (1034, -1966), (1070, -1957), (1124, -1910), (1156, -1828)],
    [(420, -1779), (445, -1824), (489, -1884), (515, -1988), (563, -2070)],
    [(112, -1566), (104, -1684), (143, -1810)],
    [(113, -1569), (17, -1594), (-86, -1596), (-194, -1582), (-257, -1546)],
    [(-179, -1434), (-241, -1392), (-303, -1377), (-416, -1364)],
    [(-213, -1178), (-273, -1245), (-408, -1303), (-468, -1291)],
    # West gate, pasture and the shore of Kalvebod Strand.
    [(-971, 173), (-1001, 120), (-995, 49), (-1087, -4), (-1145, -113)],
    [(-1083, -169), (-1005, -247), (-980, -414), (-955, -587), (-923, -690)],
    [(-1085, -202), (-1113, -96), (-1110, -49), (-1087, -4)],
    [(-1051, 200), (-993, 251), (-881, 344), (-867, 510), (-781, 624),
     (-686, 691), (-475, 727)],
    [(-928, 160), (-974, 245), (-908, 333), (-776, 335), (-705, 377),
     (-614, 547), (-511, 604), (-418, 666), (-343, 692), (-185, 678)],
    [(-881, 344), (-776, 335), (-752, 420), (-683, 502), (-614, 547)],
    [(-1081, 352), (-1030, 369), (-934, 466), (-867, 510), (-780, 493),
     (-707, 541), (-576, 623), (-475, 727), (-399, 753)],
    [(-1118, 661), (-1020, 620), (-929, 577), (-867, 510)],
    [(-929, 577), (-866, 697), (-768, 732), (-675, 784), (-562, 796), (-474, 751),
     (-418, 666)],
    [(-1038, 217), (-1082, 437), (-1097, 586), (-985, 687)],
    # Amager, the edge of the common and the path by the batteries.
    [(1159, 824), (1137, 903), (1125, 992), (1110, 1128)],
    [(1318, 1031), (1383, 1019), (1438, 986), (1504, 883), (1558, 730), (1561, 667)],
    [(1350, 801), (1390, 838), (1579, 855), (1883, 816), (2169, 826)],
    [(1751, 574), (1786, 695), (1814, 819), (1855, 993), (1879, 1182)],
    [(1958, 517), (1977, 663), (1991, 818), (2021, 1047)],
    [(1662, 1026), (1667, 853), (1671, 715), (1667, 614)],
]
# Group clearings keep the ground under a gate, timber yard or farmhouse flat.
clearings = [
    (-990, 117, 34), (-1173, 268, 100), (-1298, 358, 100), (-721, 553, 41), (-452, 712, 35),
    (-808, -811, 36), (-709, -922, 38), (-1086, -972, 76), (-357, -1359, 34),
    (-610, -1730, 45), (-910, -1500, 32), (-1018, -310, 25),
    (357, -1801, 36), (555, -1895, 46), (1017, -1921, 37), (38, -1818, 34),
    (1189, 908, 54), (1306, 855, 33), (1497, 741, 42), (1892, 609, 46),
    (2018, 941, 38), (1662, 857, 46),
]


def bake():
    exterior = union_all([Polygon(r) for r in surfaces(fields.difference(water))
                          if Polygon(r).area > 300_000])
    # Simple rings for the continuous shoreline. Interior hills can sit
    # directly on this layer since both use the same material and UVs.
    outer_ditch = Polygon(norges)
    skirts = []
    step, span = 6, 36
    cells = step * span
    base = -1728, -2376
    cols, rows = 20, 19
    for i in range(cols):
        for j in range(rows):
            x, z = base[0] + i*cells, base[1] + j*cells
            tile = exterior.intersection(box(x, z, x+cells, z+cells))
            if tile.intersects(outer_ditch):
                tile = tile.difference(outer_ditch)
            if not tile.is_empty:
                skirts.extend(surfaces(tile))

    # From the church spire one sees past the relief grid to Sundby.
    # Continue the low coast to the southern limit of the water plan.
    south = base[1] + rows*cells
    skirts.extend(surfaces(exterior.intersection(box(0, south, 2500, 2500))))

    # Crop the relief well inside shorelines so the coarse outer grid
    # never spans a ditch or lifts a pier out of its foundations.
    flats = union_all([*(LineString(p).buffer(11) for p in drives),
                       *(Point(x,z).buffer(r) for x,z,r in clearings)])
    # Sortedam's long strips had to drain. Keep linen and house floors
    # on level ground with only low rises on the common above them.
    bleachfields = Polygon([bleach(-417,0),bleach(1030,0),
                            bleach(1030,249),bleach(-417,249)])
    flats = flats.union(bleachfields)
    # Keep the floors, yard and pump level with the carriageway.
    flats = flats.union(Polygon([strandvej(-114, -35), strandvej(113, -35),
                                 strandvej(113, 24), strandvej(-114, 24)]))
    # Faste Batteri stands on the low ground beside Kalvebod Strand.
    flats = flats.union(box(445, 1240, 678, 1484))
    open_land = exterior.buffer(-11).difference(flats).difference(outer_ditch.buffer(11))
    z, x = np.mgrid[0:rows*span+1, 0:cols*span+1].astype(float)
    x, z = x*step + base[0], z*step + base[1]
    soft = sum(contains_xy(open_land.buffer(-depth), x, z).astype(float)
               for depth in (0, 5, 10, 15, 21, 28, 37, 46))/8
    slope = (1.04 + .36*np.sin(.028*x+.011*z)*np.cos(z*.036) +
             .37*np.sin(x*.021-z*.033) + .25*np.cos(.046*x+z*.007) +
             .13*np.sin(x*.067+np.sin(z*.039)*3.1) +
             .082*np.sin(z*.086+x*.037)*np.cos(x*.071))
    relief = slope*soft*soft*(3-2*soft)
    # Fade out the final hill before the flat extension, well past
    # the edge of the walk. The water and ground share the same datum.
    relief *= np.clip((south-z)/70, 0, 1)
    # A low rampart returns around the tip of Norges Ravelin. Keep its
    # shoulders off the road and at least one grid diagonal from the moat.
    embankment = union_all([
        LineString([(887,-1880),(931,-1856),(969,-1852),(979,-1866),(1003,-1865)]),
        LineString([(1023,-1835),(1031,-1842),(1025,-1853)]),
    ])
    rim = exterior.difference(outer_ditch).buffer(-8.56)
    street = LineString(drives[5]).buffer(8.341)
    bank = sum(contains_xy(embankment.buffer(w), x, z).astype(float)
               for w in (3, 5, 6, 8, 11, 13))/6
    level = np.where(contains_xy(rim.difference(street), x, z), bank*2.612, 0)
    height = np.clip(np.round(100*np.maximum(level, relief)),0,255).astype('uint8')
    data = dict(surfaces=skirts,norges=norges,drives=drives,paths=footways,plots=clearings,
                cols=cols,rows=rows,base=base,span=span,step=step,
                heights=b64encode(height.tobytes()).decode())
    target = ROOT/'city/data/fields.json'
    target.write_text(json.dumps(data,separators=(',',':'))+'\n')


if __name__ == '__main__':
    bake()
