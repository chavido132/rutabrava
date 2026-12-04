// uso: node run.js pagina.html script.js [salida]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [html,scr,out]=process.argv.slice(2);const dir=path.dirname(path.resolve(html));
(async()=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const ctx=await br.newContext({viewport:{width:852,height:393},hasTouch:true,isMobile:true});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host==='rb.test'){const f=path.join(dir,u.pathname==='/'?'index.html':u.pathname);if(fs.existsSync(f))return r.fulfill({status:200,body:fs.readFileSync(f),contentType:f.endsWith('.js')?'application/javascript':'text/html; charset=utf-8'})}return r.abort()});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
 await p.goto('http://rb.test/'+path.basename(html),{timeout:180000});await p.waitForFunction(()=>window.__cascajoBootOk===true,null,{timeout:150000});
 const fn=require(path.resolve(scr));const r=await fn(p,out);console.log(JSON.stringify(r).slice(0,3000));if(errs.length)console.log('ERRORES',errs.slice(0,5));await br.close()})();
