# Órbita · Estudio creativo

Landing page de una sola página, en español, para presentar un estudio creativo y tecnológico. La demo incluye cuatro secciones configurables, navegación por anclas, modo claro y oscuro persistente, portafolio de seis proyectos con filtros y fichas, y un formulario de contacto simulado. Los recursos visuales y la fuente se sirven desde la propia aplicación.

## Ejecutar

Requiere Node 24 o posterior, y npm 10 o posterior. En la raíz del repositorio:

```sh
npm ci
npm run dev
```

Abre la URL indicada por Vite. Para comprobar el sitio listo para alojamiento estático:

```sh
npm run check
npm run preview
```

La compilación queda en `dist/`. El servidor de vista previa utiliza normalmente `http://localhost:4173/`.

## Comandos

| Comando             | Función                                       |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Desarrollo con recarga                        |
| `npm run build`     | Tipos y compilación de producción             |
| `npm run preview`   | Vista previa local de dist                    |
| `npm run lint`      | ESLint                                        |
| `npm run format`    | Aplicar Prettier                              |
| `npm run typecheck` | TypeScript estricto                           |
| `npm run test`      | Vitest y React Testing Library, una ejecución |
| `npm run check`     | Lint, tipos, pruebas y compilación            |

## Estructura y personalización

React, TypeScript, Vite, Tailwind CSS y Lucide React forman la interfaz. El sitio usa HTML semántico, anclas, CSS Grid, Flexbox y dialog nativo.

| Ruta                                        | Contenido                                                   |
| ------------------------------------------- | ----------------------------------------------------------- |
| `src/config/`                               | Marca, secciones, navegación, redes, datos de contacto, SEO |
| `src/content/`                              | Textos editables, imágenes y catálogo                       |
| `src/styles/`                               | Paletas, tokens y composición responsiva                    |
| `src/components/`                           | Estructura, secciones e interfaz                            |
| `src/context/` y `src/hooks/`               | Tema y sección activa                                       |
| `src/services/`, `src/types/`, `src/utils/` | Contratos, envío y validación                               |
| `public/`                                   | Imágenes, favicon y licencia tipográfica                    |
| `tests/`                                    | Pruebas de comportamiento                                   |
| `vite.config.ts`                            | HTML de SEO, robots, sitemap y pruebas                      |

Empieza por [personalización](./docs/CUSTOMIZATION.md). Consulta la [arquitectura](./docs/ARCHITECTURE.md) y la [guía de despliegue](./docs/DEPLOYMENT.md) cuando conectes un servicio o publiques la plantilla. Los agentes disponen de una [guía operativa](./AGENTS.md) y de [26 procedimientos con ejemplos](./CLAUDE.md).

## Datos de la demo

El formulario valida los campos y simula una espera. Los datos se mantienen en memoria. Antes de poner el sitio en uso comercial, sustituye los contactos ilustrativos, los enlaces a las portadas de redes, las imágenes y los proyectos según el cliente. Configura el dominio en `SITE_ORIGIN`, la base en `SITE_BASE` y el servicio real en `src/services/contact.service.ts`. Revisa también los textos del formulario y las páginas legales que correspondan.

## Verificación de la entrega

La instalación limpia con `npm ci` y la comprobación `npm run check` finalizaron correctamente. Pasaron las 13 pruebas de Vitest. La revisión en Edge cubrió 320, 375, 425, 768, 1024, 1280, 1440 y 1920 px en ambos temas, orientación horizontal, anclas, menú, filtros, diálogo, formulario e imágenes. Axe completó seis comprobaciones de accesibilidad en menú, diálogo y formulario con errores, en claro y oscuro, sin detectar infracciones en las reglas evaluadas.

Se comprobó una marca alternativa, un color distinto y Home oculto bajo una ruta de subdirectorio con dominio de prueba. Se verificaron el H1, los enlaces, la identidad y los archivos SEO antes de restaurar la demo.

| Lighthouse        | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| ----------------- | ----------: | ------------: | ---------------: | --: |
| Objetivo mínimo   |          90 |            95 |               95 |  95 |
| Móvil medido      |          98 |           100 |              100 | 100 |
| Escritorio medido |         100 |           100 |              100 | 100 |

Medición local de la compilación con Lighthouse 12.8.2 y Edge sin ventana. Una ejecución por perfil, con simulación móvil de 412 × 823 px y CPU 4×, y escritorio de 1350 × 940 px y CPU 1×. Queda pendiente la evaluación en el alojamiento y los dispositivos físicos del cliente.

## Recursos visuales

La escultura orbital, el símbolo y las seis portadas se crearon para esta plantilla y pueden reutilizarse al adaptarla. La fotografía del equipo es de Annie Spratt y se incluye como WebP local bajo la licencia de Unsplash. [Fotografía original](https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg) · [Licencia de Unsplash](https://unsplash.com/license).

DM Sans se distribuye mediante Fontsource y conserva su [licencia OFL](./public/DM-Sans-LICENSE.txt). Los iconos proceden de Lucide React.
