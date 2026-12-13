# Publicar la compilación

## Preparación

1. Reemplaza contenido, datos de contacto, redes y material visual por los aprobados por el cliente. El formulario se entrega como simulación.
2. Copia `.env.example` a `.env.local` o define sus variables durante la compilación en el proveedor. Para la raíz usa `SITE_BASE=/`. Para un repositorio llamado `estudio` usa `SITE_BASE=/estudio/`. La ruta siempre empieza y termina en barra.
3. Define `SITE_ORIGIN` con el origen HTTPS real del cliente, sin ruta. El compilador combina origen y base para la canónica, las imágenes sociales y el sitemap. Puedes dejar el origen vacío para la demo local.
4. Ejecuta `npm ci` y `npm run check`. El resultado está en `dist/`. Revisa `npm run preview` y abre la base configurada, por ejemplo `http://localhost:4173/estudio/`.

## Configuración por plataforma

| Servicio         | Preparación y publicación                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vercel           | Importa el repositorio como proyecto Vite. Selecciona una versión de Node compatible, instala con `npm ci`, compila con `npm run build` y usa `dist` como directorio de salida. Configura el dominio y las variables del entorno de producción antes de generar el despliegue.                                                                                                                                        |
| Netlify          | Conecta el repositorio, indica la raíz del proyecto, `npm run build` y directorio publicado `dist`. Selecciona Node 24, configura el dominio y las variables de compilación. También puedes subir la carpeta compilada mediante el despliegue manual de Netlify.                                                                                                                                                      |
| GitHub Pages     | En Settings → Pages elige GitHub Actions. En un flujo de despliegue, descarga el repositorio, prepara Node 24, ejecuta `npm ci` y `npm run check`, carga `dist` con upload-pages-artifact y publica con deploy-pages. Otorga al trabajo de despliegue permisos pages: write e id-token: write. Usa `/nombre-del-repositorio/` como base para Pages de proyecto. Para un dominio propio servido desde la raíz usa `/`. |
| Hosting estático | Sube **el contenido** de dist al directorio web correspondiente a la base. Conserva la estructura de assets e images y sirve index.html como índice mediante HTTPS. Configura MIME de JS, CSS, SVG y WebP.                                                                                                                                                                                                            |

Las secciones comparten una URL con fragmentos. El servidor sirve el mismo HTML al abrir `#trabajo` o `#contacto`. Si cambias la base o el dominio, genera una compilación nueva. [Guía oficial de despliegue de Vite](https://vite.dev/guide/static-deploy.html).

## Comprobar el resultado

- Abre la raíz desplegada y recarga una URL con fragmento. Revisa la consola, las fuentes y las imágenes en Network.
- Inspecciona el código fuente inicial y comprueba título, descripción, idioma, favicon, canónica y vistas previas sociales. Con dominio configurado, abre robots.txt y sitemap.xml bajo la base.
- Prueba ambas paletas, navegación por teclado y formulario con datos ficticios. Si habilitas un servicio real, valida primero en un entorno de prueba y actualiza el aviso de privacidad y los textos del formulario.
- Mide la URL pública con Lighthouse después de configurar HTTPS y caché. Los perfiles, la latencia y el equipo influyen en el resultado. El proceso de compilación local termina en dist; la publicación se realiza desde la plataforma elegida.
