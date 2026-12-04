module.exports=async(p,out)=>{const sh=n=>p.screenshot({path:out+'_'+n+'.png',timeout:120000});
 await p.waitForTimeout(2500);await sh('a');
 await p.evaluate(()=>document.getElementById('a7go').click());await p.waitForTimeout(800);
 await p.evaluate(()=>document.getElementById('a7run').click());await p.waitForTimeout(6000);
 // conduce solo: mueve el coche por la calle a 40 m/s
 await p.evaluate(()=>{const A=ARR700,R=A.R,V=VALLE624;let s=R.s0;window.__drv=setInterval(()=>{if(R.step!=='carrera')return;s+=40*0.1;const q=V.sampleAt(R.r,s);const K=V.SPEC(R.r)||{};const lat=(K.med||0)/2+(K.lw||3.4)*1.5;const x=q.u+q.nx*lat+V.OX,z=q.v+q.nz*lat+V.OZ;DRV.k.g.position.set(x,q.y,z);DRV.k.g.rotation.y=Math.atan2(-q.tz,q.tx);P.x=x;P.z=z},100)});
 await p.waitForTimeout(9000);await sh('d');
 await p.waitForFunction(()=>ARR700.R.step==='fin',null,{timeout:120000}).catch(()=>{});await p.waitForTimeout(3000);
 return p.evaluate(()=>({M:ARR700.M,G:ARR700.G,step:ARR700.R.step,place:ARR700.R.place,cpi:ARR700.R.cpi,n:ARR700.R.cps.length,a7:!!document.getElementById('a7')&&document.getElementById('a7').innerText.slice(0,80)}))}
