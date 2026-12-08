import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {gunzipSync} from 'node:zlib';import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const files=[];function visit(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory()){if(['node_modules','.git'].includes(e.name))continue;visit(p);}else files.push(p);}}visit(root);
for(const f of files){const b=fs.readFileSync(f),s=f.endsWith('.gz')?gunzipSync(b).toString():b.toString();if(/(?:[A-Za-z]:[\\/](?:Users|Program Files)|file:\/\/\/|AppData[\\/])/i.test(s))throw Error(`Personal local path in ${path.relative(root,f)}`);if(b.length>100*1024*1024)throw Error('Oversized repository file');}
const d=JSON.parse(gunzipSync(fs.readFileSync(path.join(root,'data/dashboard.json.gz'))));
if(d.plans.features.length!==142||Object.keys(d.project_records).length!==683)throw Error('Unexpected record totals');
const html=fs.readFileSync(path.join(root,'docs/index.html'),'utf8');let scripts=0;for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){new vm.Script(m[1]);scripts++;}
const packed=html.match(/id="packed-data">([\s\S]*?)<\/script>/);
if(packed){const unpacked=JSON.parse(gunzipSync(Buffer.from(packed[1],'base64')).toString());const manifest=html.match(/window\.__layerFiles=(\{[^;]+\});/);if(manifest){const assets=JSON.parse(manifest[1]);for(const [key,col]of [['n_export','huc12'],['impaired','impaired']]){const paths=JSON.parse(gunzipSync(fs.readFileSync(path.join(root,'docs',assets[key]))));unpacked[col].features.forEach((f,i)=>f.svg_path=paths[i]);}if(assets.export_series){const series=JSON.parse(gunzipSync(fs.readFileSync(path.join(root,'docs',assets.export_series))));unpacked.n_export.series=series.n_export;unpacked.p_export.series=series.p_export;}}assert.deepEqual(unpacked,d);new vm.Script(html.match(/id="dashboard-code">([\s\S]*?)<\/script>/)[1]);scripts++;}
console.log(JSON.stringify({files:files.length,plans:142,projects:683,parsedScripts:scripts,localPathCheck:'passed'}));
