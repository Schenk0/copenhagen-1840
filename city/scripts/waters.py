"""Rebuild the waters and earthworks for the 10 June 1840 walk.

Run with Python 3, Shapely 2 and pyproj. X and Z are metres east and south
of (725000, 6176000) in ETRS89 / UTM 32N. All control points below are
interpretations in that frame. The 1806 and 1860 parcel layers include
streets but leave most of the water unassigned. The 1839 Sterm city plan
and 1840/41 quarter plates distinguish docks, bridges and open water.
"""

import json
from pathlib import Path

from pyproj import Transformer
from shapely import LineString, Point, Polygon, box, get_parts, set_precision, union_all
from shapely.affinity import affine_transform
from shapely.geometry import shape
from shapely.ops import split

ROOT = Path(__file__).resolve().parents[2]
FRAME = box(-2500, -2500, 2500, 2500)


def parcels(year):
    data = json.loads((ROOT / f"research/{year}.geojson").read_text())
    for item in data["features"]:
        p = affine_transform(shape(item["geometry"]), [1, 0, 0, -1, -725000, 6176000])
        yield item["properties"], p.buffer(0)


def ring_at(rings, x, z):
    p = next(g for g in rings if g.contains(Point(x, z)))
    return p.simplify(0.45)


def strip(points, half_width):
    return LineString(points).buffer(half_width, cap_style="flat", join_style="mitre")


# Slotsholmen, the old Gammelholm yard, Nyhavn and Toldboden.
# Hand trace of the harbour-side 1806 parcel boundary, including the long
# timber sheds off Børsen. The passage through Tøjhuset is still open.
quay = [
    (-2500, 1130),
    (-2220, 1050),
    (-1990, 952),
    (-1830, 933),
    (-1710, 895),
    (-1620, 902),
    (-1480, 847),
    (-1210, 837),
    (-977, 765),
    (-890, 745),
    (-814, 756),
    (-773, 816),
    (-759, 828),
    (-715, 816),
    (-706, 829),
    (-659, 865),
    (-609, 871),
    (-512, 847),
    (-328, 740),
    (-173, 688),
    (-94, 720),
    (-5, 721),
    (42, 671),
    (48, 668),
    (62, 545),
    (-62, 386),
    (-41, 370),
    (76, 526),
    (128, 483),
    (224, 440),
    (169, 366),
    (160, 366),
    (117, 308),
    (182, 261),
    (227, 324),
    (180, 360),
    (240, 435),
    (477, 326),
    (493, 300),
    (464, 301),
    (341, 251),
    (349, 232),
    (501, 286),
    # End the quay just past Strand 70, where the 1806 public strip
    # crosses the harbour as Knippelsbro. See src/knippelsbro.md.
    (511.58, 256.55),
    (515.4, 257.75),
    (518.95, 245.97),
    # Keep the Børsgraven ferry steps and the last timber berths.
    (514.75, 245.97),
    (514.75, 236),
    (502, 235),
    (502, 240.33),
    (423, 214),
    (428, 198),
    (416, 194),
    (411, 208),
    (304, 169),
    (310, 152),
    (237, 99),
    (247, 91),
    (253, 89),
    (257, 92),
    (267, 86),
    (300, 112),
    (351, 141),
    (378, 59),
    (390, 61),
    (393, 73),
    (382, 148),
    (459, 152),
    (468, 152),
    (467, 148),
    (484, 148),
    (486, 163),
    (491, 164),
    (495, 160),
    (490, 157),
    (490, 147),
    (499, 145),
    (524, 154),
    (530, 152),
    (535, 157),
    (543, 152),
    (542, 148),
    (551, 149),
    (551, 161),
    (641, 100),
    (636, 88),
    (635, 74),
    (619, 43),
    (606, 47),
    (582, -11),
    (616, -25),
    (638, 32),
    (631, 38),
    (648, 70),
    (652, 71),
    (662, 85),
    (703, 69),
    (699, 64),
    (710, 60),
    (749, 28),
    (741, 16),
    (745, 15),
    (750, 18),
    (757, 15),
    (754, 7),
    (758, 5),
    (767, 13),
    (794, -14),
    (771, -33),
    (777, -39),
    (781, -37),
    (871, -125),
    (876, -133),
    (871, -135),
    (877, -142),
    (885, -139),
    (925, -183),
    (929, -193),
    (552, -348),
    (562, -377),
    (940, -222),
    (952, -252),
    (950, -323),
    (979, -397),
    (902, -428),
    (1001, -676),
    (1060, -653),
    (1066, -673),
    (1006, -697),
    (1094, -910),
    (1233, -1259),
    (1274, -1271),
    (1278, -1272),
    (1280, -1266),
    (1307, -1273),
    (1306, -1278),
    (1316, -1287),
    (1318, -1276),
    (1332, -1279),
    (1331, -1272),
    (1338, -1270),
    (1334, -1249),
    (1340, -1248),
    (1340, -1302),
    (1324, -1308),
    (1288, -1321),
    (1259, -1480),
    (1239, -1723),
    (1190, -1887),
    (1072, -2005),
    (915, -2094),
    (834, -2143),
    (633, -2237),
    (502, -2327),
    (401, -2438),
    (380, -2500),
]

