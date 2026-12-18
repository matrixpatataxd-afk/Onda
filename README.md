# Onda: app instalable (PWA)

Esta carpeta es la app completa. Contiene:

- `index.html`: el reproductor
- `manifest.webmanifest`: el nombre, los colores y los iconos de la app
- `sw.js`: permite abrirla sin internet después de la primera vez
- `icon-192.png` y `icon-512.png`: los iconos

## 1. Súbela a un hosting gratis

Para que el navegador te deje instalarla, la página tiene que estar en internet con https. Estas opciones son gratis. Los pasos de cada sitio pueden cambiar un poco con el tiempo.

**GitHub Pages**
1. Crea una cuenta en github.com y un repositorio nuevo y público (por ejemplo, `onda`).
2. Sube los 5 archivos de esta carpeta con "Add file" y "Upload files". Deben quedar en la raíz del repositorio, no dentro de otra carpeta.
3. Entra a Settings, luego Pages. En "Branch" elige `main` y la carpeta `/ (root)`, y guarda.
4. Espera un par de minutos. Tu página quedará en `https://TU-USUARIO.github.io/onda/`.

**Netlify o Cloudflare Pages**
Crea una cuenta, elige subir una carpeta ya hecha (en Netlify se llama "Deploy manually", donde arrastras la carpeta) y arrastra esta carpeta. Te dan una dirección https al terminar.

## 2. Instálala

**En el computador (Chrome, Edge o Brave)**
Abre tu dirección. En la barra de direcciones debería aparecer un icono de instalar. Si no aparece, abre el menú del navegador y busca "Instalar Onda" o "Instalar aplicación". Queda con su icono y su propia ventana.

**En Android**
Abre tu dirección en Chrome. Toca el menú de los tres puntos y elige "Instalar aplicación" o "Agregar a la pantalla de inicio".

## 3. Cosas que debes saber

- Tu música se guarda en el dispositivo donde la subes. Si instalas la app en el computador y en el celular, tienes que subir las canciones en cada uno.
- Si borras los datos del sitio en el navegador, se borran también las canciones guardadas.
- Para actualizar la app, reemplaza los archivos en el hosting y cambia `onda-v1` por `onda-v2` en `sw.js`.
- Probarla en tu PC antes de subirla: abre una terminal dentro de esta carpeta y ejecuta `python -m http.server 8000`, luego entra a `http://localhost:8000`.
