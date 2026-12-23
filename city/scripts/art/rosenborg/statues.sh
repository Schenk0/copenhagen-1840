#!/usr/bin/env bash
# From city, pass a scratch directory for the two intermediate meshes.
set -eu
tmp=$1
python scripts/art/rosenborg/lion.py "$tmp"
blender -b -t 6 --python-exit-code 1 -P scripts/art/rosenborg/bronze.py -- "$tmp"
gltfpack -i "$tmp/lions.glb" -o assets/rosenborg/lions.glb -kn -kv -vpf -vn 12 -cc
