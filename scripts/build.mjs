import {build} from 'esbuild';
import {mkdir,cp,readFile,writeFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});await cp('public','dist',{recursive:true});await build({entryPoints:['app.mjs'],bundle:true,format:'esm',outfile:'dist/app.js',define:{CESIUM_BASE_URL:'"/cesium/"'},sourcemap:true});
for(const name of ['Assets','Workers','Widgets','ThirdParty'])await cp('node_modules/cesium/Build/Cesium/'+name,'dist/cesium/'+name,{recursive:true});
console.log('Built MVNO Atlas');
