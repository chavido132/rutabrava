/* RUTA BRAVA · ARRANCÓN (juego corto de carreras para portales web: Poki)
   · Seis arrancones de madrugada en calles reales de la CDMX: Reforma, Insurgentes, Viaducto, Tlalpan, Segundo Piso y Periférico.
   · Historia corta: un chavo con un sedán normalito les gana a los reyes de cada calle hasta ser «el Rey de Reforma».
   · Sin armas, sin drogas, sin bajarse del coche: apto para todo público (requisito de los portales).
   · Ganar da dinero y desbloquea coches; el progreso se guarda en el navegador.
   · Kit de Poki: avisa cuándo terminó de cargar, cuándo empieza y termina cada carrera, y pide anuncio entre carreras. */
const ARR700=(()=>{
 const M={errors:[],races:0,wins:0,ads:0};const err=(w,e)=>{if(M.errors.length<8)M.errors.push(w+': '+(e&&e.message||e))};
 const V=VALLE624;
 /* ---------- Poki ---------- */
 const PK={ok:false,init(){try{if(window.PokiSDK)PokiSDK.init().then(()=>{PK.ok=true;try{PokiSDK.gameLoadingFinished()}catch(_){}}).catch(()=>{PK.ok=true})}catch(_){}},
  start(){try{if(PK.ok)PokiSDK.gameplayStart()}catch(_){}},stop(){try{if(PK.ok)PokiSDK.gameplayStop()}catch(_){}},
  brk(){try{if(PK.ok){M.ads++;return PokiSDK.commercialBreak().catch(()=>{})}}catch(_){}return Promise.resolve()}};
 /* ---------- carreras ---------- */
 const RACES=[
  {road:'reforma',s0:1800,len:1200,rivals:[['La Potra',0xe2a614,27,'golondrina']],emo:'🐎',who:'La Potra',line:'¿Tú con ese sedán de tu tío? Si me ganas en Reforma, te dejo correr con los grandes.',prize:800},
  {road:'insurgentes',s0:1200,len:1800,rivals:[['El Chacal',0x1f5fa8,29,'aurora']],emo:'🐺',who:'El Chacal',line:'Insurgentes es la avenida más larga de la ciudad. Aquí no hay atajos, chavo.',prize:1200},
  {road:'viaducto',s0:500,len:2000,rivals:[['Gemelo 1',0xc93a3a,30,'ejecutivo'],['Gemelo 2',0xc93a3a,30.5,'ejecutivo']],emo:'👯',who:'Los Gemelos',line:'Somos dos. Uno te cierra y el otro te gana. Así nos ha ido bien.',prize:1600},
  {road:'tlalpan',s0:400,len:2000,rivals:[['Doña Nitro',0x8e44ad,32,'horizonte']],emo:'👵',who:'Doña Nitro',line:'Llevo cuarenta años corriendo en Tlalpan, mijo. Ponte el cinturón.',prize:2200},
  {road:'segundo',s0:150,len:1700,rivals:[['El Fantasma',0xdddddd,33.5,'trueno']],emo:'👻',who:'El Fantasma',line:'Nadie me ha visto la cara. En el Segundo Piso solo me ven las calaveras.',prize:3000},
  {road:'peri',s0:3700,len:3000,rivals:[['El Rey',0xffc83a,35,'trueno'],['Escolta 1',0x333333,33,'ejecutivo'],['Escolta 2',0x333333,33,'ejecutivo']],emo:'👑',who:'El Rey de Reforma',line:'Llegaste lejos, chavo. Pero el Periférico es mío. Si me ganas, la ciudad es tuya.',prize:5000}];
 const CARS7=[{id:'sedan',name:'Brisa 1.6',m:'brisa',need:0,top:1,caja:'std'},{id:'sedan',name:'Quetzal Sport',m:'quetzal',need:2,top:1.12,caja:'std'},{id:'sedan',name:'Coupé Trueno',m:'trueno',need:4,top:1.22,caja:'std'},
  {id:'sedan',name:'Aurora LX',m:'aurora',need:0,top:1,caja:'auto'},{id:'sedan',name:'Horizonte Híbrido',m:'horizonte',need:2,top:1.12,caja:'auto'},{id:'sedan',name:'Ejecutivo V6',m:'ejecutivo',need:4,top:1.22,caja:'auto'}];
 const SAVE='arr700';let G={lvl:0,pesos:0,car:0};try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');if(s)G=Object.assign(G,s)}catch(_){}
 const save=()=>{try{localStorage.setItem(SAVE,JSON.stringify(G))}catch(_){}};
 const R={on:false,step:'',rivals:[],rings:[],cps:[],cpi:0,finished:0,t:0,count:0,race:null,k:null};
 const OX=()=>V.OX,OZ=()=>V.OZ;
 const road=id=>V.ROADS.find(r=>r.id===id);
 function laneP(r,s,lane){const q=V.sampleAt(r,s);const K=V.SPEC(r)||{};const lat=((K.med||0)/2+(K.lw||3.4)*(lane+.5));return {x:q.u+q.nx*lat+OX(),z:q.v+q.nz*lat+OZ(),y:q.y,yaw:Math.atan2(-q.tz,q.tx),hw:V.halfW?V.halfW(r):8}}
 const nLanes=r=>{const K=V.SPEC(r)||{};return Math.max(2,Math.min(3,(K.lanes&&K.lanes.length)||2))};
 let RG=null;function ring(p,col){if(!RG)RG=new THREE.TorusGeometry(4.2,.35,8,24);const m=new THREE.Mesh(RG,new THREE.MeshBasicMaterial({color:col||0xffc83a,transparent:true,opacity:.8}));m.position.set(p.x,p.y+3.2,p.z);m.rotation.y=p.yaw+Math.PI/2;sc.add(m);R.rings.push(m);return m}
 function clear(){for(const m of R.rings)try{sc.remove(m)}catch(_){}R.rings=[];for(const rv of R.rivals)try{sc.remove(rv.k.g);const i=CARS.indexOf(rv.k);if(i>=0)CARS.splice(i,1)}catch(_){}R.rivals=[]}
 /* ---------- interfaz ---------- */
 const css=document.createElement('style');css.textContent=`#a7{position:fixed;inset:0;z-index:99990;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 30%,#2a1a3acc,#07070bee);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#f6f1e7;text-align:center;padding:16px}
 #a7 .bx{max-width:520px;width:100%}#a7 h1{font:900 clamp(40px,11vh,84px)/1 system-ui;margin:0 0 6px;color:#ffd166;text-shadow:0 4px 0 #e94f37;letter-spacing:.02em}#a7 .sub{opacity:.75;letter-spacing:.2em;font-size:12px;margin-bottom:18px}
 #a7 .emo{font-size:56px;line-height:1}#a7 .who{font-weight:800;font-size:22px;margin:6px 0}#a7 .ln{font-size:16px;opacity:.9;margin:0 0 16px;line-height:1.4}
 #a7 button{font:800 18px system-ui;border:0;border-radius:14px;padding:14px 26px;margin:6px;background:#ffd166;color:#1b1206;cursor:pointer;touch-action:manipulation}#a7 button.b2{background:#ffffff22;color:#fff}
 #a7 .cars{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0 14px}#a7 .car{padding:10px 12px;border-radius:12px;background:#ffffff14;font-size:14px;min-width:120px}#a7 .car.on{outline:3px solid #ffd166}#a7 .car.lk{opacity:.4}
 #a7big{position:fixed;left:50%;top:34%;transform:translate(-50%,-50%);z-index:99975;color:#fff;font:900 clamp(48px,16vh,120px) system-ui;text-shadow:0 4px 12px #000;pointer-events:none}
 #a7hud{position:fixed;bottom:max(10px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:99970;background:#000a;color:#fff;font:800 15px system-ui;padding:6px 14px;border-radius:20px;pointer-events:none;white-space:nowrap}
 body.a7 #rb540deuda,body.a7 #rbmenu,body.a7 #mp553,body.a7 #ini,body.a7 #nv600,body.a7 #logro558,body.a7 #hud,body.a7 #rbgps,body.a7 #hp,body.a7 #gx,body.a7 #ph58b,body.a7 #gps625,body.a7 #drv621,body.a7 #rb59surf,body.a7 #rb537Graphics{display:none!important}`;document.head.appendChild(css);
 const $=id=>document.getElementById(id);
 function scr(html){let d=$('a7');if(!d){d=document.createElement('div');d.id='a7';document.body.appendChild(d)}d.innerHTML='<div class="bx">'+html+'</div>';d.style.display='flex';try{BUSY58=true}catch(_){}return d}
 function hideScr(){const d=$('a7');if(d)d.style.display='none';try{BUSY58=false}catch(_){}}
 function big(t){let b=$('a7big');if(!b){b=document.createElement('div');b.id='a7big';document.body.appendChild(b)}b.textContent=t;b.style.display=t?'block':'none'}
 function hud(t){let b=$('a7hud');if(!b){b=document.createElement('div');b.id='a7hud';document.body.appendChild(b)}b.textContent=t||'';b.style.display=t?'block':'none'}
 const btn=(id,txt,cls)=>`<button id="${id}" class="${cls||''}">${txt}</button>`;
 function on(id,fn){const b=$(id);if(b)b.onclick=e=>{e.preventDefault();try{snd('coin')}catch(_){}fn()}}
 function title(){PK.stop();scr(`<h1>ARRANCÓN</h1><div class="sub">CIUDAD DE MÉXICO · DE MADRUGADA</div><div class="ln">Seis calles. Seis reyes. Un sedán normalito.<br>Gánales a todos y la ciudad es tuya.</div>${btn('a7go',G.lvl>0?'▶ Seguir ('+(Math.min(G.lvl,5)+1)+'/6)':'▶ Jugar')}${G.lvl>0?btn('a7new','Empezar de nuevo','b2'):''}${btn('a7gar','🚗 Coches','b2')}`);
  on('a7go',()=>intro(Math.min(G.lvl,5)));on('a7new',()=>{G={lvl:0,pesos:0,car:0};save();intro(0)});on('a7gar',garage)}
 function garage(){const col=(cj,t)=>'<div style="flex:1;min-width:150px"><div class="sub" style="margin:0 0 6px">'+t+'</div>'+CARS7.map((c,i)=>{if(c.caja!==cj)return '';const lk=G.lvl<c.need;return `<div class="car ${i===G.car?'on':''} ${lk?'lk':''}" data-i="${i}" style="margin:0 0 8px">${lk?'🔒':'🚗'} ${c.name}<br><small>${lk?'Gana '+c.need+' carreras':'Velocidad '+Math.round(c.top*100)+'%'}</small></div>`}).join('')+'</div>';
  const d=scr(`<div class="who">Tus coches</div><div style="display:flex;gap:14px;justify-content:center;margin:8px 0 12px">${col('std','⚙️ ESTÁNDAR (CLUTCH)')}${col('auto','🅰️ AUTOMÁTICO')}</div>${btn('a7back','Listo')}`);d.querySelectorAll('.car').forEach(e=>e.onclick=()=>{const i=+e.dataset.i;if(G.lvl>=CARS7[i].need){G.car=i;save();garage()}});on('a7back',title)}
 function intro(i){const c=RACES[i];scr(`<div class="sub">CARRERA ${i+1} DE 6</div><div class="emo">${c.emo}</div><div class="who">${c.who}</div><div class="ln">«${c.line}»</div><div class="ln" style="font-size:14px;opacity:.7">Premio: $${c.prize.toLocaleString('es-MX')}</div>${btn('a7run','🏁 ¡Vamos!')}${btn('a7t','Menú','b2')}`);on('a7run',()=>{hideScr();start(i)});on('a7t',title)}
 /* ---------- arrancar una carrera ---------- */
 /* quita del asfalto lo que no debe estar ahí (árboles y adornos sobre los carriles); los del camellón se quedan */
 const M4=new THREE.Matrix4(),V3=new THREE.Vector3(),ZERO=new THREE.Matrix4().makeScale(0,0,0);
 function clearLanes(){try{const r=R.r;if(!r)return;const K=V.SPEC(r)||{};const hw=V.halfW(r),med=(K.med||0)/2;const pts=[];for(let s=R.s0-60;s<=R.s1+80;s+=5){const q=V.sampleAt(r,s);pts.push([q.u+OX(),q.v+OZ(),q.nx,q.nz])}
   let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of pts){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}x0-=hw+4;x1+=hw+4;z0-=hw+4;z1+=hw+4;let n=0;sc.traverse(o=>{if(!o.isInstancedMesh)return;const key=r.id+R.s0;if(o.userData.c700===key)return;o.userData.c700=key;let ch=0;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M4);V3.setFromMatrixPosition(M4).applyMatrix4(o.matrixWorld);if(V3.x<x0||V3.x>x1||V3.z<z0||V3.z>z1)continue;let bd=1e9,bp=null;for(const q of pts){const d=(q[0]-V3.x)**2+(q[1]-V3.z)**2;if(d<bd){bd=d;bp=q}}if(bd>(hw+3)**2)continue;const lat=Math.abs((V3.x-bp[0])*bp[2]+(V3.z-bp[1])*bp[3]);if(lat>med-.4&&lat<hw+.6){o.setMatrixAt(i,ZERO);ch++}}if(ch){o.instanceMatrix.needsUpdate=true;n+=ch}});M.cleared=(M.cleared||0)+n}catch(e){err('carriles',e)}}
 function start(i){try{const c=RACES[i],r=road(c.road);if(!r)throw new Error('no hay calle '+c.road);clear();R.race=c;R.i=i;R.r=r;R.s0=c.s0;R.s1=c.s0+c.len;
   try{VIDA625.off=true;if(VIDA625.clearAll)VIDA625.clearAll()}catch(_){}try{POLI626.setLevel(0)}catch(_){}S.wanted=0;
   /* tu coche en el carril de en medio */const nl=nLanes(r);const p=laneP(r,R.s0,1);const car=CARS7[G.car]||CARS7[0];
   {try{if(DRV)exitCar0()}catch(_){}try{if(R.k){sc.remove(R.k.g);const j=CARS.indexOf(R.k);if(j>=0)CARS.splice(j,1)}}catch(_){}const k=rbVehicle(car.id,p.x,p.z,null,true);if(car.m){k.m541=car.m;try{GAR541.scan()}catch(_){}}k.transmission531=car.caja==='std'?'manual':'automatic';globalThis.__rbTestAuto541=car.caja!=='std';R.k=k;R.kc=G.car;P.x=p.x;P.z=p.z;try{enterCar(k)}catch(e){err('subir',e)}}
   const k=R.k;const std=(CARS7[G.car]||CARS7[0]).caja==='std';globalThis.__rbTestAuto541=!std;k.transmission531=std?'manual':'automatic';try{DRV.man=std?1:0}catch(_){}k.g.position.set(p.x,p.y+.05,p.z);k.g.rotation.y=p.yaw;P.x=p.x;P.z=p.z;P.y=p.y;try{DRV.v=0}catch(_){}try{k.v=0}catch(_){}try{k.dmg=0;k.hp=100}catch(_){}
   /* rivales */c.rivals.forEach((rv,j)=>{const lane=j===0?(nl>2?2:0):(j===1?0:Math.min(nl-1,2));const q=laneP(r,R.s0-(j>0?6:0),lane);const kk=rbVehicle('sedan',q.x,q.z,null,true);if(rv[3])kk.m541=rv[3];kk.c541=rv[1];kk.lock552=1;kk.lock633=1;kk.g.position.y=q.y;kk.g.rotation.y=q.yaw;R.rivals.push({k:kk,name:rv[0],s:R.s0-(j>0?6:0),v:0,lane,lt:lane,nl,vmax:rv[2]*(1+(car.top-1)*.6),done:0})});try{GAR541.scan()}catch(_){}
   R.cps=[];for(let s=R.s0+250;s<R.s1;s+=250)R.cps.push(s);R.cps.push(R.s1);R.cpi=0;for(const s of R.cps)ring(laneP(r,s,1),s===R.s1?0xff3a3a:null);
   try{const f=laneP(r,R.s1,1);R.gpsLock=1;GPS625.setDest(f.x-OX(),f.z-OZ(),'🏁 Meta')}catch(_){}R.gpsLock=0;clearLanes();R.clT=0;R.finished=0;R.place=0;R.t=0;R.count=3.6;R.step='cuenta';R.on=true;M.races++;hud('Carrera '+(i+1)+'/6 · '+c.who);
   }catch(e){err('start',e);title()}}
 function progressOf(x,z){/* qué tan lejos vas sobre la calle (busca el punto más cercano del tramo) */const r=R.r;let best=R.s0,bd=1e18;for(let s=R.s0-50;s<=R.s1+50;s+=10){const q=V.sampleAt(r,s);const d=(q.u+OX()-x)**2+(q.v+OZ()-z)**2;if(d<bd){bd=d;best=s}}return best}
 function step7(dt){if(!R.on)return;const r=R.r;const me=DRV&&DRV.k?DRV.k.g.position:null;
  if(R.step==='cuenta'){R.count-=dt;try{DRV.v=0;if(DRV.k)DRV.k.v=0}catch(_){}const n=Math.ceil(R.count-.6);big(R.count>.6?String(n):'¡YA!');if(R.count<=.6&&!R.went){R.went=1;PK.start();try{snd('coin')}catch(_){}}if(R.count<=0){R.step='carrera';R.went=0;big('')}}
  if(R.step==='carrera'){R.t+=dt;R.clT+=dt;if(R.clT>2){R.clT=0;clearLanes()}const myS=me?progressOf(me.x,me.z):R.s0;
   for(const rv of R.rivals){if(rv.done)continue;const q1=V.sampleAt(r,rv.s),q2=V.sampleAt(r,rv.s+25);const curv=Math.abs(Math.atan2(q1.tx*q2.tz-q1.tz*q2.tx,q1.tx*q2.tx+q1.tz*q2.tz));
    /* carrera pareja: si vas muy atrás, aflojan; si vas adelante, aprietan */const gap=rv.s-myS;const rb=gap>90?.86:gap>45?.94:gap<-40?1.08:1;
    const vt=rv.vmax*rb*(1-Math.min(.45,curv*2.2));rv.v+=Math.max(-10*dt,Math.min(6*dt,vt-rv.v));
    if(me){const p=laneP(r,rv.s,rv.lane);const fx=q1.tx,fz=q1.tz;const rx=me.x-p.x,rz=me.z-p.z;const fw=rx*fx+rz*fz,lt=Math.abs(-rx*fz+rz*fx);
     /* si lo tapas, busca otro carril para rebasarte */if(fw>0&&fw<22&&lt<2.4&&Math.abs(rv.lt-rv.lane)<.05){const K=V.SPEC(r)||{};const lw=K.lw||3.4;const myLane=((-rx*fz+rz*fx)/lw)+rv.lane;const opts=[];for(let L=0;L<rv.nl;L++)if(Math.abs(L-myLane)>.9)opts.push(L);if(opts.length)rv.lt=opts.sort((a,b)=>Math.abs(a-rv.lane)-Math.abs(b-rv.lane))[0]}
     if(fw>0&&fw<7&&lt<1.9)rv.v=Math.min(rv.v,Math.abs(DRV&&DRV.v||0)*.9)}
    /* cambio de carril suave */if(rv.lt!==rv.lane){const d=rv.lt-rv.lane,st=Math.min(Math.abs(d),dt*1.3);rv.lane+=Math.sign(d)*st}
    rv.s+=rv.v*dt;if(rv.s>=R.s1){rv.done=++R.finished}}
   for(const rv of R.rivals){const p=laneP(r,Math.min(rv.s,R.s1+40),rv.lane);rv.k.g.position.set(p.x,p.y,p.z);rv.k.g.rotation.y=p.yaw}
   /* tus aros */if(me&&R.cpi<R.cps.length){const s=R.cps[R.cpi];if(myS>=s-6){const c=laneP(r,s,1);const ok=Math.hypot(me.x-c.x,me.z-c.z)<c.hw+10;if(ok){R.cpi++;try{snd('coin')}catch(_){}const ri=R.rings.shift();if(ri)try{sc.remove(ri)}catch(_){}if(R.cpi>=R.cps.length){R.place=1+R.rivals.filter(x=>x.done).length;finish()}}}}
   const pos=1+R.rivals.filter(x=>x.s>myS).length;if(R.step==='carrera')hud(`${pos}º de ${R.rivals.length+1} · ${Math.max(0,Math.round(R.s1-myS))} m · ${R.race.who}`);
   /* si todos los rivales llegaron y tú no, se acaba */if(R.finished===R.rivals.length&&R.t>8&&!R.waitT)R.waitT=R.t;if(R.waitT&&R.t-R.waitT>12){R.place=R.rivals.length+1;finish()}}}
 function finish(){R.step='fin';R.on=false;R.waitT=0;PK.stop();hud('');const won=R.place===1,i=R.i,c=R.race;M.wins+=won?1:0;
  if(won){G.pesos+=c.prize;if(G.lvl<=i)G.lvl=i+1;save()}
  const unlocked=CARS7.find(x=>x.need===G.lvl&&won&&G.lvl===i+1);const last=won&&i===5;
  const show=()=>{if(last){scr(`<div class="emo">👑</div><h1>REY DE REFORMA</h1><div class="ln">Le ganaste a los seis. Ahora todos en la CDMX te conocen.<br>Ganaste $${G.pesos.toLocaleString('es-MX')} en total.</div><div class="ln" style="font-size:14px;opacity:.75">Ruta Brava · hecho en México con IA</div>${btn('a7t','Menú')}`);on('a7t',title);return}
   scr(`<div class="emo">${won?'🏆':'💨'}</div><div class="who">${won?'¡Ganaste!':'Llegaste '+R.place+'º'}</div><div class="ln">${won?'+$'+c.prize.toLocaleString('es-MX')+(unlocked?'<br>🔓 Nuevo coche: '+unlocked.name:''):'«'+(['¿Eso es todo?','Vuelve cuando aprendas a manejar.','Casi, chavo. Casi.'][R.place%3])+'» — '+c.who}</div>${won?btn('a7n','▶ Siguiente'):btn('a7r','🔁 Otra vez')}${btn('a7g','🚗 Coches','b2')}${btn('a7t','Menú','b2')}`);
   on('a7n',()=>intro(Math.min(i+1,5)));on('a7r',()=>{hideScr();start(i)});on('a7g',garage);on('a7t',title)};
  setTimeout(()=>{clear();PK.brk().then(show)},won?1600:900);if(won)big('🏁');setTimeout(()=>big(''),1500)}
 /* ---------- reglas del modo: no te bajas, sin policía, sin armas ---------- */
 let exitCar0=null;try{const _x=exitCar;exitCar0=_x;exitCar=function(){if(document.body.classList.contains('a7'))return;return _x.apply(this,arguments)};window.exitCar=exitCar}catch(e){err('bajar',e)}
 try{const _st=step;step=function(dt){try{if(DRV&&DRV.k&&typeof VP!=='undefined'&&!VP[DRV.k.vt])DRV.k.vt='sedan'}catch(_){}const r=_st.apply(this,arguments);try{if(document.body.classList.contains('a7')){if(DRV&&DRV.k&&typeof VP!=='undefined'&&!VP[DRV.k.vt])DRV.k.vt='sedan';step7(Math.min(.1,dt||0));if(R.on){S.wanted=0;try{if(R.k&&R.k.dmg>60)R.k.dmg=60}catch(_){}}}}catch(e){err('paso',e)}return r};window.step=step}catch(e){err('paso',e)}
 try{const _sd=GPS625.setDest;GPS625.setDest=function(){if(document.body.classList.contains('a7')&&!R.gpsLock)return;return _sd.apply(this,arguments)}}catch(e){err('gps',e)}
 /* ---------- arranque ---------- */
 function boot(){try{document.body.classList.add('a7');try{CARGA634.hide()}catch(_){}const ini=$('ini');if(ini)ini.style.display='none';try{MENU513.started=true}catch(_){}
   S.pj629=S.pj629||Object.assign(JSON.parse(JSON.stringify(PJ629.DEF)),{ok:1});RB.intro633={done:1,tiro:1};S.wp=[1,0,0];S.w=0;
   try{V.goNew('angel',true)}catch(e){err('mapa',e)}try{W537.state.t=2*24*W537.HOUR+1.5*W537.HOUR}catch(_){}try{VIDA625.off=true}catch(_){}
   try{GPS625.clear()}catch(_){}PK.init();title()}catch(e){err('boot',e)}}
 return {M,G,R,RACES,boot,start,finish,title,PK,progressOf};
})();
try{window.ARR700=ARR700}catch(_){}
try{setTimeout(()=>ARR700.boot(),50)}catch(_){}