# The rampart faces come from the outer cadastral rings. The south-west
# shallows, Amager meadows and the northern coast follow the Udenbys,
# Grund paa Amager and Forstad sheets at lower precision.
west = [
    (-94, 720),
    (-84, 707),
    (-112, 639),
    (-97, 591),
    (-113, 576),
    (-199, 517),
    (-243, 545),
    (-336, 539),
    (-371, 467),
    (-358, 427),
    (-365, 414),
    (-442, 360),
    (-484, 383),
    (-577, 380),
    (-615, 287),
    (-602, 246),
    (-666, 203),
    (-708, 226),
    (-820, 199),
    (-824, 187),
    (-805, 84),
    (-782, 60),
    (-828, -13),
    (-872, -3),
    (-920, -31),
    (-985, -92),
    (-875, -179),
    (-867, -181),
    (-843, -170),
    (-827, -174),
    (-789, -228),
    (-820, -279),
    (-828, -396),
    (-716, -421),
    (-678, -411),
    (-631, -478),
    (-653, -510),
    (-677, -623),
    (-673, -632),
    (-570, -637),
    (-529, -629),
    (-465, -712),
    (-485, -752),
    (-494, -849),
    (-351, -874),
    (-296, -945),
    (-310, -977),
    (-319, -1081),
    (-185, -1097),
    (-133, -1156),
    (-135, -1288),
    (1, -1296),
    (55, -1346),
    (72, -1482),
    (209, -1465),
    (274, -1499),
    (322, -1622),
    (410, -1599),
    (436, -1577),
    (472, -1587),
    (492, -1599),
    (517, -1546),
    (544, -1545),
    (680, -1461),
    (669, -1418),
    (669, -1394),
    (686, -1381),
    (743, -1378),
    (769, -1193),
    (783, -1179),
    (817, -1181),
    (953, -1301),
    (1003, -1275),
    (1026, -1282),
    (1062, -1362),
]
east = [
    (1792, -1126),
    (1813, -1132),
    (1803, -1189),
    (1853, -1202),
    (1933, -1180),
    (1918, -1096),
    (1875, -1061),
    (1918, -938),
    (1976, -930),
    (2050, -873),
    (2014, -788),
    (1964, -758),
    (1981, -635),
    (2035, -618),
    (2091, -549),
    (2035, -478),
    (1980, -459),
    (1967, -331),
    (2018, -303),
    (2056, -223),
    (1991, -168),
    (1930, -167),
    (1888, -45),
    (1930, -4),
    (1950, 79),
    (1873, 115),
    (1808, 101),
    (1732, 207),
    (1764, 259),
    (1758, 340),
    (1677, 352),
    (1626, 323),
    (1521, 409),
    (1539, 470),
    (1511, 547),
    (1429, 526),
    (1389, 481),
    (1266, 524),
    (1264, 577),
    (1197, 651),
    (1084, 677),
    (1046, 674),
    (998, 735),
    (1018, 781),
    (992, 879),
    (903, 860),
    (870, 807),
    (794, 834),
    (786, 905),
    (731, 963),
    (660, 920),
    (639, 860),
    (628, 853),
    (567, 848),
    (557, 853),
    (530, 912),
    (458, 950),
    (401, 885),
    (391, 826),
    (382, 817),
    (319, 802),
    (306, 805),
    (261, 863),
    (191, 886),
    (165, 818),
    (180, 735),
]
# The outside of Christianshavn and the quays, down the side canal and
# back along Overgaden. No present-day south harbour or Islands Brygge.
christianshavn = east + [
    (207, 699),
    (261, 642),
    (275, 651),
    (298, 619),
    (286, 605),
    (333, 559),
    (350, 545),
    (473, 646),
    (487, 634),
    (355, 536),
    (401, 493),
    (397, 487),
    (479, 422),
    (485, 433),
    (469, 451),
    (466, 464),
    (485, 488),
    (472, 505),
    (510, 535),
    (515, 543),
    (559, 458),
    (503, 410),
    (571, 348),
    (578.29, 330.99),
    (597.77, 286.73),
    (600.92, 273.87),
    (671, 215),
    (679, 222),
    (659, 241),
    (726, 297),
    (757, 259),
    (687, 201),
    (719, 157),
    (736, 140),
    (754, 139),
    (821, 101),
    (874, 163),
    (889, 149),
    (842, 90),
    (851, 82),
    (865, 98),
    (876, 88),
    (863, 70),
    (875, 61),
    (895, 80),
    (905, 71),
    (887, 50),
    (899, 41),
    (948, 94),
    (999, 57),
    (952, -1),
    (1010, -46),
    (1076, 26),
    (1147, -27),
    (1079, -103),
    (1096, -117),
    (1148, -68),
    (1168, -95),
    (1116, -130),
    (1132, -143),
    (1240, -88),
    (985, 262),
    (894, 155),
    (878, 167),
    (973, 280),
    (962, 303),
    (880, 399),
    (880, 409),
    (885, 415),
    (896, 414),
    (1082, 195),
    (1114, 152),
    (1180, 184),
    (1196, 163),
    (1204, 168),
    (1215, 156),
    (1176, 127),
    (1175, 105),
    (1156, 96),
    (1190, 52),
    (1255, 98),
    (1293, 46),
    (1297, 31),
    (1237, -12),
    (1275, -61),
    (1387, -2),
    (1342, 71),
    (1357, 81),
    (1350, 96),
    (1289, 200),
    (1269, 195),
    (1218, 160),
    (1210, 172),
    (1259, 210),
    (1240, 244),
    (1247, 253),
    (1469, 381),
    (1653, 235),
    (1819, 3),
    (1905, -246),
    (1930, -392),
    (1943, -538),
    (1910, -823),
    (1882, -927),
    (1815, -1123),
    (1794, -1120),
]
amager = [
    (109, 2500),
    (165, 2310),
    (192, 2130),
    (163, 1970),
    (208, 1835),
    (206, 1670),
    (232, 1537),
    (252, 1376),
    (221, 1204),
    (252, 1058),
    (314, 958),
    (419, 972),
    (562, 1014),
    (834, 1029),
    (1074, 991),
    (1091, 884),
    (1084, 812),
    (1119, 770),
    (1183, 780),
    (1229, 740),
    (1307, 729),
    (1512, 676),
    (1709, 552),
    (1860, 496),
    (1955, 463),
    (2140, 393),
    (2265, 414),
    (2380, 566),
    (2422, 774),
    (2500, 824),
    (2500, 2500),
]

