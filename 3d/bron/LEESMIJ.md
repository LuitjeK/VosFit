# Bron van de 3D-skiër
1. `rig.py` (met `char.py`) maakt met Blender (pip-pakket `bpy`, Python 3.13) vier lijven met skelet, kleding en bewegingen.
2. `opt.mjs` verkleint ze met gltf-transform.
3. `npx esbuild skier3d.js --bundle --minify --target=es2020` maakt `../skier3d.js` met three.js 0.188.0.

De paden in de scripts wijzen naar de werkmap waarin ze gemaakt zijn. Nieuwe versie live? Verhoog dan ook `CACHE` in `sw.js`.
