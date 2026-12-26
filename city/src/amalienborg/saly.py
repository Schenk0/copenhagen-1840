"""Bronze rider after Preisler's 1768–69 elevation, SMK KKSgb5544.

Blender in background, with PORTRAITS set as for the Kongens Nytorv monument.
Pass the path to the common horse volume and a temporary GLB after --.
"""
from pathlib import Path
import subprocess
import sys
import numpy as np

here = Path(__file__).parent
art = here.parents[1] / 'scripts' / 'art'
sys.path[:0] = [str(art), str(art/'kongens')]
from hesten import Lead, build, head, saddle, cast
from sculpture import armour, arm, mass, foot, line
from figures import face, drape, swivel
from sewing import sides, sin, cos, pi, empty, export


def passage(p):
    # Saly's horse steps up on a diagonal. Keep the two planted hooves
    # at the same height, folding the other two about the knee and hock.
    xyz = np.array(p.pos, dtype=float)
    x, y, z = xyz[:, 0], xyz[:, 2], -xyz[:, 1]
    u, v = x.copy(), y.copy()

    def ease(a, b, q):
        t = np.clip((q-a)/(b-a), 0, 1)
        return t*t*(3.-2.*t)

    def swing(cx, cy, a, b, t, k):
        u[:] += k*(a + (x-cx)*cos(t) - (y-cy)*sin(t) - u)
        v[:] += k*(b + (x-cx)*sin(t) + (y-cy)*cos(t) - v)

    crest = ease(.18, .938, x)*ease(.615, 1.845, y)
    u += crest*(.135-.39*ease(1.47, 1.94, y))
    v += .352*crest
    swing(1.029, 1.688, .831, 2.023, -.412, ease(.613, 1.021, x)*ease(.993, 1.166, y))
    shoulder = ease(.153, .38, x)*ease(.012, .126, z)
    swing(.471, .524, .889, .62, .83, shoulder*ease(1.107, .632, y))
    swing(.471, .524, .889, .62, -.363, shoulder*ease(.62, .44, y))
    swing(.46, .228, .778, .347, -.981, shoulder*ease(.253, .161, y))
    rear = ease(-.263, -.511, x)*(1-ease(-.927, -1.016, x))
    swing(-.747, .049, -.943, .049, -.044, rear*ease(.022, .122, z)*ease(1.061, .041, y))
    other = rear*ease(.012, -.116, z)
    swing(-.767, .555, -.62, .641, .652, other*ease(1.091, .586, y))
    swing(-.763, .208, -.395, .358, .146, other*ease(.296, .149, y))
    xyz[:, 0], xyz[:, 2] = u, v
    p.pos = xyz.tolist()


def roman(p, bit):
    first = len(p.pos)
    armour(p, (0, 1.772, -.077))
    drape(p, [(0, 1.356, -.058, .411, .262), (0, 1.514, -.076, .312, .254),
              (0, 1.631, -.09, .265, .193), (0, 1.777, -.086, .172, .142)])
    # Folded mantle spread on the horse's back, fastened at the shoulder.
    drape(p, [(.075, 1.397, -.571, .233, .244), (.021, 1.56, -.502, .211, .316),
              (.007, 1.805, -.296, .193, .172), (.005, 2.045, -.173, .228, .141),
              (0, 2.167, -.081, .162, .107)], depth=.022, start=1.177, end=5.247)
    for i in range(3):
        h = i*.021
        line(p, [(-.218, 2.117-h, -.069), (-.083, 2.148-h, .051),
                 (.099, 2.133-h, .065), (.201, 2.136-h, -.021)], .024)
    mass(p, (-.149, 2.131, .023), (.038, .046, .022))
    line(p, [(0, 2.081, -.068), (0, 2.198, -.085), (0, 2.257, -.066)], [.101, .081, .096])
    face(p, 1, (0, 2.218, -.057), 1.179, yaw=-.066, pitch=.067)
    for s in sides:
        for i in range(15):
            a = (i+1)*.177
            j = len(p.pos)
            q = (.093*s*sin(a), 2.39-.047*sin(a), -.081+.119*cos(a))
            mass(p, q, (.019, .042, .014), 7)
            swivel(p, j, q, yaw=s*a, roll=s*(.448 if i%2 else 1.07))
        ankle = (s*.412, .861, .172)
        line(p, [(s*.119, 1.584, -.121), (s*.314, 1.488, .061), (s*.394, 1.357, .176),
            (s*.418, 1.217, .196), (s*.427, 1.081, .159), ankle],
            [.144, .135, .091, .081, .066, .053], 15)
        foot(p, s, ankle)
        for j in range(4):
            h = ankle[1]+.027+j*.052
            line(p, [(ankle[0]+s*.056, h, .148), (ankle[0], h+.021, .207),
                     (ankle[0]-s*.041, h+.036, .168)], .011, 7)
    # Baton, one hand extended above the mane. Other hand holds the reins.
    arm(p, -1, (-.203, 2.074, -.061), (-.256, 2.039, .182), (-.212, 2.127, .481))
    arm(p, 1, (.208, 2.069, -.091), (.287, 1.816, -.039), (.173, 1.773, .238))
    line(p, [(-.293, 1.539, .313), (-.207, 2.162, .49)], .022, 13, 1)
    mass(p, (-.206, 2.162, .49), (.025, .019, .026))
    swivel(p, first, (0, 0, 0), yaw=pi/2)
    for s, (x, y, z) in zip(sides, bit):
        line(p, [(x, y, z), (x-.087, y-.111, .133*s), (.654, 1.448, .247*s),
                 (.418, 1.573, .21*s), (.241, 1.777, -.153)], .011, 8)


if __name__ == '__main__':
    empty()
    volume, dest = sys.argv[-2:]
    p = Lead(1771)
    skin = build(p, volume, False)
    saddle(p, skin, False)
    rings = []
    for side in sides:
        rings.append(len(p.pos))
        p.bead(head(.463, -.049, .111*side), .022, 'aaaaaa', 0, 0)
    passage(p)
    roman(p, [(p.pos[i][0], p.pos[i][2], -p.pos[i][1]) for i in rings])
    rider = cast(p, 'Saly', 41700)
    rider.scale = (2.064,)*3
    export(dest)
    subprocess.run(['gltfpack', '-i', dest, '-o', str(here/'saly.glb'), '-kn', '-kv', '-cc'], check=True)
