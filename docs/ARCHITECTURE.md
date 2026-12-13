# Arquitectura

## Del contenido a la pantalla

`main.tsx` monta `ThemeProvider` y `App`. El registro `sections` aporta el tipo estable, el identificador del fragmento, la etiqueta de navegación, la posición y la visibilidad. `visibleSections` comprueba identificadores válidos y únicos, tipos únicos y la presencia de contenido visible. También se comprueba el registro al iniciar Vite y se rechazan identificadores de proyecto repetidos.

`App` elige un componente por tipo. Asigna el H1 al primer contenido visible y pasa la colección a Header, Footer y las secciones. Los botones resuelven sus destinos por tipo. Si se oculta un destino, desaparece el botón. Las anclas gestionan el historial nativo y los enlaces compartidos. La apertura por fragmento espera a que React monte el contenido. El desplazamiento se mide como máximo una vez por fotograma y se compara con el borde inferior del encabezado.

## Componentes

| Pieza                                  | Responsabilidad                                           |
| -------------------------------------- | --------------------------------------------------------- |
| Header / Brand / Footer                | Identidad, navegación, menú móvil y controles globales    |
| Hero / About                           | Composición de portada, disciplinas y presentación        |
| SectionHeading                         | Jerarquía y tratamiento compartido de títulos             |
| Portfolio / ProjectCard / ProjectModal | Categorías derivadas, selección y ficha con dialog nativo |
| Contact / ContactForm                  | Contacto, validación, espera, aviso y reintento           |

Las tarjetas y el modal viven junto a Portfolio porque solo esa sección los consume. La clase `.shell` implementa los contenedores sin añadir un componente React. La configuración se tipa en `src/types/config.types.ts`. El contrato del formulario permanece junto al servicio que lo consume.

## Estilos y tema

`globals.css` importa Tailwind y `theme.css`. Los tokens de `@theme` exponen utilidades como `bg-primary`; los alias de `@theme inline` enlazan `text-foreground` y `text-muted` a los tokens de texto. El selector raíz con `data-theme="dark"` sobrescribe colores y sombras. DM Sans se empaqueta con la aplicación. [Variables de tema de Tailwind](https://tailwindcss.com/docs/theme).

Vite inserta las funciones puras de lectura de preferencia en el HTML inicial. Se consulta el valor válido en localStorage, después las consultas del sistema y finalmente `site.defaultTheme`. React usa las mismas funciones. Si el almacenamiento falla, el modo manual dura la visita. Mientras falte elección manual se escuchan cambios del sistema. CSS aplica movimiento reducido y compensa la altura del encabezado.

## Portafolio y formulario

Los filtros se obtienen con un conjunto de categorías. Un catálogo vacío presenta el mensaje editable. El modal usa `showModal()`, la gestión nativa del foco modal y un retorno explícito al botón de origen.

ContactForm recibe un `ContactService` con `send(message): Promise<void>`. Primero valida los campos y enfoca el primer error. Un bloqueo síncrono impide duplicados incluso antes de que React pinte el estado pendiente. Solo se limpian los datos tras una respuesta correcta. Un rechazo conserva el borrador y habilita otro intento. La demo espera en memoria y no utiliza red ni almacenamiento de mensajes. Para integrar un proveedor sigue el [procedimiento de envío](../CLAUDE.md#envios).

## Compilación y extensión

El plugin local de Vite inserta HTML de SEO y genera robots y, con dominio, sitemap. Las URL de imágenes usan la base de despliegue. Se elige una página de cliente con metadatos estáticos para desplegar el mismo directorio en cualquier hosting estático. Las instrucciones para añadir tipos de sección y servicios están en [mantenimiento](../CLAUDE.md#secciones).
