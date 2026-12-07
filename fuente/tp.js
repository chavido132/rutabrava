module.exports=async(p,out)=>{await p.waitForTimeout(1500);
 await p.evaluate(()=>{const A=ARR700;A.G.own=[{m:A.catalog()[0].m,up:{e:0,t:0,b:0},col:null}];A.G.pesos=5000;const d=document.getElementById('a7');if(d)d.style.display='none';A.start(1)});
 await p.evaluate(()=>{const R=ARR700.R,V=VALLE624;window.__d=setInterval(()=>{if(R.step!=='carrera')return;R.__s=(R.__s||R.s0)+(R.__s>R.cop.at+150?0.5:9);const q=V.sampleAt(R.r,Math.min(R.__s,R.s1+5));const K=V.SPEC(R.r)||{};const lat=(K.med||0)/2+(K.lw||3.4)*1.5;const x=q.u+q.nx*lat+V.OX,z=q.v+q.nz*lat+V.OZ;DRV.k.g.position.set(x,q.y,z);DRV.k.g.rotation.y=Math.atan2(-q.tz,q.tx);P.x=x;P.z=z;DRV.v=R.__s>R.cop.at+150?1:20},100)});
 await p.waitForFunction(()=>ARR700.R.cop&&ARR700.R.cop.came,null,{timeout:200000});await p.waitForTimeout(4000);await p.screenshot({path:out+'_cops.png',timeout:120000});
 await p.waitForFunction(()=>ARR700.R.step==='fin',null,{timeout:200000}).catch(()=>{});await p.waitForTimeout(2500);await p.screenshot({path:out+'_fin.png',timeout:120000});
 return p.evaluate(()=>({cop:ARR700.R.cop,M:ARR700.M,txt:(document.getElementById('a7')||{}).innerText}))}
