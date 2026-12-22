"""Street rows and public estates missing from the named parcel layer.

Each axis is a frontage in the local 1841 Sterm image frame, here scaled
to 1130 pixels wide. Depth, separation and division into houses are estimates.
"""

import math
import json
import shapely as s
from shapely.geometry import Polygon, LineString


def survey(root, buildings):
    sites = json.loads((root / "data/landmarks.json").read_text())
    omitted = {k for site in sites for k in site["omit"]}
    land = json.loads((root / "data/waters.json").read_text())
    exclude = [Polygon(p).buffer(0.4) for k, p in buildings if k not in omitted]
    exclude += [Polygon(p).buffer(0.6) for site in sites for p in site["footprints"]]
    exclude += [Polygon(p).buffer(0.6) for p in land["water"]]
    exclude += [
        LineString([(x, z), (u, v)]).buffer(w / 2 + 1)
        for x, z, u, v, w in land["bridges"]
    ]
    lookup = s.STRtree(exclude)
    placed = []

    def row(area, start, end, width, division=1000):
        ax, az = transform(*start)
        bx, bz = transform(*end)
        length = math.hypot(ax - bx, az - bz)
        dx, dz = (bx - ax) / length, (bz - az) / length

        def pos(t, n):
            return round(ax + dx * t - dz * n, 1), round(az + dz * t + dx * n, 1)

        n = max(1, round(length / division))
        for i in range(n):
            l, r = length * i / n, length * (i + 1) / n
            p = [
                pos(l, -width / 2),
                pos(r, -width / 2),
                pos(r, width / 2),
                pos(l, width / 2),
            ]
            block = Polygon(p)
            if lookup.query(block, predicate="intersects").size or any(
                block.intersection(q).area > 1 for q in placed if block.intersects(q)
            ):
                continue
            placed.append(block)
            buildings.append([area, p])

    # St. Annæ Vester. The diagonal road crosses the narrow terraces.
    def transform(x, y):
        return 248 + 0.566 * (x - 370) + 1.373 * (y - 370), -952 - 1.355 * (
            x - 370
        ) + 0.575 * (y - 370)

    for x in range(433, 698, 25):
        left = 300 + max(0, x - 655) * 0.7
        right = min(498, 496 - max(0, x - 658) * 0.79)
        road = 437 - (x - 433) * 0.43
        if x < 657:
            for t in (x, x + 11):
                row("Nyboder", (t, left), (t, road - 6), 10, 16)
                row("Nyboder", (t, road + 6), (t, right), 10, 16)
        else:
            for t in (x, x + 11):
                row("Nyboder", (t, left), (t, right), 10, 16)
    for x in range(465, 626, 25):
        for t in (x, x + 11):
            row(
                "Nyboder", (t, 509), (t, min(575, 575 - max(0, t - 581) * 0.82)), 10, 16
            )
    for i in range(4):
        row("Nyboder", (718, 371 + 17 * i), (724 + 13 * i, 364 + 6 * i), 9, 15)
    for i in range(4):
        for x, y in [(859, 605), (938, 564)]:
            row(
                "Kastellet",
                (x + i * 7, y + i * 18),
                (x + 40 + i * 7, y - 17 + i * 18),
                12,
            )
    row("Kastellet", (850, 592), (879, 578), 15)
    row("Kastellet", (919, 554), (953, 539), 15)

    # Ny-Holm. Preserve the open work yards between the long sheds.
    def transform(x, y):
        return 1371 + 0.705 * (x - 456) + 1.69 * (y - 316), -296 - 1.69 * (
            x - 456
        ) + 0.705 * (y - 316)

    for x, y, u, v, w in [
        (360, 227, 430, 227, 14),
        (357, 234, 357, 280, 14),
        (358, 328, 425, 328, 12),
        (365, 339, 365, 353, 10),
        (425, 339, 425, 353, 10),
        (474, 332, 498, 332, 19),
        (511, 327, 586, 327, 12),
        (606, 327, 680, 327, 12),
        (699, 355, 719, 355, 11),
        (467, 402, 467, 414, 13),
        (464, 500, 499, 504, 12),
        (466, 512, 499, 515, 11),
        (726, 418, 726, 444, 14),
        (779, 329, 812, 391, 11),
        (790, 329, 821, 388, 10),
        (807, 329, 853, 412, 11),
        (819, 329, 840, 364, 11),
        (828, 329, 837, 346, 10),
        (855, 346, 878, 392, 9),
        (938, 361, 952, 351, 8),
        (969, 349, 989, 336, 9),
        (993, 269, 1013, 260, 11),
        (1012, 322, 1036, 309, 14),
    ]:
        row("Holmen", (x, y), (u, v), w)
    for x, y in [
        (518, 507),
        (553, 505),
        (582, 500),
        (612, 496),
        (644, 489),
        (679, 477),
        (716, 453),
    ]:
        row("Holmen", (x - 2, y - 10), (x + 2, y + 10), 22)
    for i in range(6):
        row("Holmen", (878 + i * 11, 362 - i * 5), (890 + i * 11, 387 - i * 5), 9)

    # Gammel-Holm. Axis of the long building from the canal to Kongens Nytorv.
    def transform(x, y):
        return 552 + 0.51 * (x - 790) + 1.15 * (y - 247), -348 - 1.15 * (
            x - 790
        ) + 0.51 * (y - 247)

    for x, y, u, v, w in [
        (399, 290, 421, 282, 10),
        (410, 321, 426, 315, 9),
        (446, 280, 501, 380, 14),
        (465, 405, 500, 429, 11),
        (516, 416, 536, 396, 9),
        (497, 303, 513, 297, 9),
        (501, 275, 582, 293, 11),
        (588, 290, 651, 242, 11),
        (543, 390, 557, 375, 9),
        (598, 314, 608, 336, 8),
        (554, 451, 734, 255, 12),
        (640, 402, 714, 319, 11),
        (639, 493, 645, 456, 10),
        (766, 541, 766, 522, 17),
        (775, 495, 775, 469, 7),
    ]:
        row("Gammelholm", (x, y), (u, v), w, 52)
