"""Measure cross sections through property boundaries and the street model, in metres."""

from pathlib import Path
from statistics import median
import json
import math

from shapely import LineString, Point, Polygon, union_all
from shapely.affinity import affine_transform
from shapely.geometry import shape

root = Path(__file__).resolve().parents[1]
street = LineString([(-156, -264), (-94, -350)])
area = street.buffer(125)


def parcels(year):
    data = json.loads((root.parent / f"research/{year}.geojson").read_text())
    for feature in data["features"]:
        if feature["properties"]["KVARTER"]:
            yield affine_transform(
                shape(feature["geometry"]), [1, 0, 0, -1, -725000, 6176000]
            )


def buildings():
    for _, polygon in json.loads((root / "data/plots.json").read_text()):
        yield Polygon(polygon)
    for a, b, setback in json.loads((root / "data/passages.json").read_text()):
        # Use the recessed gate line including the opening between the piers.
        d = math.dist(a, b)
        dx, dz = (a[1] - b[1]) / d, (b[0] - a[0]) / d
        front = [(x + dx * setback, z + dz * setback) for x, z in (a, b)]
        rear = [(x + dx * 0.4, z + dz * 0.4) for x, z in front]
        yield Polygon(front + rear[::-1])
        for end, corner in zip([a, b], front):
            yield LineString([end, corner]).buffer(0.115)


def mass(shapes):
    nearby = [p.buffer(0) for p in shapes if p.intersects(area)]
    return union_all(nearby)


def width(mass, point, heading):
    dx, dz = heading
    scale = 125 / math.hypot(dx, dz)
    line = LineString(
        [(point.x + dz * s, point.y - dx * s) for s in (-scale, scale)]
    )
    cut = line.difference(mass)
    return next(
        part.length for part in getattr(cut, "geoms", [cut]) if part.distance(point) < 0.001
    )


layers = [mass(parcels(1806)), mass(parcels(1860)), mass(buildings())]
direction = (62, -86)
cuts = [
    [width(layer, street.interpolate(i), direction) for layer in layers]
    for i in range(2, 105)
]
print("Metres in the 1806 layer, the 1860 layer and the model frontage lines")
for name, values in [
    ("Ulfeldts Plads", [width(p, Point(-202, -231), (0.47, -0.88)) for p in layers]),
    ("Brewery", [width(p, Point(-119, -314), direction) for p in layers]),
    ("Løvstræde median", list(map(median, zip(*cuts)))),
]:
    print(name, *(round(x, 2) for x in values))
# Exclude the two junctions. Allow for the setback plus rounding of the mesh.
for i, (old, _, model) in enumerate(cuts, start=2):
    if 10 <= i <= 95 and model - old > 1.6:
        raise ValueError(f"Possible missing frontage at {i} m along Løvstræde")