# Street-to-street axes and approximate deck widths in metres. Only two
# Christianshavn crossings appear on the 1841 Christianshavns quarter plan.
bridges = [
    # The projecting sills on the two banks face each other. Check the
    # angle across them against Neubourg’s summer 1840 view from Hotel Royal.
    (59.14, -30, 67.23, 13, 7.72),  # Højbro
    (217, 107, 249, 67, 9),  # Holmens Bro
    (-191, 237, -151, 207, 9),  # Stormbroen
    # Centre Marmorbroen between the landings of Strand 89 on the 1860 survey.
    (-126.185, 315.048, -94.142, 291.865, 15.1),  # Marmorbroen
    (-74, 388, -36, 359, 9),  # Prinsens Bro
    (380, 56, 397, 60, 6),  # Holmens Kanal
    (513.04, 251.26, 610, 286.65, 7.53),  # Knippelsbro
    (35, 662, 195, 741, 6),  # Langebro
    (863, 397, 894, 423, 7),  # Sankt Annæ Gade
    (775, 504, 811, 532, 10),  # Torvegade
    (869, 167, 888, 152, 5),  # side canal by Strandgade
    (1287, -209, 1339, -187, 5),  # Christiansholm to Arsenaløen
    (1390, -251, 1406, -292, 6),  # Arsenaløen to Frederiksholm
    (1522, -645, 1472, -666, 5),  # Ankerøen
    (1597, -749, 1618, -814, 6),  # Nyholm
    (602, -181, 574, -165, 5),  # yard
    (692.44, 53.42, 704.14, 47.41, 3.8),  # South footbridge across Banegraven
]
# Christiansholm still had only the Arsenal bridge in 1840. Keep the
# other bridge heads named so changes along the harbour cannot move
# the gates, drawbridges or the mounted route.
gates = dict(
    kings=(968, -1498, 994, -1375, 7),
    norway=(1001, -1683, 1003.25, -1857, 5),
    west=(-781, 75, -889, 138, 11),
    north=(-483, -641, -570, -718, 10),
    east=(487, -1550, 445, -1693, 10),
    amager=(1009, 697, 1068.5, 746, 9),
)


