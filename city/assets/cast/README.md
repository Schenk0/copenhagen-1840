# People, clothing and harness

The artist scripts fit faces and hands from the [CC0 MakeHuman core](https://www.makehumancommunity.org/content/license.html). [humans.py](../../scripts/art/humans.py) obtains the mesh, morphs, eye and skin sources. [cast.py](../../scripts/art/cast.py) builds the dressed characters in Blender. The figures, patterns and colours interpret a crowd in 1840. They are fictional people.

[Poly Haven, CC0](https://polyhaven.com/license) provides the surface scans. The runtime samples packed OpenGL normal components, fibre or hide density and, for the satchel, roughness.

* [Poly Wool Herringbone](https://polyhaven.com/a/poly_wool_herringbone) and [Rough Linen](https://polyhaven.com/a/rough_linen) by colormass and Rico Cilliers
* [Brown Leather](https://polyhaven.com/a/brown_leather) and [Fabric Leather 02](https://polyhaven.com/a/fabric_leather_02) by Rob Tuytel

Repack those materials with [textiles.sh](../../scripts/art/textiles.sh) and [leather.sh](../../scripts/art/leather.sh). The coat and satchel are generated from the patterns in the art scripts. The horse and harness are separate models.
