module.exports=async(p,out)=>{await p.waitForTimeout(1500);const sh=n=>p.screenshot({path:out+'_'+n+'.png',timeout:120000});const res={};
 await p.evaluate(()=>document.getElementById('a7start').click());await p.waitForTimeout(400);await sh('starter');
 await p.evaluate(()=>document.querySelectorAll('.car')[0].click());await p.waitForTimeout(400);
 await p.evaluate(()=>{ARR700.G.pesos=50000;document.getElementById('a7tal').click()});await p.waitForTimeout(400);
 await p.evaluate(()=>document.getElementById('u_e').click());await p.waitForTimeout(300);await sh('taller');
 res.up=await p.evaluate(()=>[ARR700.G.own[0].up,ARR700.G.pesos]);
 await p.evaluate(()=>{const A=ARR700,R=A.R,V=VALLE624;window.__d=setInterval(()=>{if(R.step!=='carrera')return;R.__s=(R.__s||R.s0)+10;const q=V.sampleAt(R.r,Math.min(R.__s,R.s1+5));const K=V.SPEC(R.r)||{};const lat=(K.med||0)/2+(K.lw||3.4)*1.5;const x=q.u+q.nx*lat+V.OX,z=q.v+q.nz*lat+V.OZ;DRV.k.g.position.set(x,q.y,z);P.x=x;P.z=z},100)});
 res.races=[];for(const i of [0,6,12,18,23]){await p.evaluate(i=>{ARR700.G.lvl=Math.max(ARR700.G.lvl,i);ARR700.R.__s=0;const d=document.getElementById('a7');if(d)d.style.display='none';ARR700.start(i)},i);
  await p.waitForFunction(()=>ARR700.R.step==='fin',null,{timeout:300000}).catch(()=>{});res.races.push(await p.evaluate(()=>[ARR700.R.i,ARR700.R.r.id,ARR700.R.s0,ARR700.R.race.len,ARR700.R.place,ARR700.R.rivals.length]));if(i===12)await sh('auto')}
 await p.waitForTimeout(2500);await p.evaluate(()=>{const b=document.getElementById('a7a');if(b)b.click()});await p.waitForTimeout(500);await sh('agencia');
 res.cat=await p.evaluate(()=>ARR700.catalog?0:0);res.M=await p.evaluate(()=>ARR700.M);return res}
