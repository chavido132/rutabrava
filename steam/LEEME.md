# Ruta Brava → Steam

El juego del navegador (`../index.html`) corre igual dentro de esta ventana de escritorio (Electron).

Pasos cuando toque subirlo:
1. Pagar Steam Direct y crear la app en Steamworks (te dan el App ID).
2. En una PC con internet: `npm install` y luego `npm run build`.
3. Poner `STEAM_APP_ID` con el número real.
4. Subir la carpeta generada con SteamPipe.

Ya preparado: pantalla completa, guardado local, puente para logros de Steam (`window.STEAM.logro('ID')`) y WebGPU activado para el futuro.
