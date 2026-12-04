module.exports=async(p,out)=>{await p.waitForTimeout(1500);const res=[];
 await p.evaluate(()=>{const A=ARR700,R=A.R,V=VALLE624;window.__drv=setInterval(()=>{if(R.step!=='carrera')return;R.__s=(R.__s||R.s0)+8;const q=V.sampleAt(R.r,Math.min(R.__s,R.s1+5));const K=V.SPEC(R.r)||{};const lat=(K.med||0)/2+(K.lw||3.4)*1.5;const x=q.u+q.nx*lat+V.OX,z=q.v+q.nz*lat+V.OZ;DRV.k.g.position.set(x,q.y,z);P.x=x;P.z=z},100)});
 for(const i of [1,2,3,4,5]){await p.evaluate(i=>{ARR700.R.__s=0;document.getElementById('a7')&&(document.getElementById('a7').style.display='none');ARR700.start(i)},i);
  await p.waitForFunction(()=>ARR700.R.step==='fin',null,{timeout:200000}).catch(()=>{});res.push(await p.evaluate(()=>[ARR700.R.i,ARR700.R.place,ARR700.R.cps.length,Math.round(ARR700.R.t)]));if(i===4)await p.screenshot({path:out+'_seg.png',timeout:120000})}
 return {res,M:await p.evaluate(()=>ARR700.M)}}
