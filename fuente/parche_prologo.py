# Parche al juego grande (index.html): prólogo ordenado, primer coche estándar que te quedas, estacionarte para la escena
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p=os.path.join(R,'index.html');s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    if s.count(b.split('/*P636*/')[0][:40])>0 and '/*P636*/' in b and s.count('/*P636*/'+b.split('/*P636*/')[1][:30])>0: return
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
# 1) el coche del prólogo: estándar (con clutch)
rep("car.m541='trueno';car.c541=0x7a1f1f;car.transmission531='automatic';","car.m541='quetzal';car.c541=0x7a1f1f;car.transmission531='manual';/*P636*/")
# 2) ese mismo coche es el que te quedas afuera de tu casa
rep("rb526Model:'centella',transmission531:'automatic'};","rb526Model:'quetzal',transmission531:'manual'};/*P636*/")
rep("k.transmission531='automatic';k.g.position.set(x,G(p[0],p[1]),z);","k.transmission531='manual';k.m541='quetzal';k.c541=0x7a1f1f;try{GAR541.scan()}catch(_){}/*P636*/k.g.position.set(x,G(p[0],p[1]),z);")
# 3) llegar a casa: hay que estacionar el coche en la cochera para que se vea bien la escena
rep("if(I.step==='casa'){const c=HIST540.locations.casa;if(Math.hypot(P.x-c.x,P.z-c.z)<22&&!C)introEnd()}",
"""if(I.step==='casa'){/*P636*/const c=HIST540.locations.casa;let sp=null;try{const h=CASA626.hm();const q=h.H(0,-2.9);sp={x:q[0]+V.OX,z:q[1]+V.OZ}}catch(_){}
   const inCar=DRV&&DRV.k===I.car;const d=Math.hypot(P.x-c.x,P.z-c.z);
   if(sp&&I.car&&!I.car.gone){if(!I.pk){I.pk=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,.08,28),new THREE.MeshBasicMaterial({color:0xffd166,transparent:true,opacity:.45}));sc.add(I.pk)}I.pk.position.set(sp.x,(P.y||0)+.05,sp.z);I.pk.visible=d<90;
    const ds=Math.hypot(I.car.g.position.x-sp.x,I.car.g.position.z-sp.z);if(d<60&&!I.pkHint){I.pkHint=1;hint('Estaciónate','Deja el coche en la marca amarilla frente a tu casa y bájate.')}
    if(ds<2.8&&!inCar&&!C){try{sc.remove(I.pk)}catch(_){}introEnd()}else if(ds<2.8&&inCar&&Math.abs(DRV.v||0)<.6&&!I.pkT){I.pkT=1;try{toast('👍 Bien estacionado. Bájate del coche.')}catch(_){}}}
   else if(d<22&&!C)introEnd()}""")
open(p,'w',encoding='utf-8').write(s)
print('ok')
s=open(p,encoding='utf-8').read()
# 4) patrullas: te alcanzan y te embisten (no solo te siguen); disparan desde el nivel 3
a="let vmax=direct?(DRV?33:Math.max(0,Math.min(14,(D-5)*1.6)))"
if a in s: s=s.replace(a,"let vmax=direct?(DRV?Math.max(33,Math.abs(DRV.v||0)+(D<40?7:3)):Math.max(0,Math.min(14,(D-5)*1.6)))/*P636*/")
a="/* disparan desde el coche (nivel 4+) */if(w>=4&&q.seen&&d<40)"
if a in s: s=s.replace(a,"/* disparan desde el coche (nivel 3+) */if(w>=3&&q.seen&&d<40)")
# 5) reglas del prólogo y coche de misión que no se descompone
MOD=r"""
/*M636*/const PRO636=(()=>{const M={errors:[],blocked:0};const on=()=>{try{return CINE633.I.on&&CINE633.I.step!=='fin'}catch(_){return false}};
 const no=t=>{M.blocked++;try{toast(t)}catch(_){}};
 /* en el prólogo no se golpea a la gente ni se roban otros coches: es una misión guiada */
 try{const _m=melee;melee=function(){if(on())return no('🙅 Ahorita no: el Flaco te está esperando');return _m.apply(this,arguments)};window.melee=melee}catch(e){M.errors.push('melee '+e.message)}
 try{const _e=enterCar;enterCar=function(k){if(on()&&k&&k!==CINE633.I.car)return no('🙅 Ese no: tu coche es el que te dijo el Flaco');return _e.apply(this,arguments)};window.enterCar=enterCar}catch(e){M.errors.push('enter '+e.message)}
 /* el coche de la misión no se descompone (como en GTA V) */
 try{const _st=step;step=function(dt){try{if(on()){const k=CINE633.I.car;if(k&&k.condition!=null&&k.condition<75)k.condition=75}}catch(_){}return _st.apply(this,arguments)};window.step=step}catch(e){M.errors.push('step '+e.message)}
 return {M,on};})();try{window.PRO636=PRO636}catch(_){}
"""
END='setMk();upd();loop(0);window.__cascajoBootOk=true;'
if '/*M636*/' not in s:
    assert s.count(END)==1
    s=s.replace(END,MOD+END)
open(p,'w',encoding='utf-8').write(s)
print('ok2')
