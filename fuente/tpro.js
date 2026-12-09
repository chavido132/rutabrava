module.exports=async(p,out)=>{await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{const o={};try{document.getElementById('ini').style.display='none';CARGA634.hide()}catch(_){}S.pj629=Object.assign(JSON.parse(JSON.stringify(PJ629.DEF)),{ok:1});RB.intro633={};VALLE624.goNew('angel',true);CINE633.introBegin();
  const I=CINE633.I;o.on=I.on;o.model=I.car&&I.car.m541;o.tr=I.car&&I.car.transmission531;
  melee();o.blk1=PRO636.M.blocked;const k2=rbVehicle('sedan',P.x+5,P.z,null,true);enterCar(k2);o.inOther=!!(DRV&&DRV.k===k2);o.blk2=PRO636.M.blocked;return o});
 await p.waitForTimeout(500);
 const r2=await p.evaluate(()=>{const I=CINE633.I,o={};try{CINE633.skip()}catch(_){}I.car.lock633=0;enterCar(I.car);o.inCar=DRV&&DRV.k===I.car;I.step='casa';I.t=10;
  const h=CASA626.hm();const q=h.H(0,-2.9);const x=q[0]+VALLE624.OX,z=q[1]+VALLE624.OZ;I.car.g.position.set(x,I.car.g.position.y,z);P.x=x;P.z=z;return o});
 await p.waitForTimeout(2500);const r3=await p.evaluate(()=>{const I=CINE633.I;const o={pk:!!I.pk,step:I.step};try{exitCar()}catch(e){o.ex=e.message}return o});
 await p.waitForTimeout(6000);
 const r4=await p.evaluate(()=>{const I=CINE633.I;let home=null;try{const s=RB.owned;home=s&&s.length?s.at(-1).rb526Model+'/'+s.at(-1).transmission531:null}catch(_){}return {on:I.on,step:I.step,home,err:[PRO636.M.errors,CINE633.M.errors]}});
 return {r,r2,r3,r4}}
