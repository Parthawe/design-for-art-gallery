import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
let inv;
try { inv=JSON.parse(await fs.readFile('inventory.json','utf8')); } catch {
 for (const name of ['index.html','style.css','app.js']) await fs.copyFile(`src/${name}`,`dist/${name}`);
 await fs.copyFile('catalog.json','dist/catalog.json');
 console.log('Built from the committed public catalog and web assets.');
 process.exit(0);
}
await fs.mkdir('dist/art',{recursive:true});
const catalog=[];
for (const [i,item] of inv.items.entries()) {
 const target=`art/${item.id}`;
 for(const [suffix,width,quality] of [['',1080,85],['-thumb',360,78]]){
  try {await fs.access(`dist/${target}${suffix}.webp`)} catch { await sharp(item.source_path).resize({width,withoutEnlargement:true}).webp({quality}).toFile(`dist/${target}${suffix}.webp`); }
 }
 catalog.push({id:item.id,number:i+1,title:item.title,collection:item.collection,width:item.width,height:item.height,image:`/${target}.webp`,thumb:`/${target}-thumb.webp`,description:item.description||'',titleSource:item.title_source,source:item.archive_relative_path,sha256:item.sha256,process:item.process_source?'Prompt sheet retained in the project archive.':item.caption_source?'Scene note recovered from the project caption sheet.':'Original prompt not recovered; descriptive catalog title.',batch:item.batch_date||null});
}
await fs.writeFile('dist/catalog.json',JSON.stringify(catalog));
await fs.writeFile('catalog.json',JSON.stringify(catalog,null,2));
for(const name of ['index.html','style.css','app.js']) await fs.copyFile(`src/${name}`,`dist/${name}`);
console.log(`Built ${catalog.length} uncropped works.`);
