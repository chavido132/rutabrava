/* RUTA BRAVA · MANDADITO (tercer juego corto para portales: reparto de comida en la CDMX)
   · Usa el mundo, los coches y las reglas del modo a7 de ARR700 (sin bajarte, sin policía, sin armas).
   · Recoge pedidos en fondas ficticias y llévalos a tiempo. Si chocas, la comida se maltrata y baja la propina.
   · Turnos con historia corta (Doña Tere, la jefa de la app), tienda de vehículos y mejoras, anuncio entre turnos. */
const REP703=(()=>{
 const A=()=>ARR700,U=()=>ARR700.UI,V=VALLE624;const OX=()=>V.OX,OZ=()=>V.OZ;
 const KEY='rep703';let G;try{G=JSON.parse(localStorage.getItem(KEY)||'null')}catch(_){G=null}
 if(!G||!G.own)G={pesos:0,turno:0,own:['pochito'],cur:'pochito',up:{mochila:0,soporte:0,motor:0},total:0,ord:0};
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch(_){}};
 const VEH=[
  {id:'pochito',vt:'sedan',m:'pochito',name:'Pochito usado',price:0,cuida:1.2,d:'El de tu tío. Aguanta, pero la comida brinca.'},
  {id:'vocho',vt:'vocho',m:'vocho',name:'Vocho',price:1500,cuida:1,d:'Clásico. Aguanta los baches.'},
  {id:'gorrion',vt:'sedan',m:'gorrion',name:'Gorrión 1.0',price:3000,cuida:.85,d:'Compacto y rendidor.'},
  {id:'canario',vt:'sedan',m:'canario',name:'Canario Mini',price:5000,cuida:.75,d:'Chiquito y rápido.'},
  {id:'colibri',vt:'sedan',m:'colibri',name:'Colibrí Eléctrico',price:9000,cuida:.6,d:'Silencioso, suave y veloz.'}];
 const UPS=[['mochila','🎒 Mochila térmica','+15 % de propina por nivel',[700,1400,2600]],['soporte','📱 Soporte de celular','+12 % de tiempo por nivel',[500,1100,2200]],['motor','🔧 Afinación','más velocidad por nivel',[900,1800,3500]]];
 const FONDAS=['Tacos El Güero','Tortas La Bomba','Pollos Doña Mary','Sushi Kawaii','Pizzas Don Beto','Tamales Doña Lupe','Pozolería La Abuela','Hamburguesas El Gordo','Mariscos El Capi','Café La Desvelada','Birria Don Chava','Antojitos La Güera','Ramen Ichi','Elotes Don Pepe'];
 const CLIENTES=['la Sra. Rosa','un godín en su oficina','unos estudiantes','un señor en pijama','una abuelita','un gamer que no se despega','una oficina de diseño','un doctor de guardia','una fiesta infantil','un vecino con perro bravo','una pareja viendo series','el portero de un edificio'];
 const TERE=['Bienvenido a Mandadito, mijo. Soy Doña Tere. Recoge, entrega, y no me tires las salsas.','¡Primer día y no te perdiste! Hoy te toca la Roma y la Condesa.','Me dicen que eres rápido. A ver si también eres cuidadoso.','Hoy hay quincena: todos piden tacos. ¡Ánimo!','Un cliente te dejó cinco estrellas y un corazón. Ya te quieren.','Ojo: la competencia, «Rapi-Rapi», anda contratando. No te me vayas.','Te toca turno de lluvia… bueno, de hambre. Mucha hambre.','Ya eres de los mejores. Si sigues así te nombro repartidor del mes.','Hoy viene una evaluación de la app. Entrega todo a tiempo.','¡Lo lograste! Eres el Repartidor del Año de Mandadito. Gracias, mijo. Ahora a seguir rompiéndola.'];
 const R={on:false,k:null,o:null,n:0,late:0,pay:0,ords:0,turnoN:0,beac:null,t:0,dmg0:0,food:100};
 const $=id=>document.getElementById(id);
 const veh=id=>VEH.find(v=>v.id===id)||VEH[0];
 const nOrd=()=>5+Math.min(5,Math.floor(G.turno/2));
 /* ---------- puntos en la orilla de calles y avenidas ---------- */
 function roadsOk(){return V.ROADS.filter(r=>(r.kind==='ci'||r.kind==='art')&&!r.elev)}
 function randPt(x,z,dmin,dmax){const L=roadsOk();let best=null;for(let t=0;t<120;t++){const r=L[(Math.random()*L.length)|0];const s=Math.random()*r.len;const q=V.sampleAt(r,s);const side=Math.random()<.5?-1:1;const off=(V.halfW(r)-1.4)*side;const px=q.u+q.nx*off+OX(),pz=q.v+q.nz*off+OZ();const d=Math.hypot(px-x,pz-z);if(d>=dmin&&d<=dmax)return {x:px,z:pz,y:q.y};if(!best||Math.abs(d-(dmin+dmax)/2)<best.e)best={x:px,z:pz,y:q.y,e:Math.abs(d-(dmin+dmax)/2)}}return best}
 /* ---------- faro que se ve de lejos ---------- */
 let BG=null;function beacon(p,col){clearBeacon();if(!BG)BG=new THREE.CylinderGeometry(2.4,2.4,70,14,1,true);const g=new THREE.Group();const m=new THREE.Mesh(BG,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));m.position.y=35;g.add(m);const rg=new THREE.Mesh(new THREE.TorusGeometry(3.6,.3,8,28),new THREE.MeshBasicMaterial({color:col}));rg.rotation.x=Math.PI/2;rg.position.y=.4;g.add(rg);g.position.set(p.x,p.y,p.z);sc.add(g);R.beac=g}
 function clearBeacon(){if(R.beac){try{sc.remove(R.beac)}catch(_){}R.beac=null}}
 function gps(p,label){try{A().R.gpsLock=1;GPS625.setDest(p.x-OX(),p.z-OZ(),label)}catch(_){}A().R.gpsLock=0}
 /* ---------- vehículo ---------- */
 function spawn(){const ui=U();ui.exit0();try{if(R.k){sc.remove(R.k.g);const j=CARS.indexOf(R.k);if(j>=0)CARS.splice(j,1)}}catch(_){}
  const r=V.ROADS.find(x=>x.id==='reforma')||roadsOk()[0];const p=ui.laneP(r,900+Math.random()*1200,0);const v=veh(G.cur);
  const k=rbVehicle(v.vt,p.x,p.z,null,true);if(v.m)k.m541=v.m;k.upgrades=Object.assign(k.upgrades||{},{engine:G.up.motor||0});k.mods543=Object.assign(k.mods543||{},{trn:G.up.motor||0,brk:1,armor:0});try{GAR541.scan()}catch(_){}
  k.transmission531='automatic';globalThis.__rbTestAuto541=true;R.k=k;P.x=p.x;P.z=p.z;try{enterCar(k)}catch(_){}try{DRV.man=0}catch(_){}k.g.position.set(p.x,p.y+.05,p.z);k.g.rotation.y=p.yaw;P.y=p.y;try{DRV.v=0;k.v=0;k.dmg=0;k.hp=100}catch(_){}R.dmg0=0}
 function rescue(){if(!R.on||!R.k)return;const me=R.k.g.position;let best=null,bd=1e18;for(const r of roadsOk()){for(let s=0;s<r.len;s+=40){const q=V.sampleAt(r,s);const d=(q.u+OX()-me.x)**2+(q.v+OZ()-me.z)**2;if(d<bd){bd=d;best=[r,s]}}}if(!best)return;const p=U().laneP(best[0],best[1],0);R.k.g.position.set(p.x,p.y+.3,p.z);R.k.g.rotation.set(0,p.yaw,0);try{DRV.v=0;R.k.v=0}catch(_){}G.pesos=Math.max(0,G.pesos-20);U().big('🛟 Grúa: −$20');setTimeout(()=>U().big(''),1200)}
 /* ---------- pedidos ---------- */
 function newOrder(){const me=R.k.g.position;const fonda=FONDAS[(Math.random()*FONDAS.length)|0],cli=CLIENTES[(Math.random()*CLIENTES.length)|0];
  const a=randPt(me.x,me.z,220,650),b=randPt(a.x,a.z,450,1300);const d1=Math.hypot(a.x-me.x,a.z-me.z),d2=Math.hypot(b.x-a.x,b.z-a.z);
  const vref=10.5+.35*Math.min(12,G.turno);const time=((d1+d2)*1.45/vref+22)*(1+.12*G.up.soporte);
  R.o={fonda,cli,a,b,d:d1+d2,step:'rec',t:time,t0:time};R.food=100;beacon(a,0x3ad46b);gps(a,'🛍️ '+fonda);U().big('📱 Nuevo pedido: '+fonda);setTimeout(()=>U().big(''),1600);try{snd('coin')}catch(_){}}
 function arrow(me,p){try{const th=R.k.g.rotation.y;const fx=Math.cos(th),fz=-Math.sin(th);const dx=p.x-me.x,dz=p.z-me.z;const a=Math.atan2(fx*dz-fz*dx,fx*dx+fz*dz);const i=((Math.round(a/(Math.PI/4))%8)+8)%8;return ['⬆️','↗️','➡️','↘️','⬇️','↙️','⬅️','↖️'][i]}catch(_){return '📍'}}
 const mmss=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
 function stepR(dt){if(!R.on||!R.o||!R.k)return;const ui=U();const me=R.k.g.position;const o=R.o;S.wanted=0;try{POLI626.setLevel&&POLI626.setLevel(0)}catch(_){}
  try{const dm=R.k.dmg||0;if(dm>R.dmg0){const hit=dm-R.dmg0;if(o.step==='lleva'&&hit>1.5){R.food=Math.max(0,R.food-hit*2.2*veh(G.cur).cuida);ui.big('💥 ¡Cuidado con la comida!');setTimeout(()=>ui.big(''),900)}R.dmg0=dm}if(dm>60){R.k.dmg=60;R.dmg0=60}}catch(_){}
  o.t-=dt;const tg=o.step==='rec'?o.a:o.b;const d=Math.hypot(tg.x-me.x,tg.z-me.z);const v=Math.abs((DRV&&DRV.v)||0);
  ui.hud((o.step==='rec'?'🛍️ '+o.fonda:'🏠 '+o.cli)+' · '+arrow(me,tg)+' '+Math.round(d)+' m · ⏱ '+mmss(o.t)+(o.step==='lleva'?' · 🍔 '+Math.round(R.food)+'%':'')+' · '+R.ords+'/'+R.turnoN);
  if(d<9&&v<5){if(o.step==='rec'){o.step='lleva';beacon(o.b,0xff8a2a);gps(o.b,'🏠 Entrega');ui.big('🛍️ ¡Pedido recogido! Llévaselo a '+o.cli);setTimeout(()=>ui.big(''),1800);try{snd('coin')}catch(_){}}else deliver()}}
 function deliver(){const o=R.o,ui=U();R.o=null;clearBeacon();const late=o.t<0;const base=30+o.d*.045;const tip=late?0:(12+40*Math.min(1,o.t/o.t0))*(R.food/100)*(1+.15*G.up.mochila);let pay=late?base*.5:base+tip;pay=Math.round(pay);
  R.pay+=pay;R.ords++;G.ord++;if(late)R.late++;const st=late?'⭐':R.food>80?'⭐⭐⭐⭐⭐':R.food>50?'⭐⭐⭐⭐':'⭐⭐⭐';ui.big((late?'⌛ Llegaste tarde · ':'✅ ¡Entregado! · ')+ui.money(pay)+' '+st);try{snd('coin')}catch(_){}
  setTimeout(()=>{ui.big('');if(!R.on)return;if(R.late>=3)endShift(true);else if(R.ords>=R.turnoN)endShift(false);else newOrder()},1700)}
 /* ---------- turno ---------- */
 function startShift(){const ui=U();ui.hideScr();R.on=true;R.ords=0;R.late=0;R.pay=0;R.turnoN=nOrd();try{VIDA625.off=true;VIDA625.clearAll&&VIDA625.clearAll()}catch(_){}try{W537.state.t=(3+G.turno)*24*W537.HOUR+(11+(G.turno%4)*2.2)*W537.HOUR}catch(_){}
  spawn();rbtn(true);setTimeout(()=>{try{A().PK.start()}catch(_){}newOrder()},900)}
 function endShift(fired){const ui=U();R.on=false;R.o=null;clearBeacon();rbtn(false);ui.hud('');try{A().PK.stop()}catch(_){}try{GPS625.clear()}catch(_){}
  const bonus=fired?0:Math.round(R.pay*.15);G.pesos+=R.pay+bonus;G.total+=R.pay+bonus;const msg=TERE[Math.min(G.turno+1,TERE.length-1)];if(!fired)G.turno++;save();
  ui.scr(`<h1>${fired?'😬 Turno perdido':'🎉 Turno '+G.turno+' completo'}</h1><div class="ln">${R.ords} entregas · ${R.late} tarde<br>Ganaste <b>${ui.money(R.pay)}</b>${bonus?` + bono ${ui.money(bonus)}`:''}</div><div class="ln" style="opacity:.9">💬 Doña Tere: «${fired?'Tres pedidos tarde, mijo. Mañana te espero más puntual.':msg}»</div>${ui.btn('rpok','Continuar')}`);
  ui.on('rpok',()=>{Promise.resolve(A().PK.brk()).then(()=>title())})}
 let RB=null;function rbtn(sh){if(!RB){RB=document.createElement('button');RB.textContent='🛟';RB.title='Grúa ($20)';RB.style.cssText='position:fixed;right:max(12px,env(safe-area-inset-right));top:max(70px,env(safe-area-inset-top));z-index:99975;font-size:22px;width:46px;height:46px;border-radius:50%;border:0;background:#000a;color:#fff';RB.onclick=e=>{e.preventDefault();rescue()};document.body.appendChild(RB)}RB.style.display=sh?'block':'none'}
 /* ---------- pantallas ---------- */
 function title(){const ui=U();try{A().PK.stop()}catch(_){}
  ui.scr(`<h1>MANDADITO</h1><div class="sub">REPARTO EN LA CDMX</div><div class="ln">Recoge pedidos en las fondas y llévalos a tiempo.<br>Si chocas, se te riega la salsa y no hay propina.</div><div class="ln">💰 ${ui.money(G.pesos)} · Turno ${G.turno+1}${G.turno>=10?' · 🏆 Repartidor del Año':''}<br>🚗 ${veh(G.cur).name}</div>${ui.btn('rpgo','▶ Empezar turno')}${ui.btn('rpsh','🛒 Tienda','b2')}<div class="ln" style="font-size:12px;opacity:.7">💬 «${TERE[Math.min(G.turno,TERE.length-1)]}»</div>`);
  ui.on('rpgo',startShift);ui.on('rpsh',shop)}
 function shop(){const ui=U();let h=`<h1>🛒 Tienda</h1><div class="ln">💰 ${ui.money(G.pesos)}</div><div class="cars">`;
  for(const v of VEH){const own=G.own.includes(v.id);h+=`<div class="car ${G.cur===v.id?'on':''}"><b>${v.name}</b><div style="font-size:12px;opacity:.8">${v.d}</div>${own?(G.cur===v.id?'<div>✔ En uso</div>':ui.btn('rpu_'+v.id,'Usar','b2')):ui.btn('rpb_'+v.id,ui.money(v.price))}</div>`}
  h+='</div><div class="cars">';for(const [k,n,dsc,pr] of UPS){const l=G.up[k]||0;h+=`<div class="car"><b>${n}</b><div style="font-size:12px;opacity:.8">${dsc}<br>Nivel ${l}/3</div>${l<3?ui.btn('rpm_'+k,ui.money(pr[l])):'<div>✔ Máximo</div>'}</div>`}
  h+='</div>'+ui.btn('rpbk','⬅ Volver','b2');ui.scr(h);
  for(const v of VEH){ui.on('rpu_'+v.id,()=>{G.cur=v.id;save();shop()});ui.on('rpb_'+v.id,()=>{if(G.pesos<v.price){ui.big('Te falta lana');setTimeout(()=>ui.big(''),1000);return}G.pesos-=v.price;G.own.push(v.id);G.cur=v.id;save();shop()})}
  for(const [k,,,pr] of UPS)ui.on('rpm_'+k,()=>{const l=G.up[k]||0;if(G.pesos<pr[l]){ui.big('Te falta lana');setTimeout(()=>ui.big(''),1000);return}G.pesos-=pr[l];G.up[k]=l+1;save();shop()});
  ui.on('rpbk',title)}
 try{const _st=step;step=function(dt){const r=_st.apply(this,arguments);try{if(document.body.classList.contains('rp'))stepR(Math.min(.1,dt||0))}catch(_){}return r};window.step=step}catch(_){}
 return {get G(){return G},R,title,shop,startShift,endShift,step:stepR,newOrder,rescue,VEH};
})();
try{window.REP703=REP703}catch(_){}
