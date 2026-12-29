# Willows over the lakes

[Otto B. Wroblewski, *Nørrebro i Trediverne*, p. 4](https://www.kb.dk/e-mat/dod/130020338173.pdf#page=13) remembered a sparse row of willows leaning over reeds and rushes along Peblinge Sø. He published those childhood memories in 1895. Fourteen trees follow the bank beyond the [keeper's gate](../../src/peblinge/REFERENCE.md). Their number, positions and ages are estimates.

Elsewhere the willows take the place of selected trees already on the lake walks. Christen Købke's [1838 view of Sortedamssøen](https://open.smk.dk/artwork/image/KMS359) guided the open view past the jetty. Compare the broken groups along his [walk towards Østerbro, 1841–45](https://open.smk.dk/artwork/image/KMS7099), and the trees beyond the horse in [Vilhelm Kyhn's 1852 view at St. Jørgens Sø](https://api.smk.dk/api/v1/art/?object_number=KMS3320). The species and pruning at these sites are interpretations. [Danish willow pollarding](https://skovdyrkerne.dk/nyheder/1-en-kort-historie/) informed the swollen heads and cut stubs. The long leaves and pale colour borrow from [silver willow](https://www.rhs.org.uk/plants/85868/salix-alba-var-sericea/details).

[pil.py](../../scripts/art/pil/pil.py) builds one pollard in Blender. Ten main limbs grow from the old cuts. The low ones arch out towards the water. Four patterns of 110 folded leaves supply 176 shoots. The game places the individual twigs and leaves close up and uses Cycles renders of the same shoots farther away. The model shares the [lime trees' CC0 bark and leaf textures](../trees/README.md#texture-credits).

## Rebuild

Run from `city/` with Blender 5.2.5, gltfpack 1.3 and ImageMagick 7.

```sh
out=$(mktemp -d)
blender -b --factory-startup --threads 2 --python-exit-code 1 \
  -P scripts/art/pil/pil.py -- "$out"
gltfpack -i "$out/pil.glb" -o assets/pil/pil.glb -kn -kv -vpf -vtf -cc
cp "$out/pil.json" assets/pil/
magick "$out/pil.png" -strip -quality 89 -define webp:alpha-quality=94 assets/pil/spray.webp
```
