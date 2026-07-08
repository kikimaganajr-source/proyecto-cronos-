# Proyecto Cronos — versión multijugador

Este juego ya no depende de nada especial: es una mini app web (Node.js) con
un servidor propio que guarda el estado de la partida (roles, votos, recursos)
para que todos los jugadores lo vean sincronizado desde su propio celular o
computadora.

## Opción A — Jugar ahora mismo en la misma casa/oficina (misma WiFi)

1. Abre una terminal en esta carpeta y ejecuta:
   ```
   npm install
   npm start
   ```
2. En tu computadora (la del anfitrión), busca tu IP local. En Mac:
   ```
   ipconfig getifaddr en0
   ```
   Te dará algo como `192.168.1.23`.
3. Todos los jugadores, conectados a la MISMA red WiFi, abren en su navegador:
   `http://192.168.1.23:3000` (usando la IP que te salió a ti).
4. Tú entras como "Soy el anfitrión" desde tu compu, y cada amigo entra como
   "Soy jugador" desde su celular con el código de sala que te aparezca.

Esto NO sirve si tus amigos están en otro lugar (otra red), solo mismo WiFi.

## Opción B — Un link público para jugar desde cualquier lugar (recomendado)

Para que tus amigos entren desde cualquier ciudad, necesitas subir esta
carpeta a un hosting gratuito. La forma más fácil sin usar la terminal es
**Glitch**:

1. Entra a https://glitch.com y crea una cuenta gratis (o inicia sesión con
   Google/GitHub).
2. Clic en "New Project" → "Import from GitHub" si ya subiste esta carpeta a
   GitHub, **o** más simple: clic en "New Project" → "glitch-hello-node" y
   luego reemplaza los archivos `server.js`, `package.json` y la carpeta
   `public/` por los de esta carpeta (arrastra y suelta o copia/pega el
   contenido de cada archivo).
3. Glitch instala las dependencias solo y te da una URL pública tipo
   `https://tu-proyecto.glitch.me`. Esa es la que compartes con tus amigos.
4. Listo: tú entras como anfitrión desde tu compu con esa URL, tus amigos
   entran como jugadores desde la misma URL en sus celulares, cada quien
   desde donde esté.

Alternativa si prefieres algo más "serio" y ya tienes cuenta de GitHub:
subir esta carpeta a un repo y desplegarla en **Render.com** (plan gratuito,
"New Web Service" → conectar el repo → build command vacío → start command
`npm start`).

## Notas

- El estado de la partida se guarda en el archivo `data.json` del servidor
  (se crea solo). Si reinicias el servidor a mitad de una partida, se pierde
  el progreso de esa sesión — para una partida de 60-90 min esto no debería
  pasar si el hosting se mantiene activo con jugadores conectados.
- 2 a 8 jugadores, cada uno con su propio dispositivo, más una pantalla
  principal (la del anfitrión) que todos puedan ver.