# Holmen. Frederiksholm and Ankerøen are taken from the early layer,
# Arsenaløen from the later one. Their sizes on the Ny-Holm sheet explain
# why neither cadastral year works for all three.
lots = list(parcels(1806))
public = next(p for t, p in lots if t["KVARTER"] is None)
later_public = next(p for t, p in parcels(1860) if t["KVARTER"] is None)
nyholm = Polygon(
    [
        (1613, -1369),
        (1679, -1402),
        (1747, -1414),
        (1800, -1221),
        (1796, -1212),
        (1769, -1206),
        (1794, -1120),
        (1879, -818),
        (1672, -791),
        (1614, -798),
        (1586, -807),
        (1636, -936),
        (1628, -940),
        (1636, -959),
        (1644, -956),
        (1653, -978),
        (1653, -988),
        (1659, -994),
        (1659, -1002),
        (1652, -1007),
        (1648, -1074),
        (1616, -1072),
        (1614, -1084),
        (1653, -1086),
        (1653, -1108),
        (1611, -1108),
        (1611, -1119),
        (1662, -1120),
        (1663, -1145),
        (1604, -1145),
        (1604, -1160),
        (1647, -1171),
        (1644, -1202),
        (1638, -1202),
        (1632, -1324),
        (1628, -1325),
        (1628, -1337),
        (1617, -1351),
    ]
)
holmen = union_all(
    [
        nyholm,
        ring_at(get_parts(public), 1490, -670),
        ring_at(get_parts(public), 1520, -535),
        # The long narrow harbour line in the cadastre is not a land bridge.
        ring_at(get_parts(later_public), 1490, -105)
        .buffer(-4)
        .buffer(4, join_style="mitre"),
    ]
)
# The first and last points of each of the inner canals are separated
# by narrow strips for bridge decks in the survey. Join the water below.
survey = max(
    get_parts(union_all([p for _, p in lots]).buffer(0.1).buffer(-0.1)),
    key=lambda p: p.area,
)
gaps = [Polygon(r) for r in survey.interiors]
canals = [
    ring_at(gaps, x, z)
    for x, z in [
        (134, 22),
        (-97, 108),
        (-79, 341),
        (-139, 262),  # the palace
        (458, -99),
        (614, -124),
        (772, -104),  # Gammelholm
        (836, 467),  # Christianshavn
        # The two unnumbered enclosures inside the east bastions are
        # powder magazines on Sterm’s 1841 Nyholm sheet.
    ]
] + [
    Polygon([(53, -23), (66, -24), (74, 5), (62, 8)]),
    Polygon([(221, 90), (240, 82), (254, 98), (241, 102)]),
    Polygon([(-188, 217), (-162, 200), (-145, 226), (-169, 241)]),
    strip([(-119, 287), (-94, 320)], 13),
    strip([(-62, 362), (-40, 391)], 13),
    strip([(389, 47), (384, 69)], 6),
    strip([(869, 431), (898, 396)], 11),
    Polygon([(581, 750), (598, 765), (810, 516), (787, 500)]),
    strip([(871, 143), (899, 174)], 10),
]
outside = Polygon(quay + [(2500, -2500), (2500, 2500), (-2500, 2500)])
inner_sea = outside.difference(
    union_all([Polygon(amager), Polygon(christianshavn), holmen])
)

