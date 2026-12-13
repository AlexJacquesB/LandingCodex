Lee y aplica [AGENTS.md](./AGENTS.md) antes de modificar código.

# Mantenimiento y personalización

Consulta el [contexto](./AGENTS.md#contexto-y-alcance), la [preparación](./AGENTS.md#preparación-y-comandos), el [mapa de arquitectura](./AGENTS.md#mapa-del-repositorio), las [reglas](./AGENTS.md#convenciones-y-límites) y la [verificación](./AGENTS.md#verificación-y-entrega).

Localiza el dato en la tabla. Edita configuración para identidad y comportamiento, contenido para textos e imágenes y tokens para apariencia. Edita componentes cuando cambie la interacción o la estructura. Comprueba los cambios en la vista de desarrollo y verifica los metadatos en producción. Los ejemplos que indican «valor» representan la expresión que sustituye a la propiedad en el archivo.

<a id="referencia"></a>

## Referencia rápida

| Modificación                 | Archivo                                                              | Propiedades editables                                             |
| ---------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Nombre y tema predeterminado | [src/config/site.config.ts](./src/config/site.config.ts)             | `site.name, defaultTheme, language`                               |
| Logos y favicon              | [src/config/brand.config.ts](./src/config/brand.config.ts)           | `brand.light, dark, favicon`                                      |
| Tokens, fuentes y radios     | [src/styles/theme.css](./src/styles/theme.css)                       | `--color-*, --font-*, --text-*, --radius-*, --shadow-*, --motion` |
| Home                         | [src/content/home.ts](./src/content/home.ts)                         | `home.title, accent, primary, secondary, image, disciplines`      |
| Nosotros                     | [src/content/about.ts](./src/content/about.ts)                       | `about.title, description, image, principles`                     |
| Proyectos                    | [src/content/projects.ts](./src/content/projects.ts)                 | `projects, portfolio`                                             |
| Redes                        | [src/config/social.config.ts](./src/config/social.config.ts)         | `social[].label, url`                                             |
| Contacto                     | [src/config/contact.config.ts](./src/config/contact.config.ts)       | `contactInfo.email, phone, location, whatsapp`                    |
| Formulario                   | [src/content/contact.ts](./src/content/contact.ts)                   | `contact.labels, errors, demo, success, failure`                  |
| Envío                        | [src/services/contact.service.ts](./src/services/contact.service.ts) | `contactService.send`                                             |
| Navegación                   | [src/config/navigation.config.ts](./src/config/navigation.config.ts) | `navigation.cta, target, menu, open, close`                       |
| Orden y visibilidad          | [src/config/sections.config.ts](./src/config/sections.config.ts)     | `sections[].kind, id, label, visible`                             |
| Pie                          | [src/content/footer.ts](./src/content/footer.ts)                     | `footer.description, back, legal`                                 |
| SEO                          | [src/config/seo.config.ts](./src/config/seo.config.ts)               | `seo.title, description, image, card`                             |

<a id="marca"></a>

## Identidad

### 1. Cambiar el nombre

1. Edita la propiedad `site.name` en `src/config/site.config.ts`.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   export const site: Site = {
     name: "Taller Lumbre",
     defaultTheme: "light",
     language: "es",
   };
   ```

3. Revisa la cabecera, el pie y el título de la pestaña. Compila y busca el nuevo nombre en `dist/index.html`.

### 2. Sustituir ambos logotipos

1. Guarda dos símbolos en `public/images/branding/` y cambia `brand.light` y `brand.dark` en `src/config/brand.config.ts`.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   export const brand = {
     light: "images/branding/lumbre-claro.svg",
     dark: "images/branding/lumbre-oscuro.svg",
     favicon: "favicon.svg",
   };
   ```

3. Alterna el tema y comprueba el símbolo en cabecera y pie. El nombre visible sigue viniendo de `site.name`.

### 3. Cambiar el favicon

1. Añade el SVG a `public/` y edita `brand.favicon` en `src/config/brand.config.ts`.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   // Valor de brand.favicon
   "lumbre-icon.svg";
   ```

3. Compila, inspecciona `link[rel="icon"]` y abre el recurso desde la vista previa.

<a id="apariencia"></a>

## Apariencia

### 4. Cambiar el color de marca

1. Edita el bloque `@theme` de `src/styles/theme.css`. Ajusta el color del botón, su texto, el hover y el acento editorial en conjunto.
2. Aplica el cambio siguiendo este ejemplo.

   ```css
   @theme {
     --color-primary: #6c3425;
     --color-primary-hover: #522619;
     --color-primary-foreground: #fff;
     --color-accent: #85402c;
   }
   ```

3. Comprueba botones, H1, enlaces, foco y hover. Mide el contraste del texto normal con su fondo en DevTools y comprueba al menos 4.5:1. Repite en oscuro.

### 5. Modificar la paleta clara

1. Ajusta superficies, bordes, estados y textos en `@theme` en `src/styles/theme.css`.
2. Aplica el cambio siguiendo este ejemplo.

   ```css
   @theme {
     --color-background: #fffaf3;
     --color-surface: #ffffff;
     --color-text: #29221e;
     --color-text-muted: #655851;
   }
   ```

3. Activa el modo claro. Revisa tarjetas, campos, filtros y modal.

### 6. Modificar la paleta oscura

1. Edita los mismos tokens dentro del selector oscuro de `src/styles/theme.css`.
2. Aplica el cambio siguiendo este ejemplo.

   ```css
   :root[data-theme="dark"] {
     --color-background: #211c1a;
     --color-surface: #2e2723;
     --color-text: #fbf2e9;
     --color-primary: #ffc4a8;
     --color-primary-foreground: #312117;
   }
   ```

3. Selecciona el modo oscuro, recarga y verifica controles, errores, iconos y contraste.

### 7. Cambiar tipografía y tamaños

1. Ajusta las familias y la escala en `src/styles/theme.css`. Si eliges una fuente propia, incorpora su licencia y su declaración @font-face. La fuente de la demo se importa en `src/main.tsx`.
2. Aplica el cambio siguiendo este ejemplo.

   ```css
   @theme {
     --font-heading: Georgia, serif;
     --font-body: Arial, sans-serif;
     --text-body: 1rem;
     --text-section: clamp(2.4rem, 4vw, 3.8rem);
   }
   ```

3. Revisa saltos de línea, acentos, etiquetas y zoom de 200 %.

<a id="contenido"></a>

## Contenido editorial

### 8. Editar la portada

1. Modifica `home.title`, `accent`, `description` y los botones en `src/content/home.ts`. Los tipos de destino se consultan en `SectionKind`.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   // Valor de home.primary
   ({ label: "Iniciar un proyecto", target: "contact" }) satisfies {
     label: string;
     target: SectionKind;
   };
   ```

3. Comprueba ambos botones y oculta temporalmente el destino para revisar su retirada.

### 9. Editar Nosotros

1. En `src/content/about.ts` actualiza `about.title`, `description`, `image` y las entradas de `principles`. Cada entrada tiene título y texto.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   // Valor de about.principles
   [
     { title: "Misión", text: "Dar identidad a proyectos culturales." },
     { title: "Visión", text: "Acercar el diseño a más comunidades." },
     { title: "Valores", text: "Escucha, colaboración y oficio." },
   ];
   ```

3. Comprueba textos, iconos y lectura a 320 px en la sección Nosotros.

<a id="catalogo"></a>

## Catálogo y recursos

### 10. Agregar un proyecto

1. Guarda la portada en `public/images/projects/` y añade un objeto a `projects` en `src/content/projects.ts`. Usa un id único y la categoría que quieras mostrar.
2. Añade esta instrucción al final del archivo, después de la lista.

   ```ts
   projects.push({
     id: "brasa",
     name: "Brasa",
     category: "Editorial",
     description: "Identidad de un festival de cerámica.",
     image: {
       src: "images/projects/brasa.webp",
       alt: "Catálogo de Brasa sobre una mesa",
       width: 960,
       height: 640,
     },
     tags: ["Dirección de arte"],
   });
   ```

3. Selecciona Editorial, abre la ficha con Enter y ciérrala con Escape. Revisa texto alternativo y retorno del foco.

### 11. Eliminar un proyecto

1. Retira el objeto correspondiente de `projects` en `src/content/projects.ts`. Para vaciar el catálogo completo, utiliza el ejemplo.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   export const projects: Project[] = [];
   ```

3. Comprueba que una categoría sin entradas desaparezca. Un catálogo vacío debe mostrar `portfolio.empty`. Retira la imagen solo si ninguna otra configuración la utiliza.

### 12. Sustituir una imagen

1. Copia el recurso optimizado en `public/images/`. En `src/content/home.ts`, `src/content/about.ts` o `src/content/projects.ts`, actualiza `src`, `width`, `height` y `alt` de la imagen correspondiente.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   // Valor de about.image
   ({
     src: "images/about/taller.webp",
     width: 1200,
     height: 980,
     alt: "Equipo revisando muestras de impresión",
   });
   ```

3. Verifica dimensiones intrínsecas y recorte en ambas orientaciones. Actualiza el crédito y la licencia si corresponde.

<a id="contactos"></a>

## Redes y datos de contacto

### 13. Cambiar, agregar u ocultar redes

1. Edita `social` en `src/config/social.config.ts`. Agrega o elimina entradas por etiqueta y URL. Un destino vacío también oculta el enlace.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   export const social: ExternalLink[] = [
     { label: "Instagram", url: "https://www.instagram.com/" },
   ];
   ```

3. Sustituye la portada por el perfil real y abre el enlace desde Contacto y el pie.

### 14. Modificar el correo

1. Cambia `contactInfo.email` en `src/config/contact.config.ts`.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   // Valor de contactInfo.email
   "equipo@empresa.example";
   ```

3. Comprueba texto y destino mailto en Contacto.

### 15. Cambiar el teléfono

1. Edita `contactInfo.phone` en `src/config/contact.config.ts` e incluye el código internacional.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   // Valor de contactInfo.phone
   "+52 55 0100 0200";
   ```

3. Verifica el teléfono visible y el enlace tel desde móvil.

### 16. Configurar WhatsApp

1. Cambia `contactInfo.whatsapp` en `src/config/contact.config.ts`. Usa el número internacional de la empresa con dígitos seguidos.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   // Valor de contactInfo.whatsapp
   "https://wa.me/525501000200";
   ```

3. Abre el enlace, comprueba el destinatario y cancela antes de enviar. Una cadena vacía oculta el acceso.

<a id="secciones"></a>

## Secciones y navegación

### 17. Agregar una sección

1. Amplía `SectionKind` en `src/types/config.types.ts` con `"services"`. Crea `src/components/sections/Services.tsx` y su archivo de contenido. Importa `Services` en `src/App.tsx` y agrega `services: Services` a `views`.
2. Aplica el cambio siguiendo este ejemplo.

   ```tsx
   // En Services.tsx, importa el contenido desde src/content/services.ts.
   import { services } from "../../content/services";
   import type { SectionProps } from "../../types/config.types";
   import { SectionHeading } from "../ui/SectionHeading";
   export function Services({ primary }: SectionProps) {
     return (
       <div className="shell section-space">
         <SectionHeading {...services} primary={primary} />
       </div>
     );
   }
   // src/content/services.ts
   // export const services = {eyebrow: "Servicios", title: "Cómo te ayudamos"};
   ```

3. Añade `{kind:"services", id:"servicios", label:"Servicios", visible:true}` a `sections` en `src/config/sections.config.ts`. Ejecuta typecheck, navega a `#servicios` y comprueba ambos menús.

### 18. Eliminar una sección

1. Quita su entrada de `sections` en `src/config/sections.config.ts`. Revisa las referencias `target` de `src/content/home.ts` y `src/config/navigation.config.ts`. Si quieres conservar una llamada a la acción, apunta a otro tipo visible.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   // Valor alternativo de home.secondary al retirar el portafolio
   ({ label: "Conocer el estudio", target: "about" }) satisfies {
     label: string;
     target: SectionKind;
   };
   ```

3. Comprueba cabecera, pie y botones. Para retirar también la implementación, elimina el componente, su tipo y la entrada de `views` conjuntamente y actualiza las pruebas afectadas.

### 19. Desactivar temporalmente una sección

1. Cambia a `false` el campo `visible` de su entrada en `src/config/sections.config.ts`. Conserva al menos una visible.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   ({
     kind: "home",
     id: "home",
     label: "Home",
     visible: false,
   }) satisfies Section;
   ```

3. Recarga y comprueba el H1, el enlace del logo y Volver al inicio. Restablece `true` para recuperarla.

### 20. Cambiar el orden

1. Mueve los objetos en `sections` en `src/config/sections.config.ts`. Esta configuración de ejemplo presenta dos secciones.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   export const sections: Section[] = [
     { kind: "portfolio", id: "trabajo", label: "Proyectos", visible: true },
     { kind: "contact", id: "contacto", label: "Contacto", visible: true },
   ];
   ```

3. Contrasta el orden de la página, la cabecera y el pie. Comprueba el indicador activo al desplazarte.

### 21. Agregar un enlace al encabezado

1. Registra o reactiva la sección de destino en `src/config/sections.config.ts`. Edita `label` para cambiar el texto en las dos navegaciones. La llamada a la acción independiente se configura con `navigation.cta` y `target` en `src/config/navigation.config.ts`.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   ({
     kind: "about",
     id: "nosotros",
     label: "El estudio",
     visible: true,
   }) satisfies Section;
   ```

3. Abre el menú a 375 px, navega a El estudio, vuelve a abrirlo y pulsa Escape. Revisa el indicador activo después de desplazarte.

### 22. Modificar el pie

1. Edita `footer.description`, `back` y `legal` en `src/content/footer.ts`. Las redes, el nombre, el año y el menú se resuelven en sus fuentes correspondientes.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   // Valor de footer.legal cuando exista una página publicada
   [{ label: "Privacidad", url: "https://empresa.example/privacidad" }];
   ```

3. Usa un destino real antes de publicar. Verifica el año y que Volver al inicio lleve al primer contenido visible.

<a id="publicacion"></a>

## SEO y publicación

### 23. Configurar metadatos y dominio

1. Edita `seo.title`, `description`, `image` y `card` en `src/config/seo.config.ts`. La ruta de imagen parte de `public/`. Copia `.env.example` a `.env.local` y reemplaza el origen de ejemplo por el definitivo.
2. Aplica el cambio siguiendo este ejemplo.

   ```dotenv
   SITE_BASE=/
   SITE_ORIGIN=https://empresa.example
   ```

3. Compila y revisa `dist/index.html`, `dist/robots.txt` y `dist/sitemap.xml`. Verifica las URL absolutas del origen real y la tarjeta social. Para una demo sin dominio deja SITE_ORIGIN vacío.

<a id="envios"></a>

## Servicio de envío

### 24. Conectar un servicio real

1. Implementa `ContactService` en `src/services/contact.service.ts`. Configura primero el endpoint que recibirá los datos. Este adaptador de ejemplo requiere una API del servidor.
2. Aplica el cambio siguiendo este ejemplo.

   ```ts
   export const contactService: ContactService = {
     async send(message) {
       const response = await fetch("/api/contact", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(message),
       });
       if (!response.ok) throw new Error("El servidor rechazó el envío.");
     },
   };
   ```

3. Edita `demo`, `submit`, `pending`, `success` y `failure` en `src/content/contact.ts` según el comportamiento real. Usa datos sintéticos en pruebas. Fuerza una respuesta de error, conserva el borrador y reintenta. Revisa doble envío y éxito.

EmailJS permite publicar su clave pública y los identificadores de servicio y plantilla. Formspree proporciona un endpoint público de formulario. Aísla la llamada en `send` y trata como error cualquier respuesta fallida. Las claves privadas, tokens administrativos y credenciales SMTP pertenecen al servidor o al panel del proveedor. Configura validación de servidor, límites de uso y medidas antispam en la integración real. Las variables `VITE_*` se incorporan al cliente. [Clave pública de EmailJS](https://www.emailjs.com/docs/faq/is-it-okay-to-expose-my-public-key/).

<a id="entrega"></a>

## Movimiento y entrega

### 25. Desactivar animaciones

1. En `src/styles/theme.css` ajusta `--motion`. Para desactivar también el scroll suave, cambia `scroll-behavior` de `:root` en `src/styles/globals.css`. Conserva la regla `prefers-reduced-motion`.
2. Aplica el cambio siguiendo este ejemplo.

   ```css
   /* theme.css */
   :root {
     --motion: 0ms;
   }
   /* globals.css */
   :root {
     scroll-behavior: auto;
   }
   ```

3. Activa el movimiento reducido del sistema y comprueba las anclas, el menú y los estados de foco.

### 26. Preparar producción

1. Revisa la marca, los datos de prueba, enlaces, imágenes, derechos de uso y servicio de contacto. Ajusta `SITE_BASE` y `SITE_ORIGIN` en la compilación.
2. Aplica el cambio siguiendo este ejemplo.

   ```sh
   npm ci
   npm run check
   npm run preview
   ```

3. Comprueba el HTML inicial, las imágenes y una URL con fragmento en la vista previa. Continúa con la [guía de despliegue](./docs/DEPLOYMENT.md) y la [lista compartida](./AGENTS.md#verificación-y-entrega).
