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
 /* portales: Poki o CrazyGames (el que esté cargado); sin ninguno, no pasa nada */
 const CGS=()=>window.CrazyGames&&window.CrazyGames.SDK;
 const PK={ok:false,cg:false,init(){try{if(window.PokiSDK)PokiSDK.init().then(()=>{PK.ok=true;try{PokiSDK.gameLoadingFinished()}catch(_){}}).catch(()=>{PK.ok=true});else if(CGS())Promise.resolve(CGS().init()).then(()=>{PK.ok=true;PK.cg=true}).catch(()=>{})}catch(_){}},
  start(){try{if(!PK.ok)return;if(PK.cg)CGS().game.gameplayStart();else PokiSDK.gameplayStart()}catch(_){}},stop(){try{if(!PK.ok)return;if(PK.cg)CGS().game.gameplayStop();else PokiSDK.gameplayStop()}catch(_){}},
  brk(){try{if(PK.ok){M.ads++;if(PK.cg)return new Promise(res=>{let done=0;const f=()=>{if(!done){done=1;try{if(window.Howler)Howler.mute(false)}catch(_){}res()}};try{CGS().ad.requestAd('midgame',{adStarted:()=>{try{if(window.Howler)Howler.mute(true)}catch(_){}},adFinished:f,adError:f})}catch(_){f()}setTimeout(f,40000)});return PokiSDK.commercialBreak().catch(()=>{})}}catch(_){}return Promise.resolve()}};
 /* ---------- carreras ---------- */
 /* 24 carreras en 4 capítulos. s0 se busca solo: el tramo limpio (sin tierra sobre el asfalto) más cercano a «at» (0 = inicio de la calle, 1 = final) */
 const PER=window.RB_MODO==='persecucion';
 const CAP=PER?['Capítulo 1 · Primera huida','Capítulo 2 · Operativo Circuito','Capítulo 3 · Rumbo a Puebla']:['Capítulo 1 · La calle','Capítulo 2 · El Circuito','Capítulo 3 · Carretera a Puebla','Capítulo 4 · La Liga de Puebla'];
 const RR=[
  ['reforma',1200,.45,'La Potra','🐎','¿Tú con ese coche de tu tío? Si me ganas en Reforma, te dejo correr con los grandes.',1],
  ['insurgentes',1800,.2,'El Chacal','🐺','Insurgentes es la avenida más larga de la ciudad. Aquí no hay atajos, chavo.',1],
  ['viaducto',2000,.1,'Los Gemelos','👯','Somos dos. Uno te cierra y el otro te gana.',2],
  ['tlalpan',2000,.05,'Doña Nitro','👵','Llevo cuarenta años corriendo en Tlalpan, mijo. Ponte el cinturón.',1],
  ['segundo',1700,0,'El Fantasma','👻','Nadie me ha visto la cara. En el Segundo Piso solo me ven las calaveras.',1],
  ['peri',3000,.4,'El Rey de Reforma','👑','Llegaste lejos. Pero el Periférico es mío. Si me ganas, la CDMX es tuya.',3],
  ['ci',2200,0,'El Profe','🤓','Ya ganaste la calle. Ahora aprende a correr en el Circuito: aquí se usa la cabeza.',1],
  ['ejecentral',2000,.1,'La Güera','💅','Dicen que eres el nuevo rey. En el Eje Central nadie es rey más de una noche.',2],
  ['divnorte',2400,.2,'El Taquero','🌮','De día vendo tacos, de noche gano carreras. Hoy te toca de los dos.',1],
  ['constituyentes',1300,.1,'Los Juniors','🕶️','Nuestros papás nos compraron los coches. A ti te los dio la calle. A ver.',3,350],
  ['ci',2600,.55,'El Taxista','🚕','Treinta años manejando en la CDMX. Me sé cada bache de memoria.',2],
  ['insurgentes',2000,.65,'La Jefa del Circuito','🦂','Te vi correr. No estás mal. Pero conmigo se acaba tu suerte.',3],
  ['autopista',3000,.05,'El Trailero','🚛','En la carretera a Puebla mando yo. Aquí los chilangos se quedan atrás.',1,1000],
  ['autopista',3000,.35,'Las Hermanas Lobo','🐺','Somos de Puebla y venimos por ti. Ni te despidas de la ciudad.',2,3900],
  ['texmelucan',2200,.1,'El Tlaxcalteca','🏔️','Dicen que Tlaxcala no existe. Ahorita vas a ver que sí.',1],
  ['autopista',3000,.65,'Don Volantazo','🧔','He corrido esta autopista desde antes de que nacieras.',2],
  ['pecol',3000,0,'La Poblana','🌶️','Bienvenido a Puebla. Aquí el mole pica y las carreras también.',2],
  ['autopista',3200,.85,'Los Mecánicos','🔧','Le movimos todo al motor. ¿Y tú? ¿Nada más le echaste gasolina?',3],
  ['atlixcayotl',1500,.3,'El Universitario','🎓','Estudio ingeniería en Cholula. Ya calculé cómo te voy a ganar.',1],
  ['11sur',1800,.2,'La Barbie del 11','💗','Rosa por fuera, motor V6 por dentro. No te confíes.',2],
  ['pecol',3000,.45,'El Charro','🤠','En Puebla se corre con orgullo. ¿Tú con qué corres?',2],
  ['atlixcayotl',1500,.6,'Los de Angelópolis','💼','Tenemos más dinero que tú, más coches que tú y más ganas que tú.',3],
  ['11sur',1800,.6,'La Tía Rosa','👵','Mi sobrino me dijo que eres bueno. Vamos a ver si es cierto.',2],
  ['pecol',3200,.8,'El Rey de Puebla','🦅','La CDMX te coronó. Pero para ser leyenda tienes que ganarme a mí.',3]];
 const RRP=[
  ['reforma',1200,.45,'Los del Ángel','🏍️','Arrancón tranquilo en Reforma… si no llega la tira. Dicen que el Comandante Ortega anda rondando.',1],
  ['insurgentes',1800,.2,'La Chata','🚗','Si ves luces rojas y azules, no te pares. Nadie se para.',1],
  ['viaducto',2000,.1,'Los Primos','👬','El Viaducto es para escapar: largo, rápido y sin semáforos.',2],
  ['tlalpan',2000,.05,'El Güero','😎','Ortega ya sabe tu nombre, chavo. Bienvenido al club.',2],
  ['segundo',1700,0,'Doña Nitro','👵','En el Segundo Piso no hay dónde esconderse. Solo pisa a fondo.',2],
  ['peri',3000,.4,'El Rey de Reforma','👑','Hoy corre todo el Periférico… y toda la policía detrás de nosotros.',3],
  ['ci',2200,0,'El Profe','🤓','Operativo en el Circuito: cerraron salidas. Hay que ser listo.',2],
  ['ejecentral',2000,.1,'La Güera','💅','Ortega puso un retén más adelante. A ver quién se atreve.',2],
  ['divnorte',2400,.2,'El Taquero','🌮','Si te agarran, te quitan el coche. Si ganas, te quedas con la gloria.',2],
  ['constituyentes',1300,.1,'Los Juniors','🕶️','A nosotros no nos paran, nuestros papás conocen al Comandante.',3,350],
  ['ci',2600,.55,'El Taxista','🚕','Treinta años esquivando patrullas. Sígueme si puedes.',2],
  ['insurgentes',2000,.65,'La Jefa del Circuito','🦂','Esta es la grande: todas las patrullas de la ciudad. Gana y sal de la CDMX.',3],
  ['autopista',3000,.05,'El Trailero','🚛','En la carretera ya no te sigue la de la ciudad… te sigue la de caminos.',2,1000],
  ['texmelucan',2200,.1,'El Tlaxcalteca','🏔️','Tlaxcala sí existe, y sus patrullas también.',2],
  ['pecol',3000,.45,'El Comandante Ortega','👮','Se acabó, chavo. Yo mismo te voy a detener… si me alcanzas a ganar, te dejo en paz.',3]];
 const COL=[0xe2a614,0x1f5fa8,0xc93a3a,0x8e44ad,0xdddddd,0xffc83a,0x2e7d32,0xf06292,0xff7043,0x212121,0xfdd835,0x6d4c41];
 const RACES=(PER?RRP:RR).map((a,i)=>({road:a[0],len:a[1],at:a[2],who:a[3],emo:a[4],line:a[5],n:Math.max(2,a[6]),cap:Math.floor(i/6),prize:Math.round(3000*Math.pow(1.12,i)/100)*100,base:25+i*.55,s0:a[7]!=null?a[7]:null}));
 /* ---------- coches: 10 estándar y 10 automáticos del catálogo del juego ---------- */
 let CAT=null;function catalog(){if(CAT)return CAT;const ms=(GAR541.MODELS||[]).filter(m=>m.perf&&VP[m.vt]&&m.vt!=='truck'&&m.vt!=='moto');const sc_=m=>m.perf[0]*.55+m.perf[1]*.45;ms.sort((a,b)=>sc_(a)-sc_(b));
  const pick=[];for(let i=0;i<20;i++){const m=ms[Math.round(i*(ms.length-1)/19)];if(m&&!pick.includes(m))pick.push(m)}
  CAT=pick.map((m,i)=>{const caja=i%2?'auto':'std';const x=sc_(m);return {m:m.id,name:m.name,vt:m.vt,caja,perf:m.perf,price:Math.round((4000+Math.pow(x,4)*9000)*(caja==='auto'?1.3:1)/100)*100}});return CAT}
 const catOf=id=>catalog().find(c=>c.m===id)||catalog()[0];
 const UPS=[['e','Motor','Más aceleración',4],['t','Velocidad','Más velocidad máxima',3],['b','Frenos','Frenas en menos metros',3]];
 /* dinero de cada carrera: pagas la inscripcion; 1o premio gordo, 2o y 3o tambien ganan */
 const feeOf=c=>Math.max(300,Math.round(c.prize*.1/50)*50);const payOf=(c,place)=>place===1?c.prize:place===2?Math.round(c.prize*.55/50)*50:place===3?Math.round(c.prize*.33/50)*50:0;
 const upCost=(c,key,lvl)=>Math.max(300,Math.round(c.price*(key==='e'?.09:.07)*(lvl+1)/50)*50);
 const SAVE=PER?'per701':'arr700b';const NEW=()=>({lvl:0,pesos:0,own:[],cur:0});let G=NEW();try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');if(s&&s.own&&s.own.length)G=Object.assign(NEW(),s)}catch(_){}
 const mine=()=>G.own[G.cur]||G.own[0];
 const save=()=>{try{localStorage.setItem(SAVE,JSON.stringify(G))}catch(_){}};
 const R={on:false,step:'',rivals:[],rings:[],cps:[],cpi:0,finished:0,t:0,count:0,race:null,k:null};
 const OX=()=>V.OX,OZ=()=>V.OZ;
 const road=id=>V.ROADS.find(r=>r.id===id);
 function laneP(r,s,lane){const q=V.sampleAt(r,s);const K=V.SPEC(r)||{};const lat=((K.med||0)/2+(K.lw||3.4)*(lane+.5));return {x:q.u+q.nx*lat+OX(),z:q.v+q.nz*lat+OZ(),y:q.y,yaw:Math.atan2(-q.tz,q.tx),hw:V.halfW?V.halfW(r):8}}
 const nLanes=r=>{const K=V.SPEC(r)||{};return Math.max(2,Math.min(3,(K.lanes&&K.lanes.length)||2))};
 let RG=null;function ring(p,col){if(!RG)RG=new THREE.TorusGeometry(4.2,.35,8,24);const m=new THREE.Mesh(RG,new THREE.MeshBasicMaterial({color:col||0xffc83a,transparent:true,opacity:.8}));m.position.set(p.x,p.y+3.2,p.z);m.rotation.y=p.yaw+Math.PI/2;sc.add(m);R.rings.push(m);return m}
 const COPS=[];let LB=null;
 function copMesh(k){try{if(!LB){LB=[new THREE.MeshBasicMaterial({color:0xff2030}),new THREE.MeshBasicMaterial({color:0x2050ff}),new THREE.MeshBasicMaterial({color:0x331014}),new THREE.MeshBasicMaterial({color:0x101433})]}const g=new THREE.BoxGeometry(.5,.14,.28);const a=new THREE.Mesh(g,LB[0]),b=new THREE.Mesh(g,LB[1]);a.position.set(-.3,1.55,0);b.position.set(.3,1.55,0);k.g.add(a);k.g.add(b);k.lb=[a,b]}catch(e){err('torreta',e)}}
 function clearCops(){for(const c of COPS)try{sc.remove(c.k.g);const j=CARS.indexOf(c.k);if(j>=0)CARS.splice(j,1)}catch(_){}COPS.length=0}
 function clear(){clearCops();for(const m of R.rings)try{sc.remove(m)}catch(_){}R.rings=[];for(const rv of R.rivals)try{sc.remove(rv.k.g);const i=CARS.indexOf(rv.k);if(i>=0)CARS.splice(i,1)}catch(_){}R.rivals=[]}
 /* ---------- interfaz ---------- */
 const css=document.createElement('style');css.textContent=`#a7{position:fixed;inset:0;z-index:99990;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 30%,#2a1a3acc,#07070bee);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#f6f1e7;text-align:center;padding:16px}
 #a7 .bx{max-width:560px;width:100%;max-height:100%;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px 0}#a7 h1{font:900 clamp(40px,11vh,84px)/1 system-ui;margin:0 0 6px;color:#ffd166;text-shadow:0 4px 0 #e94f37;letter-spacing:.02em}#a7 .sub{opacity:.75;letter-spacing:.2em;font-size:12px;margin-bottom:18px}
 #a7 .emo{font-size:56px;line-height:1}#a7 .who{font-weight:800;font-size:22px;margin:6px 0}#a7 .ln{font-size:16px;opacity:.9;margin:0 0 16px;line-height:1.4}
 #a7 button{font:800 18px system-ui;border:0;border-radius:14px;padding:14px 26px;margin:6px;background:#ffd166;color:#1b1206;cursor:pointer;touch-action:manipulation}#a7 button.b2{background:#ffffff22;color:#fff}
 #a7 .cars{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0 14px}#a7 .car{padding:10px 12px;border-radius:12px;background:#ffffff14;font-size:14px;min-width:120px}#a7 .car.on{outline:3px solid #ffd166}#a7 .car.lk{opacity:.4}
 #a7big{position:fixed;left:50%;top:34%;transform:translate(-50%,-50%);z-index:99975;color:#fff;font:900 clamp(48px,16vh,120px) system-ui;text-shadow:0 4px 12px #000;pointer-events:none}
 #a7hud{position:fixed;bottom:max(10px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:99970;background:#000a;color:#fff;font:800 15px system-ui;padding:6px 14px;border-radius:20px;pointer-events:none;white-space:nowrap}
 body.a7 #rb540deuda,body.a7 #rbmenu,body.a7 #mp553,body.a7 #ini,body.a7 #nv600,body.a7 #logro558,body.a7 #hud,body.a7 #rbgps,body.a7 #hp,body.a7 #gx,body.a7 #ph58b,body.a7 #gps625,body.a7 #drv621,body.a7 #rb59surf,body.a7 #rb537Graphics{display:none!important} body.a7 #rb531-next{display:none!important} body.a7 #drift617{display:none!important} body.a7 #ts{display:none!important}`;document.head.appendChild(css);
 const $=id=>document.getElementById(id);
 function scr(html){let d=$('a7');if(!d){d=document.createElement('div');d.id='a7';document.body.appendChild(d)}d.innerHTML='<div class="bx">'+html+'</div>';d.style.display='flex';try{BUSY58=true}catch(_){}return d}
 function hideScr(){const d=$('a7');if(d)d.style.display='none';try{BUSY58=false}catch(_){}}
 function big(t){let b=$('a7big');if(!b){b=document.createElement('div');b.id='a7big';document.body.appendChild(b)}b.textContent=t;b.style.display=t?'block':'none'}
 function hud(t){let b=$('a7hud');if(!b){b=document.createElement('div');b.id='a7hud';document.body.appendChild(b)}b.textContent=t||'';b.style.display=t?'block':'none'}
 const btn=(id,txt,cls)=>`<button id="${id}" class="${cls||''}">${txt}</button>`;
 function on(id,fn){const b=$(id);if(b)b.onclick=e=>{e.preventDefault();try{snd('coin')}catch(_){}fn()}}
 const money=n=>'$'+Math.round(n).toLocaleString('es-MX');
 const bars=c=>{const b=(v,t)=>`<div style="display:flex;align-items:center;gap:6px;font-size:11px;opacity:.85"><span style="width:62px;text-align:left">${t}</span><i style="display:block;height:6px;border-radius:3px;background:#ffd166;width:${Math.round(Math.min(1.5,v)/1.5*90)}px"></i></div>`;return b(c.perf[1],'Velocidad')+b(c.perf[0],'Aceleración')+b(c.perf[2],'Manejo')+b(c.perf[3],'Frenos')};
 const cajaTxt=c=>c.caja==='std'?'⚙️ Estándar':'🅰️ Automático';
 function title(){PK.stop();const has=G.own.length>0;const nx=Math.min(G.lvl,RACES.length-1);
  scr((PER?`<h1>PERSECUCIÓN</h1><div class="sub">CDMX · PUEBLA · ${RACES.length} CARRERAS</div><div class="ln">Arrancones callejeros… hasta que llega la policía.<br>Gana la carrera sin que te detengan.</div>`:`<h1>ARRANCÓN</h1><div class="sub">CDMX · PUEBLA · 24 CARRERAS</div><div class="ln">De las calles de la CDMX a la Liga de Puebla.<br>Gana, mejora tu coche y cómprate otros.</div>`)+`${has?btn('a7go','▶ Seguir · carrera '+(nx+1)):btn('a7start','▶ Jugar')}${has?btn('a7tal','🔧 Taller','b2'):''}${has&&G.lvl>=5?btn('a7ag','🚗 Agencia','b2'):''}${has?btn('a7new','Empezar de nuevo','b2'):''}`);
  on('a7go',()=>intro(nx));on('a7start',pickStarter);on('a7tal',taller);on('a7ag',agencia);on('a7new',confirmNew)}
 function confirmNew(){scr(`<div class="who">¿Empezar de nuevo?</div><div class="ln">Pierdes tus coches, tu dinero y tu avance.</div>${btn('a7y','Sí, de nuevo')}${btn('a7no','No','b2')}`);on('a7y',()=>{G=NEW();save();pickStarter()});on('a7no',title)}
 function pickStarter(){const C=catalog();const a=C.find(c=>c.caja==='std'),b=C.find(c=>c.caja==='auto');const card=c=>`<div class="car" data-m="${c.m}" style="min-width:180px">🚗 <b>${c.name}</b><br><small>${cajaTxt(c)}</small><div style="margin-top:6px">${bars(c)}</div></div>`;
  const d=scr(`<div class="sub">TU PRIMER COCHE</div><div class="who">¿Estándar o automático?</div><div class="ln" style="font-size:14px">El estándar es más barato de mantener; el automático cambia solo, y mejor.</div><div class="cars">${card(a)}${card(b)}</div>`);
  d.querySelectorAll('.car').forEach(e=>e.onclick=()=>{G=NEW();G.own=[{m:e.dataset.m,up:{e:0,t:0,b:0},col:null}];G.cur=0;save();intro(0)})}
 function taller(){const o=mine(),c=catOf(o.m);const rows=UPS.map(([k,nm,ds,mx])=>{const l=o.up[k]||0;const full=l>=mx;const cost=upCost(c,k,l);return `<div class="car" style="display:flex;justify-content:space-between;align-items:center;gap:8px;text-align:left;margin:0 0 6px"><div><b>${nm}</b> ${'●'.repeat(l)}${'○'.repeat(mx-l)}<br><small>${ds}</small></div>${full?'<small>Al máximo</small>':btn('u_'+k,money(cost),G.pesos>=cost?'':'b2')}</div>`}).join('');
  const own=G.own.length>1?`<div class="sub" style="margin:10px 0 4px">TUS COCHES</div><div class="cars">${G.own.map((x,i)=>`<div class="car ${i===G.cur?'on':''}" data-i="${i}">${catOf(x.m).name}<br><small>${cajaTxt(catOf(x.m))}</small></div>`).join('')}</div>`:'';
  const cols=COL.slice(0,8).map(cl=>`<i data-c="${cl}" style="display:inline-block;width:26px;height:26px;border-radius:50%;margin:3px;background:#${cl.toString(16).padStart(6,'0')};cursor:pointer"></i>`).join('');
  const d=scr(`<div class="who">🔧 Taller · ${c.name}</div><div class="ln" style="font-size:14px">${cajaTxt(c)} · Tienes ${money(G.pesos)}</div>${rows}<div class="sub" style="margin:8px 0 2px">PINTURA · $200</div><div>${cols}</div>${own}${btn('a7back','Listo')}`);
  for(const [k,,,mx] of UPS)on('u_'+k,()=>{const l=o.up[k]||0,cost=upCost(c,k,l);if(l<mx&&G.pesos>=cost){G.pesos-=cost;o.up[k]=l+1;save()}taller()});
  d.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{if(G.pesos>=200){G.pesos-=200;o.col=+e.dataset.c;save();taller()}});
  d.querySelectorAll('.car[data-i]').forEach(e=>e.onclick=()=>{G.cur=+e.dataset.i;save();taller()});on('a7back',title)}
 function agencia(){if(G.lvl<5){scr(`<div class="who">🔒 Agencia cerrada</div><div class="ln">Gana las primeras 5 carreras para poder comprar coches. Mientras, mejora el tuyo en el taller.</div>${btn('a7back','Listo')}`);on('a7back',title);return}
  const col=cj=>'<div style="flex:1;min-width:170px"><div class="sub" style="margin:0 0 6px">'+(cj==='std'?'⚙️ ESTÁNDAR':'🅰️ AUTOMÁTICO')+'</div>'+catalog().filter(c=>c.caja===cj).map(c=>{const has=G.own.some(o=>o.m===c.m);return `<div class="car" data-m="${c.m}" style="margin:0 0 8px;text-align:left">${has?'✅':'🚗'} <b>${c.name}</b> · ${has?'Tuyo':money(c.price)}<div style="margin-top:4px">${bars(c)}</div></div>`}).join('')+'</div>';
  const d=scr(`<div class="who">🚗 Agencia</div><div class="ln" style="font-size:14px">Tienes ${money(G.pesos)}. Los estándar cuestan menos; los automáticos cambian mejor.</div><div style="display:flex;gap:12px;max-height:56vh;overflow:auto;text-align:left">${col('std')}${col('auto')}</div>${btn('a7back','Listo')}`);
  d.querySelectorAll('.car[data-m]').forEach(e=>e.onclick=()=>{const c=catOf(e.dataset.m);const j=G.own.findIndex(o=>o.m===c.m);if(j>=0){G.cur=j;save();toast('Ahora usas el '+c.name);return}if(G.pesos<c.price){toast('Te faltan '+money(c.price-G.pesos));return}G.pesos-=c.price;G.own.push({m:c.m,up:{e:0,t:0,b:0},col:null});G.cur=G.own.length-1;save();agencia()});on('a7back',title)}
 function intro(i){const c=RACES[i];scr(`<div class="sub">${CAP[c.cap].toUpperCase()} · CARRERA ${i+1} DE ${RACES.length}</div><div class="emo">${c.emo}</div><div class="who">${c.who}</div><div class="ln">«${c.line}»</div>${PER?(copsIn(i)?'<div class="ln" style="color:#ff8080;font-weight:800">🚨 Zona caliente: puede llegar la policía</div>':'<div class="ln" style="opacity:.7">🌙 Noche tranquila: sin policía a la vista</div>'):''}<div class="ln" style="font-size:14px;opacity:.8">Inscripción ${money(feeOf(c))} · 🥇 ${money(payOf(c,1))} · 🥈 ${money(payOf(c,2))} · 🥉 ${money(payOf(c,3))}<br>Tu coche: ${catOf(mine().m).name} · Tienes ${money(G.pesos)}</div>${btn('a7run','🏁 ¡Vamos!')}${btn('a7tal','🔧 Taller','b2')}${btn('a7t','Menú','b2')}`);on('a7run',()=>{hideScr();start(i)});on('a7tal',taller);on('a7t',title)}
 /* ---------- arrancar una carrera ---------- */
 /* quita del asfalto lo que no debe estar ahí (árboles y adornos sobre los carriles); los del camellón se quedan */
 const M4=new THREE.Matrix4(),V3=new THREE.Vector3(),ZERO=new THREE.Matrix4().makeScale(0,0,0);
 function clearLanes(){try{const r=R.r;if(!r)return;const K=V.SPEC(r)||{};const hw=V.halfW(r),med=(K.med||0)/2;const pts=[];for(let s=R.s0-60;s<=R.s1+80;s+=5){const q=V.sampleAt(r,s);pts.push([q.u+OX(),q.v+OZ(),q.nx,q.nz])}
   let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of pts){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}x0-=hw+4;x1+=hw+4;z0-=hw+4;z1+=hw+4;let n=0;sc.traverse(o=>{if(!o.isInstancedMesh)return;const key=r.id+R.s0;if(o.userData.c700===key)return;o.userData.c700=key;let ch=0;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M4);V3.setFromMatrixPosition(M4).applyMatrix4(o.matrixWorld);if(V3.x<x0||V3.x>x1||V3.z<z0||V3.z>z1)continue;let bd=1e9,bp=null;for(const q of pts){const d=(q[0]-V3.x)**2+(q[1]-V3.z)**2;if(d<bd){bd=d;bp=q}}if(bd>(hw+3)**2)continue;const lat=Math.abs((V3.x-bp[0])*bp[2]+(V3.z-bp[1])*bp[3]);if(lat>med-.4&&lat<hw+.6){o.setMatrixAt(i,ZERO);ch++}}if(ch){o.instanceMatrix.needsUpdate=true;n+=ch}});M.cleared=(M.cleared||0)+n}catch(e){err('carriles',e)}}
 function cleanS0(r,c){if(c.s0!=null)return c.s0;const L=r.pts.at(-1).s,hw=V.halfW(r);const bad=[];for(let s=0;s<=L;s+=4){const q=V.sampleAt(r,s);for(const f of [-.9,0,.9])if(V.Ht(q.u+q.nx*hw*f,q.v+q.nz*hw*f)-q.y>.05){bad.push(s);break}}
  let len=Math.min(c.len,L-200);for(;len>=900;len-=200){const want=100+(L-200-len)*c.at;let best=null,bd=1e9;for(let s0=100;s0+len<=L-100;s0+=50){if(bad.some(b=>b>=s0-20&&b<=s0+len+20))continue;const d=Math.abs(s0-want);if(d<bd){bd=d;best=s0}}if(best!=null){c.len=len;return c.s0=best}}c.len=Math.min(c.len,L-200);return c.s0=Math.max(100,Math.min(L-100-c.len,(L-c.len)*c.at))}
 function start(i){try{const c=RACES[i],r=road(c.road);if(!r)throw new Error('no hay calle '+c.road);clear();R.race=c;R.i=i;R.r=r;R.s0=cleanS0(r,c);R.s1=R.s0+c.len;R.fee=G.pesos>=feeOf(c)?feeOf(c):0;G.pesos-=R.fee;save();
   try{VIDA625.off=true;if(VIDA625.clearAll)VIDA625.clearAll()}catch(_){}try{POLI626.setLevel(0)}catch(_){}S.wanted=0;
   /* tu coche en el carril de en medio */const nl=nLanes(r);const p=laneP(r,R.s0,1);const own=mine(),car=catOf(own.m);
   {try{if(DRV)exitCar0()}catch(_){}try{if(R.k){sc.remove(R.k.g);const j=CARS.indexOf(R.k);if(j>=0)CARS.splice(j,1)}}catch(_){}const k=rbVehicle(car.vt,p.x,p.z,null,true);k.m541=car.m;if(own.col!=null)k.c541=own.col;k.upgrades=Object.assign(k.upgrades||{},{engine:own.up.e||0});k.mods543=Object.assign(k.mods543||{},{trn:own.up.t||0,brk:own.up.b||0,armor:0});try{GAR541.scan()}catch(_){}k.transmission531=car.caja==='std'?'manual':'automatic';globalThis.__rbTestAuto541=car.caja!=='std';R.k=k;P.x=p.x;P.z=p.z;try{enterCar(k)}catch(e){err('subir',e)}}
   const k=R.k;const std=car.caja==='std';globalThis.__rbTestAuto541=!std;k.transmission531=std?'manual':'automatic';try{DRV.man=std?1:0}catch(_){}k.g.position.set(p.x,p.y+.05,p.z);k.g.rotation.y=p.yaw;P.x=p.x;P.z=p.z;P.y=p.y;try{DRV.v=0}catch(_){}try{k.v=0}catch(_){}try{k.dmg=0;k.hp=100}catch(_){}
   /* rivales: más rápidos carrera tras carrera, y parejos con lo que le has metido a tu coche */const pw=car.perf[1]*(1+.06*(own.up.t||0))*.6+car.perf[0]*(1+.12*(own.up.e||0))*.4;const RV=catalog().slice(-10);
   for(let j=0;j<c.n;j++){const lane=j===0?(nl>2?2:0):(j===1?0:Math.min(nl-1,2));const q=laneP(r,R.s0-(j>0?6:0),lane);const kk=rbVehicle('sedan',q.x,q.z,null,true);const rm=RV[(i*3+j*5)%RV.length];if(rm&&rm.vt==='sedan')kk.m541=rm.m;kk.c541=COL[(i+j*4)%COL.length];kk.lock552=1;kk.lock633=1;kk.g.position.y=q.y;kk.g.rotation.y=q.yaw;R.rivals.push({k:kk,name:c.who,s:R.s0-(j>0?6:0),v:0,lane,lt:lane,nl,vmax:(c.base-(j>0?1.2:0))*(1+(pw-1)*.55),done:0})}try{GAR541.scan()}catch(_){}
   R.cop={on:PER&&copsIn(i),at:R.s0+c.len*(.25+.1*((i*7)%3)),n:Math.min(4,1+Math.floor(i/4)),hits:0,max:3+c.cap,cd:0,slow:0,came:0,caught:0,blink:0};
   R.cps=[];for(let s=R.s0+250;s<R.s1;s+=250)R.cps.push(s);R.cps.push(R.s1);R.cpi=0;for(const s of R.cps)ring(laneP(r,s,1),s===R.s1?0xff3a3a:null);
   try{const f=laneP(r,R.s1,1);R.gpsLock=1;GPS625.setDest(f.x-OX(),f.z-OZ(),'🏁 Meta')}catch(_){}R.gpsLock=0;clearLanes();R.clT=0;R.finished=0;R.place=0;R.t=0;R.count=3.6;R.step='cuenta';R.on=true;M.races++;hud('Carrera '+(i+1)+'/'+RACES.length+' · '+c.who);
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
   if(R.cop&&R.cop.on&&me)copStep(dt,myS,me);if(R.step!=='carrera')return;
   const pos=1+R.rivals.filter(x=>x.s>myS).length;if(R.step==='carrera')hud(`${pos}º de ${R.rivals.length+1} · ${Math.max(0,Math.round(R.s1-myS))} m`+(R.cop&&R.cop.came?` · 🚨 Golpes ${R.cop.hits}/${R.cop.max}`:` · ${R.race.who}`));
   /* si todos los rivales llegaron y tú no, se acaba */if(R.finished===R.rivals.length&&R.t>8&&!R.waitT)R.waitT=R.t;if(R.waitT&&R.t-R.waitT>12){R.place=R.rivals.length+1;finish()}}}
 /* la policía llega solo en algunas carreras (y siempre en la final) */function copsIn(i){return i===RACES.length-1||i%3!==0}
 function copStep(dt,myS,me){const C=R.cop,r=R.r;
  if(!C.came&&myS>=C.at){C.came=1;big('🚨 ¡LA TIRA!');setTimeout(()=>{if(R.step==='carrera')big('')},1400);try{snd('whistle')}catch(_){}
   for(let j=0;j<C.n;j++){const lane=j%Math.max(1,nLanes(r));const q=laneP(r,Math.max(R.s0,myS-90-j*25),lane);const k=rbVehicle('sedan',q.x,q.z,null,true);k.m541='aurora';k.c541=0xf4f4f4;k.lock552=1;k.lock633=1;copMesh(k);COPS.push({k,s:Math.max(R.s0,myS-90-j*25),v:Math.abs(DRV.v||0)+4,lane,lt:lane})}try{GAR541.scan()}catch(_){}}
  if(!C.came)return;C.cd-=dt;C.blink+=dt;const on=Math.floor(C.blink*6)%2;
  const myV=Math.abs(DRV&&DRV.v||0);const K=V.SPEC(r)||{};const lw=K.lw||3.4;const q0=V.sampleAt(r,myS);const myLane=((me.x-OX()-q0.u)*q0.nx+(me.z-OZ()-q0.v)*q0.nz-(K.med||0)/2)/lw-.5;
  for(const c of COPS){if(c.k.lb){c.k.lb[0].material=on?LB[0]:LB[2];c.k.lb[1].material=on?LB[3]:LB[1]}
   const gap=myS-c.s;/* te persiguen: si van lejos aceleran fuerte; cerca, te igualan y se te pegan */const want=gap>120?myV*1.25+6:gap>25?myV*1.1+3:myV+2.5;c.v+=Math.max(-12*dt,Math.min(8*dt,want-c.v));
   /* se meten a tu carril para golpearte por detrás */if(gap<40)c.lt=Math.max(0,Math.min(nLanes(r)-1,myLane));const d=c.lt-c.lane;c.lane+=Math.sign(d)*Math.min(Math.abs(d),dt*1.6);
   c.s+=c.v*dt;if(c.s>myS-3.2&&Math.abs(c.lane-myLane)<.7){c.s=myS-3.2;c.v=Math.min(c.v,myV);
    if(C.cd<=0){C.cd=1.3;C.hits++;try{DRV.v*=.72}catch(_){}try{snd('thump')}catch(_){}try{if(typeof shake58==='function')shake58(.4)}catch(_){}}}
   const p=laneP(r,c.s,c.lane);c.k.g.position.set(p.x,p.y,p.z);c.k.g.rotation.y=p.yaw}
  /* te detienen: demasiados golpes, o te quedas casi parado con una patrulla pegada */const near=COPS.some(c=>myS-c.s<10);if(myV<4&&near)C.slow+=dt;else C.slow=Math.max(0,C.slow-dt);
  if(C.hits>=C.max||C.slow>3){C.caught=1;R.place=R.rivals.length+1;finish()}}
 function finish(){R.step='fin';R.on=false;R.waitT=0;PK.stop();hud('');const won=R.place===1,i=R.i,c=R.race;M.wins+=won?1:0;
  const pay=(R.cop&&R.cop.caught)?0:payOf(c,R.place);G.pesos+=pay;let gift=null;if(won){if(G.lvl<=i){G.lvl=i+1;if(i%6===5&&i<RACES.length-1){const cur=catOf(mine().m);gift=catalog().find(x=>!G.own.some(o=>o.m===x.m)&&x.price>cur.price);if(gift)G.own.push({m:gift.m,up:{e:0,t:0,b:0},col:null})}}}save();
  const unlocked=won&&i===4&&G.lvl===5;const capEnd=won&&(i%6===5);const last=won&&i===RACES.length-1;
  const show=()=>{if(last){scr(`<div class="emo">👑</div><h1>LEYENDA</h1><div class="ln">${PER?'Le ganaste a todos y al Comandante Ortega. Nadie te pudo detener.':'Ganaste las 24 carreras, de la CDMX a Puebla. Eres leyenda.'}<br>Ganaste $${G.pesos.toLocaleString('es-MX')} en total.</div><div class="ln" style="font-size:14px;opacity:.75">Ruta Brava · hecho en México con IA</div>${btn('a7t','Menú')}`);on('a7t',title);return}
   scr(`<div class="emo">${won?'🏆':'💨'}</div><div class="who">${won?'¡Ganaste!':(R.cop&&R.cop.caught?'🚔 ¡Te detuvieron!':'Llegaste '+R.place+'º')}</div><div class="ln">${won?'+'+money(pay)+(R.fee?' (inscripción −'+money(R.fee)+')':'')+(gift?'<br>🎁 ¡Te regalaron un '+gift.name+'! Ya está en tu taller.':'')+(unlocked?'<br>🔓 ¡Se abrió la Agencia! Ya puedes comprar coches.':'')+(capEnd?'<br>⭐ Terminaste '+CAP[c.cap]:''):(pay?'+'+money(pay)+' por el '+R.place+'º lugar<br>':'')+'«'+(['¿Eso es todo?','Vuelve cuando aprendas a manejar.','Casi, chavo. Casi.'][R.place%3])+'» — '+c.who}</div>${won?btn('a7n','▶ Siguiente'):btn('a7r','🔁 Otra vez')}${btn('a7g','🔧 Taller','b2')}${G.lvl>=5?btn('a7a','🚗 Agencia','b2'):''}${btn('a7t','Menú','b2')}`);
   on('a7n',()=>intro(Math.min(i+1,RACES.length-1)));on('a7r',()=>{hideScr();start(i)});on('a7g',taller);on('a7a',agencia);on('a7t',title)};
  setTimeout(()=>{clear();PK.brk().then(show)},won?1600:900);if(won)big('🏁');setTimeout(()=>big(''),1500)}
 /* ---------- reglas del modo: no te bajas, sin policía, sin armas ---------- */
 let exitCar0=null;try{const _x=exitCar;exitCar0=_x;exitCar=function(){if(document.body.classList.contains('a7'))return;return _x.apply(this,arguments)};window.exitCar=exitCar}catch(e){err('bajar',e)}
 try{const _st=step;step=function(dt){try{if(DRV&&DRV.k&&typeof VP!=='undefined'&&!VP[DRV.k.vt])DRV.k.vt='sedan'}catch(_){}const r=_st.apply(this,arguments);try{if(document.body.classList.contains('a7')){if(DRV&&DRV.k&&typeof VP!=='undefined'&&!VP[DRV.k.vt])DRV.k.vt='sedan';step7(Math.min(.1,dt||0));hideStory(Math.min(.1,dt||0));if(R.on){S.wanted=0;try{if(R.k&&R.k.dmg>60)R.k.dmg=60}catch(_){}}}}catch(e){err('paso',e)}return r};window.step=step}catch(e){err('paso',e)}
 try{const _sd=GPS625.setDest;GPS625.setDest=function(){if(document.body.classList.contains('a7')&&!R.gpsLock)return;return _sd.apply(this,arguments)}}catch(e){err('gps',e)}
 /* avisos de la historia del juego grande: fuera */let hsT=0;function hideStory(dt){hsT-=dt;if(hsT>0)return;hsT=2;try{for(const e of document.body.children){if(e.id==='a7'||e.id==='a7hud'||e.id==='a7big'||e.tagName==='CANVAS'||e.tagName==='SCRIPT')continue;const t=e.innerText||'';if(t.length<200&&/Prólogo|pulsa USAR|Habla con tu papá|DEUDA/.test(t))e.style.display='none'}}catch(_){}}
 /* ---------- arranque ---------- */
 function boot(){try{document.body.classList.add('a7');try{CARGA634.hide()}catch(_){}const ini=$('ini');if(ini)ini.style.display='none';try{MENU513.started=true}catch(_){}
   S.pj629=S.pj629||Object.assign(JSON.parse(JSON.stringify(PJ629.DEF)),{ok:1});RB.intro633={done:1,tiro:1};S.wp=[1,0,0];S.w=0;
   try{V.goNew('angel',true)}catch(e){err('mapa',e)}try{W537.state.t=2*24*W537.HOUR+1.5*W537.HOUR}catch(_){}try{VIDA625.off=true}catch(_){}
   try{GPS625.clear()}catch(_){}PK.init();if(window.RB_MODO==='reparto'&&window.REP703){document.body.classList.add('rp');REP703.title();return}title()}catch(e){err('boot',e)}}
 return {M,get G(){return G},catalog:()=>catalog(),R,RACES,boot,start,finish,title,PK,progressOf,UI:{scr,hideScr,big,hud,btn,on,money,laneP,road,exit0:()=>{try{if(DRV&&exitCar0)exitCar0()}catch(_){}}}};
})();
try{window.ARR700=ARR700}catch(_){}
try{setTimeout(()=>ARR700.boot(),50)}catch(_){}