# The five points of Kastellet are not part of the cadastral coverage.
# Trace from the 1839 plan, with a separate outer ditch. The grassy rampart
# crests are set back from the toes, leaving open cuts at the four gates.
kastel = Polygon(
    [
        (657, -1614),
        (765, -1691),
        (807, -1682),
        (833, -1733),
        (814, -1754),
        (820, -1874),
        (973, -1772),
        (981, -1737),
        (1029, -1736),
        (1039, -1774),
        (1150, -1785),
        (1108, -1647),
        (1077, -1633),
        (1097, -1560),
        (1138, -1554),
        (1181, -1420),
        (1041, -1414),
        (1016, -1455),
        (945, -1440),
        (950, -1395),
        (847, -1342),
        (804, -1452),
        (824, -1478),
        (801, -1519),
        (764, -1521),
    ]
)
western_bank = Polygon(
    west
    + [
        (1100, -1270),
        (1233, -1259),
        (900, -476),
        (700, -330),
        (375, -50),
        (42, 671),
        (-5, 721),
    ]
)
bank_east = Polygon(christianshavn)
moat = western_bank.buffer(66, join_style="mitre").difference(western_bank)
# Stop at the ends of the wall, clear of the town shoreline.
moat = moat.intersection(
    Polygon(
        west + [(1080, -1560), (571, -1900), (-1360, -1298), (-1471, 659), (-320, 952)]
    ).buffer(0)
)
# Join the two ditches outside the citadel and keep the island whole.
moat = (
    moat.union(kastel.buffer(40, join_style="mitre"))
    .union(
        Polygon(
            [
                (598, -1590),
                (780, -1664),
                (1052, -1514),
                (1039, -1330),
                (937, -1310),
                (797, -1192),
                (762, -1346),
                (722, -1434),
            ]
        )
    )
    .difference(kastel)
    .difference(western_bank)
)

# Eastern embankment and the small detached works in the southern moat.
outworks = [
    [
        (1914, -1151),
        (2077, -1182),
        (2124, -1175),
        (2190, -950),
        (2225, -738),
        (2267, -717),
        (2241, -623),
        (2236, -406),
        (2272, -375),
        (2239, -343),
        (2149, -71),
        (2128, -79),
        (2212, -341),
        (2199, -372),
        (2225, -391),
        (2215, -675),
        (2198, -706),
        (2159, -950),
        (2090, -1157),
    ],
    [(1336, 587), (1374, 552), (1431, 581), (1446, 618), (1370, 645)],
    [(-539, 444), (-472, 415), (-450, 464), (-478, 510), (-530, 486)],
    [(-305, 601), (-240, 573), (-208, 608), (-255, 634)],
]

moat = moat.union(strip([(1204, -1407), (1241, -1407), (1295, -1366)], 10))
for island in outworks[-2:]:
    moat = moat.union(Polygon(island).buffer(19, join_style="mitre"))
# The 1841 Udenbys sheet shows three long lakes separated by old roads.
lakes = [
    [
        (-1515, 428),
        (-1370, 368),
        (-1270, -147),
        (-1310, -415),
        (-1516, -401),
        (-1471, -96),
        (-1545, 375),
    ],
    [(-1283, -423), (-1021, -861), (-870, -849), (-1167, -345)],
    [
        (-1007, -881),
        (-843, -887),
        (-568, -1184),
        (-267, -1574),
        (-127, -1804),
        (9, -2020),
        (-147, -2145),
        (-346, -1797),
        (-535, -1544),
        (-761, -1239),
    ],
]

