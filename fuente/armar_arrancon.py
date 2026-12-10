# Arma arrancon/index.html a partir del juego publicado (index.html) + rb700_arrancon.js
import os,re,shutil
B=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(B)
s=open(os.path.join(R,'index.html'),encoding='utf-8').read()
mod=open(os.path.join(B,'rb700_arrancon.js'),encoding='utf-8').read()
END='setMk();upd();loop(0);window.__cascajoBootOk=true;'
assert s.count(END)==1
import sys
PER='--persecucion' in sys.argv
JUEGO=sys.argv[sys.argv.index('--juego')+1] if '--juego' in sys.argv else None
REP='--reparto' in sys.argv or bool(JUEGO)
NOMBRES={'mandadito':'Mandadito · Reparto CDMX','taxi':'Taxi Bravo · CDMX','pesero':'Pesero Loco · Ruta 33','ambulancia':'Ambulancia CDMX','pipa':'Pipa de Agua · CDMX','grua':'Grúa Corralón · CDMX','derrape':'Derrape Nocturno · CDMX','bomberos':'Bomberos al Rescate · CDMX','valores':'Camión de Valores · CDMX'}
pre="window.RB_MODO='persecucion';\n" if PER else ("window.RB_MODO='reparto';window.RB_JUEGO='%s';\n"%(JUEGO or 'mandadito') if REP else '')
if REP:mod=mod+'\n'+open(os.path.join(B,'rb703_reparto.js'),encoding='utf-8').read()
s=s.replace(END,END+'\n'+pre+mod.replace('</script','<\\/script'))
s=re.sub(r'<title>[^<]*</title>',('<title>'+NOMBRES[JUEGO or 'mandadito']+'</title>' if REP else '<title>Persecución · Ruta Brava</title>' if PER else '<title>Arrancón · Ruta Brava</title>'),s,count=1)
import sys
POKI='--poki' in sys.argv
CRAZY='--crazy' in sys.argv
if CRAZY:s=s.replace('<head>','<head><script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>',1)
if POKI:s=s.replace('<head>','<head><script src="https://game-cdn.poki.com/scripts/v2/poki-sdk.js"></script>',1)
OUT=sys.argv[sys.argv.index('--out')+1] if '--out' in sys.argv else os.path.join(R,(JUEGO if JUEGO and JUEGO!='mandadito' else 'reparto') if REP else 'persecucion' if PER else 'arrancon')
os.makedirs(OUT,exist_ok=True)
open(os.path.join(OUT,'index.html'),'w',encoding='utf-8').write(s)
shutil.copy(os.path.join(R,'three.r128.min.js'),os.path.join(OUT,'three.r128.min.js'))
print('ok',len(s))
