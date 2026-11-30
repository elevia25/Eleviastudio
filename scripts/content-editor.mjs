// Local-only content editor. Changes are saved to JSON and included on the next build.
import { createServer } from 'node:http';
import { readFile, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../content/',import.meta.url);
const names = ['studio','services','projects','articles'];
const port=4174, origin=`http://127.0.0.1:${port}`;
const file=n=>fileURLToPath(new URL(n+'.json',root));
const server=createServer(async(req,res)=>{
 const send=(status,body,type='application/json')=>{res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});res.end(type==='application/json'?JSON.stringify(body):body)};
 try{
 if(req.headers.host!==`127.0.0.1:${port}`)return send(403,{error:'Use the local address only.'});
 const path=new URL(req.url,origin).pathname;
 if(path==='/'&&req.method==='GET')return send(200,await readFile(new URL('./content-editor.html',import.meta.url),'utf8'),'text/html; charset=utf-8');
 const name=path.split('/')[2];if(!names.includes(name)||path!==`/content/${name}`)return send(404,{error:'Not found'});
 if(req.method==='GET')return send(200,JSON.parse(await readFile(file(name),'utf8')));
 if(req.method!=='PUT'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')return send(403,{error:'Invalid local save request'});
 let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>2_000_000)return send(413,{error:'File too large'});}
 const value=JSON.parse(raw);if(name==='studio'){if(!value||Array.isArray(value)||typeof value.email!=='string'||!Array.isArray(value.testimonials))throw Error('Invalid studio data');}
 else {if(!Array.isArray(value)||value.some(x=>!x||typeof x.slug!=='string'||! /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x.slug))||new Set(value.map(x=>x.slug)).size!==value.length)throw Error('Every entry needs a unique URL slug (lowercase letters, numbers and hyphens).');}
 if(name==='projects'&&value.some(x=>x.published&&(!x.name||!x.description||!x.services.length)))throw Error('Published projects need a name, description and services.');
 if(name==='articles'&&value.some(x=>x.published&&(!x.title||!x.summary||!x.sections.length||!x.image||!/^\d{4}-\d{2}-\d{2}$/.test(x.date))))throw Error('Published articles need a title, summary, cover, article sections and date.');
 await writeFile(file(name)+'.tmp',JSON.stringify(value,null,2)+'\n');await rename(file(name)+'.tmp',file(name));return send(200,{ok:true});
 }catch(err){return send(400,{error:err.message||'Could not save content'});}
});server.listen(port,'127.0.0.1',()=>console.log(`Elevia Content Studio: ${origin}\nLocal use only. Stop with Ctrl+C.`));
