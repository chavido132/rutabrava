/*M638*/const RARO638=(()=>{
 /* MISIONES RARAS («¿qué rollo con este pedo?»): chismes que te cuenta Xóchitl. Si vas, pasan cosas raras y ganas algo que sirve.
    1) El tamalero de las 3 a. m. · 2) La Llorona del Viaducto · 3) El Chupacabras de Ecatepec · 4) El ovni de Río Frío · 5) El Gallo Plateado (luchador) · 6) El Charro Negro · 7) La Planchada */
 const M={errors:[],done:0};const err=(w,e)=>{if(M.errors.length<6)M.errors.push(w+': '+(e&&e.message||e))};const V=VALLE624;
 const st=()=>{RB.raro638=RB.raro638||{done:{},known:{}};return RB.raro638};const hr=()=>{try{const c=W537.clock();return c.h+c.m/60}catch(_){return 12}};
 const fmt=n=>'$'+Math.round(n).toLocaleString('es-MX');
 function walkPt(road,frac,side){try{const r=V.ROADS.find(x=>x.id===road);if(!r)return null;const K=V.SPEC(r);const q=V.sampleAt(r,r.pts.at(-1).s*frac);const w=V.halfW(r)+((K&&K.walk)||2)*.5;return {u:q.u+q.nx*w*(side||1),v:q.v+q.nz*w*(side||1),y:q.y}}catch(e){err('punto',e);return null}}
 function nearCasa(dmin,dmax){try{const c=HIST540.locations.casa;const pu=c.x-V.OX,pv=c.z-V.OZ;for(const r of V.ROADS){if(r.kind==='hw'||r.kind==='ramp')continue;const K=V.SPEC(r);if(!(K.walk>0))continue;const L=r.pts.at(-1).s;for(let x=0;x<=L;x+=10){const q=V.sampleAt(r,x);const d=Math.hypot(q.u-pu,q.v-pv);if(d<dmin||d>dmax)continue;const w=V.halfW(r)+K.walk*.5;const u=q.u-q.nx*w,v=q.v-q.nz*w;if(!V.colHit(u,v,q.y+.9,.5))return {u,v,y:q.y}}}}catch(e){err('casa',e)}return null}
 const RW={/* premios */
  aguante:()=>{st().res=(st().res||0)+.15;toast('💪 Aguante +15%: te hacen menos daño')},
  pistola:()=>{try{S.wp[2]=1;S.mags=(S.mags||0)+60;S.w=2}catch(_){}st().oro=1;toast('🔫 Pistola dorada: la tuya ahora pega más fuerte')},
  chamarra:()=>{st().res=(st().res||0)+.25;toast('🧥 Chamarra blindada: −25% de daño')},
  cura:()=>{st().cura=1;toast('💚 Te curas solo poco a poco (regeneración)')},
  nada:()=>{},
  amuleto:()=>{st().res=(st().res||0)+.15;toast('🧿 Amuleto: −15% de daño')},
  mascara:()=>{st().res=(st().res||0)+.1;st().masc=1;try{S.pesos+=2000;upd()}catch(_){}toast('🎭 Máscara de plata: −10% de daño y $2,000 de la apuesta')}};
 /* menos daño con los premios */try{const _h=hurtP;hurtP=function(d){if(typeof d==='number'&&d>0){const r=Math.max(-.3,Math.min(.6,st().res||0));d=d*(1-r)}return _h.call(this,d)};window.hurtP=hurtP}catch(e){err('daño',e)}
 const MIS=[
  {id:'tamal',name:'El tamalero de las 3 a. m.',chisme:'«Dicen que a las 3 de la mañana pasa un tamalero por tu colonia que no hace ruido. El que se come uno de «los otros» amanece diferente. Yo no me los comería… pero tú sí, ¿verdad?»',
   pt:()=>nearCasa(80,200),hours:[2.5,4.5],emo:'🫔',
   run(ctx){say('🫔 Tamalero','«Tamales calientitos… ¿de rajas, de verde… o de los otros?» (te mira sin parpadear)',[['De los otros · $300',()=>{if((S.pesos||0)<300){toast('No te alcanza');return}S.pesos-=300;try{upd()}catch(_){}trip(()=>{say('🫔 …','Despiertas en la banqueta. El tamalero ya no está. Te sientes… más duro. Como si nada te doliera tanto.',[['¿Qué rollo con este pedo?',()=>finish('tamal','aguante')]])})}],['De rajas · $25',()=>{if((S.pesos||0)>=25){S.pesos-=25;try{upd()}catch(_){}}toast('🫔 Está bueno. Nada raro… esta vez.')}],['Nada']])}},
  {id:'llorona',name:'La Llorona del Viaducto',chisme:'«En el Viaducto, de noche, se oye a una señora llorando «¡ay, mis hijos!». Los taxistas no se paran. Dicen que si la sigues te lleva a algo que se perdió hace mucho.»',
   pt:()=>walkPt('viaducto',.35,1),hours:[22,4],emo:'👻',
   run(ctx){toast('😢 «¡Aaaay, mis hijooos!»… se aleja flotando. Síguela.');ctx.path=[walkPt('viaducto',.37,1),walkPt('viaducto',.39,1),walkPt('viaducto',.41,1)].filter(Boolean);ctx.i=0;ctx.mode='seguir'}},
  {id:'chupa',name:'El Chupacabras de Ecatepec',chisme:'«En los cerros de Ecatepec algo se está comiendo las gallinas. La gente dice que es el Chupacabras. Yo digo que es un vivo con disfraz. Si lo agarras, quién sabe qué traiga.»',
   pt:()=>walkPt('centralecat',.6,-1),hours:[20,5],emo:'🐐',
   run(ctx){toast('🐐 ¡Algo salió corriendo entre las casas! Agárralo.');ctx.mode='perseguir';ctx.t=0}},
  {id:'ovni',name:'El ovni de Río Frío',chisme:'«Los traileros de la autopista a Puebla dicen que en el bosque de Río Frío, de madrugada, baja una luz verde y se lleva a la gente un ratito. Regresan sanos… más sanos que antes, dicen.»',
   pt:()=>walkPt('autopista',.22,1),hours:[0,4.5],emo:'🛸',
   run(ctx){say('🛸 ???','Una luz verde te ilumina desde arriba. No puedes moverte. Se oye un zumbido…',[['…',()=>trip(()=>{say('🛸 …','Despiertas junto a la carretera. Tienes una marca rara en la mano y te sientes increíble: las heridas se te cierran solas.',[['¿Qué rollo con este pedo?',()=>finish('ovni','cura')]])})]])}},
  {id:'lucha',name:'El Gallo Plateado',chisme:'«En la Juárez, de noche, un luchador enmascarado reta a cualquiera a una carrerita. Se llama el Gallo Plateado. Si le ganas, te da su máscara y la lana de la apuesta. Nadie le ha ganado.»',
   pt:()=>walkPt('juarez',.5,1),hours:[19,23.5],emo:'🤼',
   run(ctx){say('🤼 Gallo Plateado','«¡Ajá, un retador! Carrerita a pie hasta la esquina de allá (la marca amarilla). Si llegas primero, la máscara es tuya. ¿Listo?»',[['¡Vámonos!',()=>{const q=walkPt('juarez',.53,1);ctx.goal=q;ctx.mode='carrera';ctx.t=0;const m=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,.2,16),new THREE.MeshBasicMaterial({color:0xffd23a}));pos(m,q);sc.add(m);mk=m;toast('🏃 ¡Corre! Llega antes que el Gallo')}],['Otro día',()=>{ctx.asked=0}]])}},
  {id:'charro',name:'El Charro Negro',chisme:'«Dicen que en el Centro, a medianoche, un charro vestido de negro le ofrece dinero a los que andan solos. Mucho dinero. El que acepta… ya no vuelve a ser el mismo. Tú sabrás.»',
   pt:()=>walkPt('juarez',.2,-1),hours:[0,3],emo:'🐴',
   run(ctx){say('🐴 El Charro Negro','«Buenas noches, amigo. Te veo necesitado. Te ofrezco diez mil pesos… nomás a cambio de un favorcito que te cobraré algún día.»',[['Acepto · +$10,000',()=>{S.pesos=(S.pesos||0)+10000;try{upd()}catch(_){}st().res=(st().res||0)-.15;say('🐴 …','Se ríe y desaparece entre el humo. Tienes el dinero… pero sientes un frío en el pecho. Los golpes te duelen más.',[['Ay, güey',()=>finish('charro','nada')]])}],['No, gracias, señor',()=>say('🐴 El Charro Negro','«Eres más listo que otros. Toma, por ser honrado: un amuleto. Que te cuide.»',[['Gracias',()=>finish('charro','amuleto')]])]])}},
  {id:'planchada',name:'La Planchada',chisme:'«En el hospital de Tlalpan, de noche, se aparece una enfermera de uniforme bien planchadito. Dicen que cura a los que llegan heridos… y que nadie la contrató nunca.»',
   pt:()=>walkPt('tlalpan',.3,1),hours:[21,5],emo:'👩‍⚕️',
   run(ctx){say('👩‍⚕️ La Planchada','«No te asustes, mijo. Déjame revisarte… Listo. Ya estás sano. Y de ahora en adelante, cuando te lastimen, te vas a recuperar solito.»',[['Gracias, señorita',()=>{S.hp=100;try{upd()}catch(_){}finish('planchada','cura')}]])}}];
 let A=null,G=null,ctx=null,trT=0,mk=null;
 function finish(id,rw){const s=st();s.done[id]=1;M.done++;try{RW[rw]()}catch(e){err('premio',e)}try{snd('cash')}catch(_){}try{save()}catch(_){}clean()}
 function clean(){try{if(G)sc.remove(G)}catch(_){}G=null;try{if(mk)sc.remove(mk)}catch(_){}mk=null;A=null;ctx=null}
 function trip(after){trT=12;document.body.style.transition='filter 2s';document.body.style.filter='hue-rotate(160deg) saturate(3) blur(1.5px)';setTimeout(()=>{document.body.style.filter='';setTimeout(()=>{document.body.style.transition=''},2100);after()},9000)}
 function inHours(h,[a,b]){return a<b?h>=a&&h<b:(h>=a||h<b)}
 function mkFig(c,emi){const g=person(c,0x222222,0xc49274,0x101010,0);if(emi){g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.55;if(o.material.emissive)o.material.emissive.setHex(0x6688aa)}})}sc.add(g);return g}
 function pos(g,p){g.position.set(p.u+V.OX,V.surface(p.u,p.v,null).y,p.v+V.OZ)}
 function step638(dt){const s=st();const h=hr();
  if(!A){for(const m of MIS){if(s.done[m.id]||!s.known[m.id])continue;if(!inHours(h,m.hours))continue;const p=m._p||(m._p=m.pt());if(!p)continue;if(Math.hypot(P.x-(p.u+V.OX),P.z-(p.v+V.OZ))<120){A=m;ctx={p};G=mkFig(m.id==='llorona'?0xeeeeee:m.id==='chupa'?0x4a3b2a:0x8d6e63,m.id==='llorona');pos(G,p);if(m.id==='chupa'){G.scale.set(.9,.75,.9)}break}}return}
  const p=ctx.p;const d=Math.hypot(P.x-G.position.x,P.z-G.position.z);
  if(!inHours(h,A.hours)&&!ctx.mode){clean();return}
  if(!ctx.mode&&d<3&&!DRV&&!ctx.asked){ctx.asked=1;A.run(ctx);return}
  if(ctx.mode==='seguir'){const t=ctx.path[ctx.i];if(!t){ctx.mode='fin';const box=new THREE.Mesh(new THREE.BoxGeometry(.8,.5,.5),new THREE.MeshLambertMaterial({color:0x6d4c41}));pos(box,ctx.path.at(-1)||p);box.position.y+=.25;sc.add(box);mk=box;try{sc.remove(G)}catch(_){}G=null;toast('😶 La señora desapareció… dejó una caja vieja en el piso.');return}
   const tx=t.u+V.OX,tz=t.v+V.OZ;const dx=tx-G.position.x,dz=tz-G.position.z,dd=Math.hypot(dx,dz);if(d<14&&dd>.5){G.position.x+=dx/dd*Math.min(dd,dt*3.2);G.position.z+=dz/dd*Math.min(dd,dt*3.2);G.rotation.y=Math.atan2(-dx,-dz)}else if(dd<=.5)ctx.i++;G.position.y+=Math.sin(performance.now()/300)*.004;return}
  if(ctx.mode==='fin'&&mk&&Math.hypot(P.x-mk.position.x,P.z-mk.position.z)<2.2&&!DRV){ctx.mode='x';say('📦 Caja vieja','Adentro, envuelta en un rebozo, hay una pistola dorada con unas iniciales grabadas. ¿De quién habrá sido?',[['Llevármela',()=>finish('llorona','pistola')]]);return}
  if(ctx.mode==='perseguir'){ctx.t+=dt;/* corre lejos de ti, pero se cansa */const away=Math.atan2(G.position.z-P.z,G.position.x-P.x);const sp=d<18?Math.max(2.5,7-ctx.t*.08):1.2;const nx=G.position.x+Math.cos(away)*sp*dt,nz=G.position.z+Math.sin(away)*sp*dt;if(!V.colHit(nx-V.OX,nz-V.OZ,G.position.y+.9,.4)){G.position.x=nx;G.position.z=nz;try{G.position.y=V.surface(nx-V.OX,nz-V.OZ,null).y}catch(_){}}G.rotation.y=Math.atan2(-Math.cos(away),-Math.sin(away));try{anim(G,true,dt)}catch(_){}
   if(d<1.8&&!DRV){ctx.mode='x';say('🐐 El «Chupacabras»','Le quitas la máscara: es Don Chuy, el de la tienda. «¡No me acuses, joven! Las gallinas eran para el pozole del santo… Mira, llévate mi chamarra, es blindada, era de mi compadre el judicial.»',[['Órale, don Chuy',()=>finish('chupa','chamarra')]])}
   if(d>140)clean();return}
  if(ctx.mode==='carrera'&&ctx.goal){ctx.t+=dt;const gx=ctx.goal.u+V.OX,gz=ctx.goal.v+V.OZ;const dx=gx-G.position.x,dz=gz-G.position.z,dd=Math.hypot(dx,dz);const sp=ctx.t<1.2?0:5.6;if(dd>.6){G.position.x+=dx/dd*sp*dt;G.position.z+=dz/dd*sp*dt;G.rotation.y=Math.atan2(-dx,-dz);try{anim(G,true,dt)}catch(_){}}
   const me=Math.hypot(P.x-gx,P.z-gz);if(DRV){ctx.mode='';ctx.asked=0;try{if(mk)sc.remove(mk)}catch(_){}mk=null;toast('🤼 «¡Nada de coches, tramposo! Otro día.»');return}
   if(me<2.5){ctx.mode='x';say('🤼 Gallo Plateado','«¡No puede ser! Me ganaste limpio. Toma, la máscara es tuya… y la lana de la apuesta. ¡Que viva la lucha libre!»',[['¡Gracias, Gallo!',()=>finish('lucha','mascara')]]);return}
   if(dd<=.6){ctx.mode='';ctx.asked=0;try{if(mk)sc.remove(mk)}catch(_){}mk=null;toast('🤼 «¡Te gané, chavo! Vuelve cuando entrenes.»');pos(G,ctx.p);return}return}}
 /* Xóchitl te cuenta los chismes */try{const _t=XO637.talk;XO637.talk=function(){return _t.apply(this,arguments)}}catch(_){}
 function chisme(){const s=st();const m=MIS.find(x=>!s.known[x.id]&&!s.done[x.id]);if(!m){say('💻 Xóchitl','«Ya te conté todo lo raro que sé. Cuando sepa más, te aviso.»',[['Va']]);return}s.known[m.id]=1;try{save()}catch(_){}const p=m._p||(m._p=m.pt());try{if(p)V.api.LABELS.push([m.emo,p.u,p.v,.5])}catch(_){}
  const hh=m.hours.map(x=>Math.floor(x)+':'+(x%1?'30':'00')).join(' a ');say('💻 Xóchitl · '+m.name,m.chisme+'<br><small>Te lo marqué en el mapa con '+m.emo+'. Ve entre las '+hh+'.</small>',[['Va']])}
 try{const _say=say;}catch(_){}
 let t=0;try{const _st=step;step=function(dt){const r=_st.apply(this,arguments);try{if(trT>0)trT-=dt;if(st().cura&&S.hp>0&&S.hp<100)S.hp=Math.min(100,S.hp+(dt||0)*1.2);t-=dt;if(A||t<=0){if(!A)t=2;step638(Math.min(.2,dt||0))}}catch(e){err('paso',e)}return r};window.step=step}catch(e){err('paso',e)}
 return {M,MIS,chisme,st,finish,step638,get A(){return A},get G(){return G},get ctx(){return ctx}};
})();try{window.RARO638=RARO638}catch(_){}
