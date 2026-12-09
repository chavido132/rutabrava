module.exports=async(p,out)=>{await p.waitForTimeout(1500);
 await p.evaluate(()=>{document.getElementById('ini').style.display='none';try{CARGA634.hide()}catch(_){}S.pj629=Object.assign(JSON.parse(JSON.stringify(PJ629.DEF)),{ok:1});RB.intro633={done:1,tiro:1};JUGAR625.send()});await p.waitForTimeout(4000);
 const a=await p.evaluate(()=>{try{CASA626.leave()}catch(_){}W537.state.t=3*24*W537.HOUR+12*W537.HOUR;const o={};o.bal=VIVA628.evBalacera();return o});
 await p.waitForTimeout(6000);
 const b=await p.evaluate(()=>{const e=VIVA628.BIGEV[0];if(!e)return {none:1};const g=e.G[0].g.position;P.x=g.x+10;P.z=g.z+6;return {k:e.k,G:e.G.map(a=>a.hp),C:e.C.map(a=>a.hp),shots:SON627.M.shots}});
 await p.waitForTimeout(5000);await p.screenshot({path:out+'_bal.png',timeout:120000});
 const c=await p.evaluate(()=>{const e=VIVA628.BIGEV[0];return e?{G:e.G.map(a=>a.hp),C:e.C.map(a=>a.hp),shots:SON627.M.shots}:{done:1,shots:SON627.M.shots}});
 const d=await p.evaluate(()=>{VIVA628.BIGEV.length=0;const ok=VIVA628.evBanco();const e=VIVA628.BIGEV[0];if(!e)return {ok};e.G.forEach(a=>{a.hp=1});return {ok,n:e.G.length}});
 await p.waitForTimeout(300);
 const e2=await p.evaluate(()=>{const e=VIVA628.BIGEV[0];e.G.forEach(a=>{try{VIVA628.ACT.includes(a)}catch(_){}});return 1});
 const x=await p.evaluate(()=>{const s=XO637.spot();return {spot:s,npc:!!XO637.npc,err:[XO637.M.errors,VIVA628.M.errors]}});
 const y=await p.evaluate(()=>{S.sucio=5000;const s=XO637.spot();P.x=s.u+VALLE624.OX+1;P.z=s.v+VALLE624.OZ;const c=cand58();return c&&c.label});
 return {a,b,c,d,x,y}}
