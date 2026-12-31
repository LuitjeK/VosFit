import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {quantize,weld,prune} from '@gltf-transform/functions';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS),d=await io.read('/home/claude/blend/flits.glb');
for(const m of d.getRoot().listMeshes())for(const p of m.listPrimitives()){const t=p.getAttribute('TEXCOORD_0');if(t){p.setAttribute('TEXCOORD_0',null)}}
await d.transform(prune(),weld(),quantize({pattern:/^NORMAL$/,quantizeNormal:8}));await io.write(process.argv[2],d);
