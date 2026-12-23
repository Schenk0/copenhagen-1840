"""Estimate street houses and large yard wings inside the 1806 property lines."""

from pathlib import Path
from estates import survey
import math, json, random
import shapely as s
from shapely.geometry import shape, Point, Polygon
from shapely.affinity import affine_transform

root = Path(__file__).resolve().parents[1]
src = json.loads((root.parent / "research/1806.geojson").read_text())
plots = []
for f in src["features"]:
    p = f["properties"]
    if not p["KVARTER"]:
        continue
    local = affine_transform(shape(f["geometry"]), [1, 0, 0, -1, -725000, 6176000])
    for poly in s.get_parts(local.buffer(0)):
        if poly.area > 12:
            plots.append((f"{p['KVARTER']}:{p['MATRIKEL']}", poly))
tree = s.STRtree([p for k, p in plots])
rng = random.Random(18400610)


def outline(poly):
    ring = s.orient_polygons(poly.simplify(0.29)).exterior
    return [(round(x, 1), round(z, 1)) for x, z in list(ring.coords)[:-1]]


def edges(poly):
    points = outline(poly)
    for (x, z), (u, v) in zip(points, points[1:] + points[:1]):
        length = math.hypot(u - x, v - z)
        if length < 1.6:
            continue
        a, b = (u - x) / length, (v - z) / length
        outside = Point((x + u) / 2 + b * 1.1, (z + v) / 2 - a * 1.1)
        if len(tree.query(outside, predicate="within")) == 0:
            yield length, x, z, a, b


buildings = []
for name, poly in plots:
    if name in ["Øster:286", "Øster:272", "Sankt Annæ Vester:496"]:
        continue
    if name == "Strand:16":
        buildings.append(
            [
                name,
                [
                    [-92, 21.3],
                    [-93.5, 20.5],
                    [-101.3, 7.1],
                    [-90.8, 1.2],
                    [-82.4, 15.5],
                ],
            ]
        )
        buildings[-1][1] = buildings[-1][1][1:] + buildings[-1][1][:1]
        continue
    fronts = sorted(edges(poly), reverse=True)
    # Keep the short end of corner plots facing Faber's square.
    preferred = {
        "Frimands:99": (-218, -233),
        "Frimands:101": (-221, -193),
        "Frimands:111": (-161, -252),
        "Frimands:112": (-206, -261),
        "Frimands:114": (-175, -274),
    }
    if name in preferred:
        X, Z = preferred[name]
        fronts.sort(key=lambda f: math.hypot(X - f[1], Z - f[2]))
    if not fronts:
        continue
    remaining = poly
    longest = fronts[0][0]
    for i, (l, x, z, a, b) in enumerate(fronts):
        if i and (l < 5 or poly.area < 200 or l < longest * 0.17 or i > 6):
            break
        if poly.area > 18000 and i > 3:
            break
        depth = round(rng.uniform(9.8, 12.7), 1)
        if name == "Strand:16":
            depth = 12
        if poly.area > 7000:
            depth = 15

        def pos(t, d):
            return x + a * t - b * d, z + b * t + a * d

        # Extend onto neighbouring kinks so small bends don't split every facade.
        ext = 3 if poly.area > 2000 else 8
        strip = Polygon(
            [
                pos(t, d)
                for t, d in [(-ext, -1), (l + ext, -1), (l + ext, depth), (-ext, depth)]
            ]
        )
        for piece in s.get_parts(remaining.intersection(strip)):
            if (
                piece.area < max(14, min(46, poly.area * 0.09))
                or piece.geom_type != "Polygon"
            ):
                continue
            if piece.minimum_rotated_rectangle.area > piece.area * 2.35:
                continue
            pts = outline(piece)
            if len(pts) < 3:
                continue

            # Find this front again after clipping. Store its index for the roof axis.
            def score(k):
                u, v = pts[k]
                w, y = pts[(k + 1) % len(pts)]
                return ((w - u) * a + (y - v) * b) - 2 * abs((u - x) * b - (v - z) * a)

            front = max(range(len(pts)), key=score)
            if score(front) < 1.45:
                continue
            pts = pts[front:] + pts[:front]
            buildings.append([name, pts])
        remaining = remaining.difference(strip)
        if remaining.area < 32:
            break

