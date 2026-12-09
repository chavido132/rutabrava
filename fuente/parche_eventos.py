# Parche al juego grande: sin radio; balaceras y asaltos a banco que de verdad ves y oyes; dinero sucio; Xóchitl la hacker
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p=os.path.join(R,'index.html');s=open(p,encoding='utf-8').read()
if '/*E637*/' in s: print('ya estaba'); raise SystemExit
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
i=s.index('const VIVA628=');j=s.index('window.VIVA628',i)
b=s[i:j]
def rb(a,c):
    global b
    assert b.count(a)==1,a[:70]; b=b.replace(a,c)
# dinero sucio en el botín
rb("function drop(u,v,n){","function drop(u,v,n,dirty){")
rb("LOOT.push({g,u,v,n,t:60})","LOOT.push({g,u,v,n,t:dirty?120:60,dirty})")
rb("S.pesos=(S.pesos||0)+l.n;try{upd()}catch(_){}try{snd('cash')}catch(_){}bubP('+'+fmt(l.n));","if(l.dirty)S.sucio=(S.sucio||0)+l.n;else S.pesos=(S.pesos||0)+l.n;try{upd()}catch(_){}try{snd('cash')}catch(_){}bubP('+'+fmt(l.n)+(l.dirty?' 💼 sucio':''));")
EV=r"""
 /*E637* ============ EVENTOS QUE SE VEN Y SE OYEN ============
    Balacera: una pandilla y la policía se agarran a balazos en la calle; los oyes de lejos y puedes acercarte.
    Asalto a banco: una banda sale de un banco con bolsas de dinero; si los bajas, el dinero es tuyo (dinero sucio). */
 const BIGEV=[];
 function gunAt(a,b,dmg){try{const p=a.g.position,q=b.g.position;tracer(p.x,p.y+1.4,p.z,q.x+(rnd()-.5),q.y+1.1,q.z+(rnd()-.5))}catch(_){}snd637(a);if(rnd()<.33)hitAct(b,dmg)}
 function snd637(a){try{const p=a.g.position;const d=Math.hypot(p.x-P.x,p.z-P.z);if(d<420)SON627.gunshot(Math.max(.06,1-d/420))}catch(_){}}
 function cap(a,c){try{const m=prop(c,.34,.1,.34);m.position.set(0,1.9,0);a.g.add(m)}catch(_){}}
 function fighter(a,side,foes){a.side=side;a.cd=.5+rnd()*1.5;try{hold(a,prop(0x111111,.05,.09,.32))}catch(_){}
  a.step=(a,dt)=>{if(a.dead)return;const meD=Math.hypot(a.u-pu(),a.v-pv());a.cd-=dt;
   /* si les disparas o te les acercas demasiado, te tiran a ti */if((a.mad||(side==='g'&&meD<12))&&meD<50){face(a,pu(),pv());arms(a,0,-1.5);if(a.cd<=0){a.cd=.8+rnd()*1.1;snd637(a);gangShot(a,meD)}return}
   let t=null,bd=1e9;for(const f of foes()){if(f.dead)continue;const d=Math.hypot(f.u-a.u,f.v-a.v);if(d<bd){bd=d;t=f}}
   if(!t){arms(a,0,0);return}face(a,t.u,t.v);arms(a,0,-1.5);if(a.cd<=0){a.cd=.7+rnd()*1.5;gunAt(a,t,a.dmg||14)}}}
 function evBalacera(){const q=sidePt(80,170,{});if(!q)return false;const ang=rnd()*6.28;const G=[],C=[];
  for(let k=0;k<3;k++){const a=mkPerson(q.u+(rnd()-.5)*5,q.v+(rnd()-.5)*5,'pandillero',{hp:45,dmg:13});if(a){cap(a,0x8a1010);G.push(a)}}
  const cu=q.u+Math.cos(ang)*16,cv=q.v+Math.sin(ang)*16;if(V.colHit(cu,cv,q.y+.9,.4)){G.forEach(a=>a.rm=1);return false}
  for(let k=0;k<3;k++){const a=mkPerson(cu+(rnd()-.5)*4,cv+(rnd()-.5)*4,'poli',{hp:55,dmg:15});if(a){cap(a,0x1b2a6b);C.push(a)}}
  if(!G.length||!C.length){[...G,...C].forEach(a=>a.rm=1);return false}
  G.forEach(a=>{fighter(a,'g',()=>C);a.onHurt=x=>{if(x.lastHitMe)x.mad=1};a.onDie=x=>{drop(x.u,x.v,400+((rnd()*900)|0),true)}});
  C.forEach(a=>{fighter(a,'c',()=>G);a.onHurt=x=>{if(x.lastHitMe){x.mad=1;try{POLI626.setLevel(Math.max(2,S.wanted||0))}catch(_){}}}});
  BIGEV.push({k:'balacera',G,C,t:0});M.ev.balacera=(M.ev.balacera||0)+1;return true}
 function bankSign(u,v,y,ang){try{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#0d3b66';x.fillRect(0,0,256,64);x.fillStyle='#fff';x.font='bold 30px sans-serif';x.textAlign='center';x.fillText('BANCO DEL VALLE',128,43);
   const t=new THREE.CanvasTexture(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(4,1),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));m.position.set(u+OX,y+3.2,v+OZ);m.rotation.y=ang;sc.add(m);return m}catch(_){return null}}
 function evBanco(){const q=sidePt(70,150,{kinds:['art','ci','calle']})||sidePt(70,150,{});if(!q)return false;const R=[];
  for(let k=0;k<3;k++){const a=mkPerson(q.u+(rnd()-.5)*4,q.v+(rnd()-.5)*4,'asaltante',{hp:50,dmg:14});if(a){cap(a,0x111111);try{const bag=prop(0x2e7d32,.35,.3,.25);bag.position.set(-.35,.9,0);a.g.add(bag)}catch(_){}R.push(a)}}
  if(!R.length)return false;const sign=bankSign(q.u,q.v,q.y,rnd()*6.28);const C=[];
  R.forEach(a=>{fighter(a,'g',()=>C);a.onHurt=x=>{x.mad=1};a.onDie=x=>{drop(x.u,x.v,2500+((rnd()*3500)|0),true)}});
  try{toast('🚨 Suena una alarma cerca… algo pasa en un banco')}catch(_){}
  BIGEV.push({k:'banco',G:R,C,t:0,sign,q});M.ev.banco=(M.ev.banco||0)+1;return true}
 function bigStep(dt){for(let i=BIGEV.length-1;i>=0;i--){const e=BIGEV[i];e.t+=dt;
   /* al banco llega la policía a los 25 s */if(e.k==='banco'&&e.t>25&&!e.cops){e.cops=1;const ang=rnd()*6.28;for(let k=0;k<2;k++){const a=mkPerson(e.q.u+Math.cos(ang)*18+(rnd()-.5)*3,e.q.v+Math.sin(ang)*18+(rnd()-.5)*3,'poli',{hp:55,dmg:15});if(a){cap(a,0x1b2a6b);fighter(a,'c',()=>e.G);e.C.push(a)}}try{SON627.siren&&SON627.siren()}catch(_){}}
   /* los asaltantes que siguen vivos a los 70 s se escapan */if(e.k==='banco'&&e.t>70){e.G.forEach(a=>{if(!a.dead)a.rm=1})}
   const alive=x=>x.some(a=>!a.dead&&ACT.includes(a));if(e.t>150||(!alive(e.G)&&e.t>3)||(!alive(e.C)&&e.k==='balacera'&&e.t>3)){if(e.t>150)[...e.G,...e.C].forEach(a=>a.rm=1);if(e.sign)setTimeout(()=>{try{sc.remove(e.sign)}catch(_){}},60000);BIGEV.splice(i,1)}}}
"""
rb(" function evStep(dt){",EV+" function evStep(dt){")
rb("if(VIDA625.PD.length>6&&(h>=12||h<2))opts.push('pelea');","if(VIDA625.PD.length>6&&(h>=12||h<2))opts.push('pelea');if(!BIGEV.length){if(tf||rnd()<.35)opts.push('balacera');if(h>=9&&h<=19&&rnd()<.3)opts.push('banco')}")
rb("ok=k==='asalto'?evAsalto():","ok=k==='balacera'?evBalacera():k==='banco'?evBanco():k==='asalto'?evAsalto():")
rb("return {force,M,ACT,","return {evBalacera,evBanco,BIGEV,bigStep,force,M,ACT,")
s=s[:i]+b+s[j:]
# bigStep en cada paso (desde fuera, para no tocar el paso de VIVA628) + sin radio + Xóchitl
MOD=r"""
/*M637*/const XO637=(()=>{const M={errors:[],lav:0};const err=(w,e)=>{if(M.errors.length<6)M.errors.push(w+': '+(e&&e.message||e))};const V=VALLE624;
 /* fuera la radio: ni la estación ni los avisos de la policía por radio */
 try{const css=document.createElement('style');css.textContent='#radio549{display:none!important}';document.head.appendChild(css)}catch(_){}
 try{const _t=toast;toast=function(t){if(typeof t==='string'&&/^📻/.test(t))return;return _t.apply(this,arguments)};window.toast=toast}catch(e){err('toast',e)}
 /* Xóchitl «La Red»: hacker; lava tu dinero sucio y te consigue trabajos */
 const st=()=>{RB.xo637=RB.xo637||{};return RB.xo637};let NPC=null;
 function spot(){const s=st();if(s.u!=null)return s;try{const c=HIST540.locations.casa;const pu=c.x-V.OX,pv=c.z-V.OZ;let best=null,bd=1e9;for(const r of V.ROADS){if(r.kind==='hw'||r.kind==='ramp')continue;const K=V.SPEC(r);if(!(K.walk>0))continue;const L=r.pts.at(-1).s;for(let x=0;x<=L;x+=12){const q=V.sampleAt(r,x);const d=Math.hypot(q.u-pu,q.v-pv);if(d<60||d>180)continue;const w=V.halfW(r)+K.walk*.5;const u=q.u+q.nx*w,v=q.v+q.nz*w;if(V.colHit(u,v,q.y+.9,.5))continue;if(d<bd){bd=d;best={u,v,y:q.y}}}}if(best){Object.assign(s,best)}}catch(e){err('lugar',e)}return s}
 function npc(){if(NPC||!V.inW(P.x,P.z))return;const s=spot();if(s.u==null)return;try{NPC=person(0x6a1b9a,0x222222,0xc49274,0x101010,0);NPC.position.set(s.u+V.OX,V.surface(s.u,s.v,null).y,s.v+V.OZ);sc.add(NPC);const lap=new THREE.Mesh(new THREE.BoxGeometry(.4,.03,.3),new THREE.MeshLambertMaterial({color:0x222222}));lap.position.set(0,1.05,-.3);NPC.add(lap);try{V.api.LABELS.push(['💻',s.u,s.v,.5])}catch(_){}}catch(e){err('npc',e)}}
 const fmt=n=>'$'+Math.round(n).toLocaleString('es-MX');
 function talk(){const s=st();const sucio=S.sucio||0;const first=!s.met;s.met=1;try{save()}catch(_){}
  const ops=[];if(sucio>0){const fee=Math.round(sucio*.2);ops.push(['🧼 Lavar '+fmt(sucio)+' (te quedan '+fmt(sucio-fee)+')',()=>{S.sucio=0;S.pesos=(S.pesos||0)+sucio-fee;M.lav+=sucio;try{upd()}catch(_){}try{snd('cash')}catch(_){}toast('🧼 Listo: '+fmt(sucio-fee)+' limpios en tu cuenta')}])}
  ops.push(['¿Cómo consigo más lana?',()=>say('💻 Xóchitl','«Oye los balazos y las alarmas. Cuando una banda asalta un banco, el dinero anda suelto en la calle… nomás hay que quitárselo. Eso sí: ese dinero sale sucio, y para gastarlo me lo traes a mí.»',[['Va']])]);ops.push(['Nada, gracias']);
  say('💻 Xóchitl «La Red»',first?'«Así que tú eres el que anda en boca de todos. Soy Xóchitl. Yo muevo números: cuentas, cámaras, semáforos. Si traes dinero sucio, yo te lo dejo limpio por el 20%.»':(sucio>0?'«Traes '+fmt(sucio)+' sucios. ¿Te los lavo?»':'«¿Qué onda? Ahorita no traes nada que lavar.»'),ops)}
 try{const _c=cand58;cand58=function(){try{const s=st();if(NPC&&s.u!=null&&!DRV&&Math.hypot(P.x-(s.u+V.OX),P.z-(s.v+V.OZ))<2.6)return {label:'💻 Hablar con Xóchitl',fn:talk}}catch(_){}return _c.apply(this,arguments)};window.cand58=cand58}catch(e){err('usar',e)}
 let t=0;try{const _st=step;step=function(dt){const r=_st.apply(this,arguments);try{VIVA628.bigStep(Math.min(.2,dt||0))}catch(_){}t-=dt;if(t<=0){t=2;npc();try{if((S.sucio||0)>0&&!st().hint){st().hint=1;toast('💼 Traes dinero sucio. Xóchitl (💻 en tu mapa, cerca de tu casa) te lo lava.')}}catch(_){}}return r};window.step=step}catch(e){err('paso',e)}
 return {M,talk,spot,get npc(){return NPC}};})();try{window.XO637=XO637}catch(_){}
"""
END='setMk();upd();loop(0);window.__cascajoBootOk=true;'
assert s.count(END)==1
s=s.replace(END,MOD+END)
open(p,'w',encoding='utf-8').write(s)
print('ok')