# Rosenborg paths traced from the 1839 plate, including the two circular
# walks. Keep the Exerceerplads north-west of the castle clear of trees.
parks = [
    p
    for t, p in lots
    if (t["KVARTER"], t["MATRIKEL"]) in [("Sankt Annæ Vester", 496), ("Øster", 272)]
]
paths = [
    [
        (-250, -736),
        (-212, -725),
        (-110, -701),
        (-73, -693),
        (-25, -663),
        (9, -647),
        (41, -640),
        (97, -607),
        (102, -572),
    ],
    [
        (-133, -1056),
        (-83, -1022),
        (-17, -969),
        (-8, -951),
        (9, -930),
        (30, -917),
        (34, -876),
    ],
    [(-149, -661), (79, -999)],
    [(-51, -616), (120, -943)],
    [
        (-123, -692),
        (-158, -722),
        (-164, -734),
        (-155, -753),
        (-124, -786),
        (-109, -815),
        (-84, -836),
        (-62, -874),
        (-32, -901),
        (-13, -934),
        (-13, -962),
    ],
    [(-183, -817), (-147, -796), (-123, -791)],
    [(-115, -925), (-92, -899), (-53, -868), (-26, -841), (-5, -841), (19, -854)],
    [
        (-74, -700),
        (-61, -704),
        (-40, -730),
        (-33, -750),
        (-25, -782),
        (-14, -796),
        (12, -818),
        (29, -844),
    ],
    [(40, -872), (66, -903), (81, -934), (98, -954)],
    [
        (39, -852),
        (42, -817),
        (39, -798),
        (68, -765),
        (84, -743),
        (131, -699),
        (146, -685),
    ],
    [
        (7, -650),
        (31, -654),
        (45, -672),
        (46, -702),
        (53, -724),
        (79, -741),
        (84, -776),
        (96, -788),
        (122, -796),
        (136, -816),
        (143, -846),
        (168, -870),
        (175, -892),
    ],
    [
        (91, -605),
        (98, -624),
        (116, -643),
        (123, -675),
        (139, -693),
        (142, -725),
        (165, -757),
        (180, -806),
        (201, -852),
        (195, -868),
        (170, -894),
        (78, -970),
        (61, -968),
    ],
    [(230, -841), (183, -889), (76, -978), (-5, -1068), (-74, -1107)],
    [(538, -322), (594, -243), (723, -185)],
    [(636, -284), (613, -243), (559, -220)],
]
parade = Polygon([(-381, -771), (-144, -1060), (-16, -971), (-229, -722)])
walks = union_all(
    [
        parade,
        Point(33, -860).buffer(19).difference(Point(33, -860).buffer(12)),
        Point(68, -698).buffer(20).difference(Point(68, -698).buffer(15)),
        *[strip(p, 2.4) for p in paths],
    ]
)
garden = union_all(parks).buffer(-4).difference(walks)
# Keep the general landscape mesh independent of the detailed portals at
# Kastellet. Its replacement earthwork uses the surveyed axes above.
cuts = [(924, -1433, 947, -1287, 7), (970, -1761, 932, -1867, 5), gates['west'], gates['north'], gates['east'], gates['amager']]
gate_paths = union_all(
    [strip([(x, z), (u, v)], w + 5) for x, z, u, v, w in cuts]
)
ridges = []
for bank, outline in [
    (western_bank, west),
    (bank_east, east),
    (kastel, kastel.exterior.coords),
]:
    crest = bank.buffer(-17, join_style="mitre").boundary.intersection(
        strip(outline, 23)
    )
    for part in get_parts(crest.difference(gate_paths)):
        if part.length > 10:
            ridges.append(part.simplify(1.5))
