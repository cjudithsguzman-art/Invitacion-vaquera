# Invitaciones web 🤠

Invitaciones digitales interactivas hechas con React + Vite, listas para publicar en Vercel.
Cada invitación tiene su propio enlace, por ejemplo:

- `https://tu-proyecto.vercel.app/lia-sofia`

La página principal (`/`) abre la invitación de Lía Sofia.

---

## 1. Qué necesitas (una sola vez)

1. **Node.js** versión LTS: descárgalo de https://nodejs.org e instálalo como cualquier programa.
2. Una cuenta gratis en **Vercel**: https://vercel.com (puedes entrar con tu cuenta de Google o GitHub).

## 2. Probarla en tu computadora

1. Descomprime el ZIP. Te queda la carpeta `invitaciones-web`.
2. Abre la app **Terminal** y escribe `cd ` (con un espacio), arrastra la carpeta a la ventana y presiona Enter.
3. Instala las dependencias (solo la primera vez):

   ```bash
   npm install
   ```

4. Enciende la vista previa:

   ```bash
   npm run dev
   ```

5. Abre en el navegador la dirección que aparece (normalmente http://localhost:5173).
6. Para apagarla, presiona `Ctrl + C` en la Terminal.

## 3. Publicarla en Vercel

**Opción A: con la Terminal (la más rápida)**

```bash
npx vercel
```

Responde las preguntas con Enter (Vercel reconoce Vite solo). Al terminar te da un enlace de prueba.
Para el enlace definitivo:

```bash
npx vercel --prod
```

**Opción B: con GitHub**

1. Sube la carpeta a un repositorio nuevo en https://github.com (botón "Add file → Upload files"; no subas `node_modules`).
2. En Vercel toca **Add New → Project**, elige el repositorio y toca **Deploy**.
   - Framework: **Vite** (se detecta solo)
   - Build command: `npm run build`
   - Output directory: `dist`
3. Cada cambio que subas a GitHub se publica solo.

Comparte con tus invitados el enlace que termina en `/lia-sofia`.

## 4. Crear otra invitación

Ejemplo para una invitación de "Mateo":

1. **Imágenes:** crea la carpeta `public/invitaciones/mateo/` y pon ahí `fondo.jpg`, `titulo.png`, `acompaname.jpg` y `vaquerita.png` (pueden ser otras imágenes, pero con esos nombres o cambia los nombres en el paso 2).
2. **Datos:** copia `src/invitations/lia-sofia.js` como `src/invitations/mateo.js` y cambia:
   - `slug: 'mateo'` → será el enlace `/mateo`
   - `const img = '/invitaciones/mateo/'`
   - fecha (`eventDate`), textos de `when`, lugar, mapa, WhatsApp y mensajes.
3. **Registrarla:** en `src/invitations/index.js` agrega:

   ```js
   import mateo from './mateo.js';

   const all = [
     liaSofia,
     mateo,
   ];
   ```

4. Vuelve a publicar (`npx vercel --prod` o sube los cambios a GitHub). Listo: `https://tu-proyecto.vercel.app/mateo`.

Si un enlace no existe, la página muestra "¡Ups, vaquero!" con un botón para ir a la invitación principal.

## 5. Qué hay en cada archivo

```
invitaciones-web/
├── index.html                  Página base y tipografías (Rye, Alfa Slab One, Nunito)
├── package.json                Dependencias y comandos (dev, build, preview)
├── vite.config.js              Configuración de Vite
├── vercel.json                 Hace que los enlaces /lia-sofia funcionen en Vercel
├── public/invitaciones/
│   └── lia-sofia/              Fondo, título, "¡Acompáñame a celebrar!" y vaquerita
└── src/
    ├── main.jsx                Arranca la app
    ├── App.jsx                 Rutas: "/" → invitación principal, "/:slug" → cada invitación
    ├── invitations/
    │   ├── index.js            Lista de invitaciones
    │   └── lia-sofia.js        Datos de la invitación de Lía Sofia
    ├── components/
    │   ├── Invitation.jsx      La invitación completa (puertas, tarjeta, confirmación)
    │   ├── Countdown.jsx       Estrella de sheriff con la cuenta regresiva
    │   ├── Icons.jsx           Sombrero, reloj, pin, herradura, estrellas y corazones
    │   └── NotFound.jsx        Página para enlaces que no existen
    ├── lib/
    │   ├── cowboySong.js       Canción vaquera original (se genera con código, sin archivos de audio)
    │   └── confetti.js         Lluvia de estrellas
    └── styles/invitation.css   Todos los colores, tamaños y animaciones
```

## Notas

- **Música:** los navegadores solo permiten sonido después de un toque, por eso empieza con "Toca aquí para escuchar" o al abrir las puertas. El botón de la bocina (arriba a la derecha) la apaga y la prende.
- **Confirmación:** los botones abren WhatsApp con el mensaje listo; el invitado solo toca enviar. Si no escribe su nombre, aparece un aviso.
- **Para quitar la música** de una invitación pon `music: false` en su archivo de datos.
