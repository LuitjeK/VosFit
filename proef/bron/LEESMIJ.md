# Bron van de 3D-proef
1. `python3 rig.py` maakt met Blender (pip-pakket `bpy`, Python 3.13) vier lijven met skelet en bewegingen (`.glb`).
2. `node opt.mjs <map>` verkleint ze (gltf-transform).
3. `npx esbuild skier3d.js --bundle --minify --outfile=skier3d.js` maakt het script met three.js 0.188.0.

De paden in de scripts wijzen naar de werkmap waarin ze gemaakt zijn.
