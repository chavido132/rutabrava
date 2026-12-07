module.exports=async p=>{await p.waitForTimeout(1500);const out=[];
 await p.evaluate(()=>{const A=ARR700;A.G.own=[{m:A.catalog()[0].m,up:{e:0,t:0,b:0},col:null}];});
 for(let i=0;i<24;i++){await p.evaluate(i=>{const d=document.getElementById('a7');if(d)d.style.display='none';ARR700.start(i)},i);await p.waitForTimeout(1500);
  const seg=await p.evaluate(()=>[ARR700.R.r.id,ARR700.R.s0,ARR700.R.s1]);const hits=[];
  for(let s=seg[1];s<=seg[2];s+=60){await p.evaluate(s=>{const R=ARR700.R,V=VALLE624;const q=V.sampleAt(R.r,s);P.x=q.u+V.OX;P.z=q.v+V.OZ;if(DRV&&DRV.k){DRV.k.g.position.set(P.x,q.y,P.z)}},s);await p.waitForTimeout(200);
   const h=await p.evaluate(s=>{const R=ARR700.R,V=VALLE624,hw=V.halfW(R.r);const o=[];for(let t=s;t<s+60;t+=4){const q=V.sampleAt(R.r,t);for(const f of [-.75,-.35,.35,.75]){if(V.colHit(q.u+q.nx*hw*f,q.v+q.nz*hw*f,q.y+1.2,.3)){o.push(Math.round(t));break}}}return o},s);hits.push(...h)}
  const row=[i,...seg.map(x=>typeof x==='number'?Math.round(x):x),hits.length,hits.slice(0,4).join(',')];require('fs').appendFileSync('/home/claude/work/bld.txt',JSON.stringify(row)+'\n');out.push([i,...seg.map(x=>typeof x==='number'?Math.round(x):x),hits.length,hits.slice(0,4).join(',')])}
 await p.evaluate(()=>{ARR700.R.on=false});return out}