# The longest-edge rule cuts short the returns of these three corner plots.
# Follow their full parcel edges along Løvstræde and Købmagergade instead.
for index,(name, outline_points) in enumerate(buildings):
    # Thiele raised both of these houses by two storeys in 1847. Split
    # the nine-bay side at the end of the house on Købmagergade.
    if name == 'Frimands:52':
        turn = (-98.9, -347.1)
        end = (-111.3, -329.2)
        joint = tuple(a + (b-a)*4/9 for a,b in zip(turn,end))
        back = (-115.45, -344.9)
        if outline_points[0][0] > -110:
            buildings[index] = [name,[joint,end,(-118.0,-333.9),(-123.0,-338.4),back]]
        else:
            buildings[index] = [name,[(-112.8,-354.3),turn,joint,back,(-117.5,-346.4)]]
    # The 1917 photographs show two baroque gables on the opposite
    # corner and its neighbour. The earlier lane wing is an inference.
    if name == 'Frimands:53':
        joint = (-86.9,-322.1)
        edge = (-99.3,-334.8)
        if outline_points[0][0] < -99:
            buildings[index] = [name,[(-111.8,-317.1),edge,(-91.0,-328.0),(-102.7,-310.2)]]
        else:
            buildings[index] = [name,[(-92.8,-344.0),(-77.2,-336.0),joint,(-91.0,-328.0),edge]]
    # The view along Klareboderne shows a single, eleven-bay mansion
    # and a long, lower return instead of two unrelated street fronts.
    if name == 'Rosenborg:7':
        flank = (-63.28,-357.69)
        inner = (-74.01,-363.09)
        if outline_points[0][0] > -60:
            buildings[index] = [name,[(-53.7,-371.5),flank,inner,(-62.9,-378.9)]]
        else:
            buildings[index] = [name,[(-69.8,-348.3),(-91.7,-358.9),(-86.5,-369.4),inner,flank]]
    if name == 'Frimands:129':
        buildings[index]=[name,[[-150.5,-262.8],[-141.9,-274.4],[-126.6,-262.0],[-136.2,-251.6]]]
    if name == 'Købmager:18':
        buildings[index]=[name,[[30.8,-230.4],[24.6,-242.9],[44.1,-253.8],[51,-239.1]]]
    if name == 'Købmager:40':
        buildings[index]=[name,[[-17.2,-310.2],[-25.9,-319.1],[-25.3,-322.2],[-10.0,-330.7],[-5.7,-322.8],[-3.5,-320.3],[-10.6,-316.5]]]

    # Keep the two runs of a corner house. On a bevel, the end of one
    # roof and the start of the return are both visible from the street.
    if name == 'Frimands:114':
        buildings[index]=[name,[[-175.5,-273.8],[-186.8,-268.9],[-188.7,-274.6],[-191.9,-278.1],[-182.0,-282.4],[-174.2,-275.7]]]
    if name == 'Frimands:99' and outline_points[0] == (-218.2, -233.2):
        buildings[index]=[name,[[-218.2,-233.2],[-212.4,-222.2],[-213.2,-219.3],[-221.3,-214.8],[-228.3,-228.0]]]
    if name == 'Frimands:119':
        # The four bays along Løvstræde belong to the five-bay corner
        # house. The remaining five bays formed the side wing of 1832–33.
        a, b, c, d = outline_points
        u = tuple(x + (y - x) * 4 / 9 for x, y in zip(b, a))
        v = tuple(x + (y - x) * 4 / 9 for x, y in zip(c, d))
        buildings[index] = [name, [b, c, v, u]]
        side_house = [name, [a, u, v, d]]
    if name == 'Frimands:101':
        buildings[index]=[name,[[-218.3,-196.3],[-214.3,-196.6],[-206.8,-187.8],[-208.2,-181.2],[-220.8,-193.7]]]


survey(root, buildings)
buildings.append(side_house)
(root / "data/plots.json").write_text(
    json.dumps(buildings, ensure_ascii=False, separators=(",", ":"))
)
print(len(buildings), "estimated building masses before landmark exclusions")

# Distinguish an exposed return on a corner house from a party wall.
# Sample along the outer face against the entire cadastral layer. A gap
# inside the same property is a yard, even if it is empty in our mesh.
def street_returns(outline_points):
    for i, (x, z) in enumerate(outline_points):
        if i == 0:
            continue
        u, v = outline_points[(i + 1) % len(outline_points)]
        length = math.hypot(u - x, v - z)
        if length < 1.48:
            continue
        a, b = (u - x) / length, (v - z) / length
        probes = [
            (x + (u - x) * t + b * d, z + (v - z) * t - a * d)
            for t in (0.18, 0.5, 0.82)
            for d in (0.55, 1.62)
        ]
        if len(tree.query(s.points(probes), predicate="within")[0]) < 2:
            yield i


returns = []
for i, (name, points) in enumerate(buildings):
    if ":" not in name:
        continue
    sides = list(street_returns(points))
    if name == "Frimands:114":
        sides = [4, 5]
    if sides:
        returns.append([i, *sides])
(root / "data/returns.json").write_text(json.dumps(returns, separators=(",", ":")))
