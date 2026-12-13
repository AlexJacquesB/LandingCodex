# Guía operativa de Órbita

## Contexto y alcance

Plantilla de estudio creativo para equipos que adaptan una marca con conocimientos básicos de frontend. La página estática contiene cuatro secciones, navegación por fragmentos y un formulario simulado en memoria. Las fotografías, ilustraciones y fuentes se sirven localmente. El proyecto abarca la interfaz y la compilación estática.

Versiones resueltas en la entrega según `package-lock.json`:

| Herramienta                      | Versión          |
| -------------------------------- | ---------------- |
| React y React DOM                | 19.3.1           |
| TypeScript                       | 5.9.3            |
| Vite                             | 7.3.8            |
| Tailwind CSS y su plugin de Vite | 4.3.5            |
| Lucide React                     | 0.577.0          |
| ESLint / Prettier                | 10.17.0 / 3.10.2 |
| Vitest / React Testing Library   | 4.1.12 / 16.3.3  |

## Preparación y comandos

Usa Node 24 o posterior y npm 10 o posterior. La entrega se verificó con Node 24.11.1 y npm 11.6.2. Ejecuta los comandos en la raíz. PowerShell admite `npm.cmd` si la configuración local restringe el script `npm.ps1`.

| Comando             | Cuándo usarlo                  | Efecto                                                                         |
| ------------------- | ------------------------------ | ------------------------------------------------------------------------------ |
| `npm ci`            | Clonar o reproducir el entorno | Reconstruye node_modules a partir del lock                                     |
| `npm run dev`       | Editar y ver cambios           | Inicia Vite y su caché local                                                   |
| `npm run typecheck` | Cambiar contratos              | Comprueba tipos sin emitir archivos                                            |
| `npm run lint`      | Revisar código                 | Informa diagnósticos sin reescribir                                            |
| `npm run format`    | Aplicar formato                | Reescribe los archivos que gestiona Prettier                                   |
| `npm run test`      | Verificar interacciones        | Ejecuta Vitest una vez con jsdom                                               |
| `npm run build`     | Empaquetar                     | Comprueba tipos y regenera dist                                                |
| `npm run preview`   | Revisar la compilación         | Sirve dist por HTTP local                                                      |
| `npm run check`     | Entregar cambios               | Encadena lint, tipos, pruebas y Vite build. Interrumpe la cadena ante un fallo |

## Mapa del repositorio

- `src/config/` contiene identidad, registro de secciones, contacto, redes, SEO y opciones del menú. [Cambiar de marca](./CLAUDE.md#marca).
- `src/content/` contiene textos y proyectos tipados. [Editar proyectos](./CLAUDE.md#catalogo).
- `src/App.tsx` valida el registro y construye las secciones en el orden visible. La primera recibe el H1. Header y Footer reciben la misma colección. [Cambiar navegación](./CLAUDE.md#secciones).
- `src/components/layout/`, `sections/` y `ui/` reúnen la estructura, las vistas y los elementos compartidos. `src/hooks/useActiveSection.ts` sincroniza el menú con la posición de la página.
- `src/styles/theme.css` define tokens y paletas. `globals.css` importa Tailwind y aplica la composición responsiva. [Cambiar apariencia](./CLAUDE.md#apariencia).
- `src/context/` comparte la resolución del tema con el encabezado HTML generado por Vite. La elección manual precede al sistema y al valor predeterminado.
- `src/services/contact.service.ts` declara la interfaz de envío que consume el formulario. `src/utils/validation.ts` comprueba los campos. [Integrar envíos](./CLAUDE.md#envios).
- `src/types/` contiene los contratos de contenido y configuración. `public/` conserva los recursos estáticos. `tests/` comprueba interacciones y configuraciones alternativas.
- `vite.config.ts` inserta metadatos y genera archivos para buscadores. [Configurar publicación](./CLAUDE.md#publicacion).

Consulta las guías de [personalización](./docs/CUSTOMIZATION.md), [arquitectura](./docs/ARCHITECTURE.md) y [despliegue](./docs/DEPLOYMENT.md).

## Procedimiento de modificación

1. Lee la solicitud y revisa `git status --short` y los cambios locales relevantes.
2. Ubica el dato en la [tabla de referencia](./CLAUDE.md#referencia). Consulta la [guía de personalización](./docs/CUSTOMIZATION.md) antes de editar componentes.
3. Conserva el trabajo ajeno y limita la edición al área responsable. Usa el contrato existente para que el cambio llegue a todos sus consumidores.
4. Ejecuta las comprobaciones pertinentes y actualiza las guías afectadas.

## Convenciones y límites

Mantén TypeScript estricto, nombres de código en inglés, interfaz, comentarios de edición y documentación en español. Reutiliza componentes, utiliza variables semánticas y conserva la configuración como origen de los datos. Comprueba teclado, ambos temas y disposición móvil. Justifica cada dependencia nueva. Conserva las funciones existentes salvo petición expresa. Las credenciales privadas pertenecen al servidor. Los datos del formulario de demo permanecen en memoria.

## Verificación y entrega

Copia la lista en el informe del cambio. Marca únicamente lo comprobado y explica lo pendiente o lo que queda fuera de la modificación.

- [ ] Compilación correcta, sin errores de TypeScript ni ESLint.
- [ ] Pruebas disponibles aprobadas.
- [ ] Navegación, anclas, enlaces y menú móvil funcionales.
- [ ] Ambos temas funcionan y la preferencia persiste.
- [ ] Diseño adaptable en móvil y escritorio.
- [ ] Teclado, foco y contraste revisados.
- [ ] Formulario y estados de envío comprobados.
- [ ] Rutas, ejemplos y documentación actualizados.

Entrega archivos modificados, motivo, comandos, resultados y limitaciones. Actualiza este documento al cambiar reglas compartidas o comandos. Mantén los procedimientos de personalización en CLAUDE.md y actualiza los ejemplos de usuario cuando cambien rutas, configuración o arquitectura.
