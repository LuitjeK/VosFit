D=/home/claude/vosfit/proef; cd /home/claude/web; node opthd.mjs /home/claude/hd/vos.glb >/dev/null 2>&1; for f in vos.glb pano.webp jas_normal.webp jas_ao.webp broek_normal.webp broek_ao.webp; do cp /home/claude/hd/$f $D/; done
npx esbuild hdp.js --bundle --minify --charset=utf8 --target=es2022 --outfile=$D/hd.js 2>&1 | grep -iE "error"; node --check $D/hd.js; du -sh $D
