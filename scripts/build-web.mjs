// Preserve a complete offline edition and emit a small web entry with lazy assets.
import './build.mjs';
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath}from'node:url';import {gzipSync,gunzipSync}from'node:zlib';import{createHash}from'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),docs=path.join(root,'docs');
const offline=fs.readFileSync(path.join(docs,'index.html'),'utf8');fs.writeFileSync(path.join(docs,'standalone.html'),offline);
const data=JSON.parse(gunzipSync(fs.readFileSync(path.join(root,'data/dashboard.json.gz'))));const files={};fs.mkdirSync(path.join(docs,'assets'),{recursive:true});
for(const [key,col]of [['n_export','huc12'],['impaired','impaired']]){const paths=data[col].features.map(f=>f.svg_path||'');const bytes=gzipSync(JSON.stringify(paths),{level:9});const hash=createHash('sha256').update(bytes).digest('hex').slice(0,12);const name=`assets/${key}-${hash}.json.gz`;fs.writeFileSync(path.join(docs,name),bytes);files[key]=name;for(const f of data[col].features)if(f.svg_path)f.svg_path=' ';}
// P and N share identical geographic boundaries; cache one download for both.
files.p_export=files.n_export;
const seriesBytes=gzipSync(JSON.stringify({n_export:data.n_export.series,p_export:data.p_export.series}),{level:9});
const seriesName=`assets/export_series-${createHash('sha256').update(seriesBytes).digest('hex').slice(0,12)}.json.gz`;
fs.writeFileSync(path.join(docs,seriesName),seriesBytes);files.export_series=seriesName;
delete data.n_export.series;delete data.p_export.series;
const core=gzipSync(JSON.stringify(data),{level:9}).toString('base64');
let web=offline.replace(/(id="packed-data">)[\s\S]*?(<\/script>)/,(_,a,b)=>a+core+b);
web=web.replace('<script>(async()=>',`<script>window.__layerFiles=${JSON.stringify(files)};if(location.protocol==='file:')location.replace('standalone.html');</script><script>(async()=>`);
fs.writeFileSync(path.join(docs,'index.html'),web);console.log(JSON.stringify({webBytes:Buffer.byteLength(web),offlineBytes:Buffer.byteLength(offline),lazyAssets:files}));
