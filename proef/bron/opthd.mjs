import {NodeIO,PropertyType} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {quantize,resample,prune,dedup,weld} from '@gltf-transform/functions';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS),d=await io.read('/home/claude/hd/man.glb');
for(const m of d.getRoot().listMeshes())for(const p of m.listPrimitives()){const n=p.getMaterial().getName().replace(/\.\d+$/,'');if(!/^(jas|broek|oogwit|skitop)$/.test(n))p.setAttribute('TEXCOORD_0',null);if(/^(vacht|pels)$/.test(n))p.setAttribute('TEXCOORD_0',null)}
await d.transform(dedup({propertyTypes:[PropertyType.ACCESSOR,PropertyType.MESH]}),prune({keepAttributes:true}),weld(),resample({tolerance:1e-3}),quantize({pattern:/^(NORMAL|JOINTS|WEIGHTS|TEXCOORD)(_\d)?$/,quantizeNormal:8,quantizeTexcoord:12}));
for(const a of d.getRoot().listAnimations())for(const c of a.listChannels())if(c.getTargetPath()==='rotation'){const p=c.getSampler().getOutput();if(p.getArray() instanceof Float32Array)p.setArray(Int16Array.from(p.getArray(),x=>Math.round(Math.max(-1,Math.min(1,x))*32767))).setNormalized(true)}
await io.write(process.argv[2],d);
