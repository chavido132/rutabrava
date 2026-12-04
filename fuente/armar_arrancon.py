# Arma arrancon/index.html a partir del juego publicado (index.html) + rb700_arrancon.js
import os,re,shutil
B=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(B)
s=open(os.path.join(R,'index.html'),encoding='utf-8').read()
mod=open(os.path.join(B,'rb700_arrancon.js'),encoding='utf-8').read()
END='setMk();upd();loop(0);window.__cascajoBootOk=true;'
assert s.count(END)==1
s=s.replace(END,END+'\n'+mod.replace('</script','<\\/script'))
s=re.sub(r'<title>[^<]*</title>','<title>Arrancón · Ruta Brava</title>',s,count=1)
s=s.replace('<head>','<head><script src="https://game-cdn.poki.com/scripts/v2/poki-sdk.js"></script>',1)
os.makedirs(os.path.join(R,'arrancon'),exist_ok=True)
open(os.path.join(R,'arrancon','index.html'),'w',encoding='utf-8').write(s)
shutil.copy(os.path.join(R,'three.r128.min.js'),os.path.join(R,'arrancon','three.r128.min.js'))
print('ok',len(s))
