module.exports=async(p,out)=>{await p.waitForTimeout(1500);
 await p.evaluate(()=>{document.getElementById('ini').style.display='none';try{CARGA634.hide()}catch(_){}S.pj629=Object.assign(JSON.parse(JSON.stringify(PJ629.DEF)),{ok:1});RB.intro633={done:1,tiro:1};JUGAR625.send()});await p.waitForTimeout(4000);
 const r={};r.pts=await p.evaluate(()=>{try{CASA626.leave()}catch(_){}return RARO638.MIS.map(m=>{const q=m.pt();return q?[Math.round(q.u),Math.round(q.v)]:null})});
 // chupacabras: conocerlo, ir de noche, perseguirlo y agarrarlo
 r.chupa=await p.evaluate(()=>{const m=RARO638.MIS[2];RARO638.st().known.chupa=1;W537.state.t=3*24*W537.HOUR+22*W537.HOUR;const q=m.pt();P.x=q.u+VALLE624.OX+2;P.z=q.v+VALLE624.OZ;return 1});
 await p.waitForTimeout(3000);
 r.a=await p.evaluate(()=>RARO638.A&&RARO638.A.id);
 r.mode=await p.evaluate(()=>RARO638.ctx&&RARO638.ctx.mode);for(let i=0;i<15;i++){await p.evaluate(()=>{const G=RARO638.G;if(G){P.x=G.position.x+.5;P.z=G.position.z}});await p.waitForTimeout(500);if(await p.evaluate(()=>!!dl))break}await p.evaluate(()=>{try{choose(1)}catch(_){}});await p.waitForTimeout(500);
 r.m=await p.evaluate(()=>({done:RARO638.st().done,res:RARO638.st().res,err:RARO638.M.errors,dl:!!dl,dlt:dl&&dl.title}));
 return r}