ridge_lawns = union_all([strip(s.coords, 23) for s in ridges]).difference(gate_paths)
# Avoid generating land over a new cut through the ramparts.
water = union_all([inner_sea, moat, *canals, *map(Polygon, lakes)])
# Quays are omitted on many waterfront parcels. Leave narrow strips for
# access and trim off any sub-metre discrepancies at the buildings.
quays = [
    p.buffer(
        6
        if (t["KVARTER"], t["MATRIKEL"])
        in [
            ("Christianshavns Kvarter", 32),
            ("Christianshavns Kvarter", 33),
            ("Christianshavns Kvarter", 34),
            ("Øster", 266),
        ]
        else 0.95,
        join_style="mitre",
    )
    for t, p in lots
    if t["KVARTER"] and p.distance(water) < 6
]
water = water.difference(union_all(quays + list(map(Polygon, outworks))))


# The approaches to Sjællands Ravelin meet at an angle on Sterm’s 1841
# plate. Fit its shoulders between the existing banks. Append the outer
# span after identifying the gate axes above.
ravelin = [(983.45, -1397.18), (973.63, -1376.45), (1024.05, -1323.38),
           (1041.75, -1380.71), (994.12, -1399.99)]
# Sterm’s 1839 plan shows the second northern bridge crossing obliquely
# from Norges Ravelin. Keep its axis on the Kastelsvej carriageway. The
# two ends of this outline join the existing moat between the old cuts.
norges = [
    (1060.96, -1816.37), (1068, -1838), (1059, -1861), (1041, -1902),
    (1030, -1911), (1007, -1906), (979, -1897), (960, -1890),
    (938, -1892), (890, -1906), (858, -1917), (860, -1906),
    (872, -1896), (904, -1878), (944, -1861), (966, -1864),
    (980, -1879), (998, -1876), (1023.2, -1880.8), (1034, -1869),
    (1045, -1837), (1007.39, -1811.06),
]
# Sterm's 1839 and 1843 plans put two detached works in Stadsgraven.
# The road bends on the western one. Fit it to the compressed ditch
# without moving the gate, the mill bastions or the Amager roads.
amager_ravelin = [
    (1087.52, 720.21), (1062.69, 741.22), (1047.83, 765.25),
    (1052.87, 773.29), (1103.91, 764.8), (1105.13, 733.42),
]
channel = water.difference(Polygon(ravelin)).union(Polygon(norges))
channel = channel.difference(Polygon(amager_ravelin))
gates['kingsOuter'] = (1014.46, -1365.25, 1015.32, -1252.7, 7)
gates['norwayOuter'] = (1025, -1871, 973, -1936, 6.32)
# Only the inner span cuts the gate. The angled outer crossing lands
# on the unbroken earth of the Amager bank, well away from that axis.
gates['amagerOuter'] = (1078.39, 758.03, 1091.55, 820.69, 9)


# Short projecting ends keep the handrails from blocking the streets.
def deck(axis, apron=3.5):
    x, z, u, v, width = axis
    line = LineString([(x, z), (u, v)])
    crossing = line.intersection(channel)
    assert crossing.geom_type == "LineString" and crossing.length > 3, axis
    start, stop = [line.project(Point(q)) for q in crossing.coords]
    assert 0 < start < stop < line.length, axis
    a = line.interpolate(max(0, start - 3.5))
    b = line.interpolate(min(line.length, stop + apron))
    return [round(n, 2) for n in (a.x, a.y, b.x, b.y, width)]


# The angled Amager landing needs the extra length for both outer corners
# to reach dry ground. Leave the other bridge heads in place.
bridge_heads = {name: i for i, name in enumerate(gates, start=len(bridges))}
bridges = [deck(axis) for axis in bridges] + [
    deck(axis, 4.9 if name == 'amagerOuter' else 3.5) for name, axis in gates.items()
]

