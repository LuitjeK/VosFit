import {NodeIO,PropertyType} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {quantize,resample,prune,dedup,weld} from '@gltf-transform/functions';import fs from 'fs';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS),uit=process.argv[2];fs.mkdirSync(uit,{recursive:true});
for(const b of ['meisje','jongen','vrouw','man']){const d=await io.read(`/home/claude/blend/${b}.glb`);
await d.transform(dedup({propertyTypes:[PropertyType.ACCESSOR,PropertyType.MESH]}),weld(),resample({tolerance:1.2e-3}),prune({keepAttributes:true}),quantize({pattern:/^(POSITION|NORMAL|JOINTS|WEIGHTS)(_\d)?$/,quantizePosition:13,quantizeNormal:8}));
// draaiingen als 16-bits getallen: half zo groot
for(const a of d.getRoot().listAnimations())for(const c of a.listChannels())if(c.getTargetPath()==='rotation'){const p=c.getSampler().getOutput();if(p.getArray() instanceof Float32Array)p.setArray(Int16Array.from(p.getArray(),x=>Math.round(Math.max(-1,Math.min(1,x))*32767))).setNormalized(true)}
// skifouten in een eigen bestand: alleen bewegingen, wordt pas geladen in de les
const f=await io.read(`/home/claude/blend/${b}.glb`);
for(const [doc,wil] of [[d,false],[f,true]])for(const a of doc.getRoot().listAnimations())if(/_/.test(a.getName())!==wil){for(const c of a.listChannels())c.dispose();for(const s of a.listSamplers())s.dispose();a.dispose()}
for(const n of f.getRoot().listNodes()){if(n.getMesh())n.setMesh(null);if(n.getSkin())n.setSkin(null)}for(const x of [...f.getRoot().listSkins(),...f.getRoot().listMeshes(),...f.getRoot().listMaterials()])x.dispose();
await f.transform(resample({tolerance:2e-3}),prune({keepLeaves:true}));for(const a of f.getRoot().listAnimations())for(const c of a.listChannels())if(c.getTargetPath()==='rotation'){const p=c.getSampler().getOutput();if(p.getArray() instanceof Float32Array)p.setArray(Int16Array.from(p.getArray(),x=>Math.round(Math.max(-1,Math.min(1,x))*32767))).setNormalized(true)}
await io.write(`${uit}/${b}-fouten.glb`,f);await d.transform(prune({keepAttributes:true,keepLeaves:true}));
await io.write(`${uit}/${b}.glb`,d);const r=d.getRoot();console.log(b,fs.statSync(`${uit}/${b}.glb`).size,r.listAnimations().map(a=>a.getName()+':'+a.listChannels().length).join(' '),r.listNodes().length,r.listMeshes().reduce((s,m)=>s+m.listPrimitives().reduce((q,p)=>q+p.getIndices().getCount()/3,0),0)+' tri',r.listMeshes().filter(m=>m.listPrimitives().some(p=>p.listSemantics().includes('_SPIER'))).map(m=>m.getName()).join())}