fields = FRAME.difference(
    union_all([western_bank, bank_east, holmen, kastel, gate_paths])
)
# Keep built districts on the street material including the right side
# of the palace canal, where the inland frame is a coarse diagonal.
fields = fields.difference(
    Polygon([(-81, 666), (248, 456), (910, 118), (1261, -1275), (483, -840), (-570, 5)])
)
# Main road approaches in the 1841 Forstad plates. A narrow causeway
# separates the long lakes at the approach to Nørreport.
roads = [
    [
        (-862, 121),
        (-932, 159),
        (-1109, 221),
        (-1270, 339),
        (-1445, 445),
        (-1610, 526),
        (-1871, 581),
        (-2067, 627),
        (-2510, 674),
    ],
    [
        (-540, -691),
        (-628, -773),
        (-768, -858),
        (-896, -867),
        (-1015, -870),
        (-1276, -1102),
        (-1456, -1262),
        (-1723, -1612),
        (-2360, -2510),
    ],
    [
        (455, -1660),
        (420, -1779),
        (325, -1813),
        (150, -1940),
        (42, -2037),
        (-135, -2174),
        (-340, -2370),
        (-394, -2510),
    ],
    [(1094, 765), (1170, 829), (1280, 899), (1356, 1160), (1582, 1630), (1934, 2510)],
    [(1168, 831), (1350, 801), (1561, 667), (1897, 502), (2160, 543), (2358, 665)],
]
green = union_all([garden, ridge_lawns, fields]).difference(water)
green = green.difference(union_all([strip(r, 6) for r in roads]))


def pieces(g):
    """Split at islands to emit simple rings with exactly shared cut edges."""
    for poly in get_parts(g):
        if poly.geom_type != "Polygon" or poly.area < 2:
            continue
        if poly.interiors:
            hole = max(map(Polygon, poly.interiors), key=lambda r: r.area)
            # Keep the cut through Slotsholmen at the Børsgrav moorings.
            # Moving it changes every quay on this line across the city.
            cut = Point(100, 264.905)
            y = cut.y if hole.contains(cut) else hole.representative_point().y
            yield from pieces(split(poly, LineString([(-3000, y), (3000, y)])))
        else:
            yield poly


def coords(seq):
    return [[round(x, 2), round(z, 2)] for x, z in seq]


def surfaces(g):
    result = []
    for p in pieces(set_precision(g.simplify(0.12), 0.01)):
        r = coords(list(p.exterior.coords)[:-1])
        assert Polygon(r).is_valid, "An output ring self-intersects"
        result.append(r)
    return result


def water_rings():
    # Carve only these ditches. Re-splitting every water polygon at the
    # ravelin latitude would change distant quays and their cut edges.
    rings = surfaces(water)
    for outline, path in [
        (ravelin, [(1016, -1455), ravelin[-1], ravelin[2], (1026, -1282)]),
        (amager_ravelin, [(1046, 674), amager_ravelin[0], amager_ravelin[4], (1084, 812)]),
    ]:
        island = Polygon(outline)
        i = next(i for i, ring in enumerate(rings) if Polygon(ring).contains(island))
        a, b = split(Polygon(rings[i]).difference(island), LineString(path)).geoms
        assert a.is_valid and b.is_valid and not a.interiors and not b.interiors
        rings[i] = coords(list(a.exterior.coords)[:-1])
        rings.append(coords(list(b.exterior.coords)[:-1]))
    # The outer channel joins the northern ditch at a mapped corner.
    start = list(norges[-1])
    shore = next(ring for ring in rings if start in ring)
    i = shore.index(start)
    shore[i:i] = coords(norges[:-1])
    assert Polygon(shore).is_valid
    return rings


def check_walk(g):
    walk = json.loads((ROOT / "walk.geojson").read_text())
    project = Transformer.from_crs(4326, 25832, always_xy=True)
    route = LineString(
        [
            (x - 725000, 6176000 - y)
            for x, y in (
                project.transform(*pt)
                for pt in walk["features"][0]["geometry"]["coordinates"]
            )
        ]
    )
    assert route.disjoint(g), "The route crosses water"
    print(f"Minimum route clearance from water: {route.distance(g):.1f} m")


if __name__ == "__main__":
    data = dict(
        water=water_rings(),
        green=surfaces(green),
        bridges=bridges,
        bridgeHeads=bridge_heads,
        ravelin=ravelin,
        amagerRavelin=amager_ravelin,
        easternRavelin=outworks[1],
        ridges=[coords(r.coords) for r in ridges],
    )
    check_walk(union_all(list(map(Polygon, data["water"]))))
    (ROOT / "city/data/waters.json").write_text(
        json.dumps(data, separators=(",", ":")) + "\n"
    )
    print({k: len(v) for k, v in data.items()})
