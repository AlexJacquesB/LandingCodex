# Adaptar la demo a tu empresa

Inicia la aplicación con `npm ci` y `npm run dev`. Mantén el navegador abierto mientras editas. Los textos se encuentran en `src/content/`, los datos de la empresa en `src/config/` y la apariencia en `src/styles/theme.css`. Para prepararte una copia del proyecto, incluye los directorios fuente, los archivos de configuración y el lock de npm.

## Ejemplo de adaptación

Imagina que vas a convertir Órbita en un taller editorial llamado **Taller Lumbre**. Estos cambios usan la estructura que ya existe.

| Qué se verá               | Archivo y propiedad                                | Antes             | Después           |
| ------------------------- | -------------------------------------------------- | ----------------- | ----------------- |
| Nombre en logo, pie y SEO | `src/config/site.config.ts` → `site.name`          | `"Órbita"`        | `"Taller Lumbre"` |
| Titular                   | `src/content/home.ts` → `home.title`               | `"Diseño que"`    | `"Historias que"` |
| Línea de acento           | Mismo archivo → `home.accent`                      | `"mueve marcas."` | `"toman forma."`  |
| Botón principal claro     | `src/styles/theme.css` → `--color-primary`         | `#324ee5`         | `#6c3425`         |
| Etiqueta del menú         | `src/config/sections.config.ts` → `label` de about | `"Nosotros"`      | `"El taller"`     |

Conserva las comillas de las cadenas. El color de acento del titular y el hover del botón tienen sus propios tokens. Una marca cálida puede usar este ajuste en la paleta clara.

```css
@theme {
  --color-primary: #6c3425;
  --color-primary-hover: #522619;
  --color-primary-foreground: #fff;
  --color-accent: #85402c;
}
```

Abre el selector de tema y adapta también los valores del bloque oscuro. Usa un acento luminoso sobre las superficies oscuras y comprueba el contraste con el texto de los botones.

## Imágenes y contenidos

Copia la nueva imagen en el subdirectorio correspondiente de `public/images/`. En el archivo de contenido introduce la ruta relativa a `public/`, el ancho, el alto y una descripción de la imagen. Así se conservan las rutas al publicar bajo un subdirectorio. Reemplaza los dos símbolos de la marca en `public/images/branding/` y consulta sus rutas en `src/config/brand.config.ts`.

Por ejemplo, guarda la portada y añade esta instrucción al final de `src/content/projects.ts`, después de la lista `projects`.

```ts
projects.push({
  id: "brasa",
  name: "Brasa",
  description: "Catálogo ilustrado de un festival de cerámica.",
  category: "Editorial",
  image: {
    src: "images/projects/brasa.webp",
    alt: "Cubierta impresa del catálogo Brasa",
    width: 960,
    height: 640,
  },
  tags: ["Diseño editorial"],
});
```

El filtro Editorial aparecerá al guardar. La imagen se mostrará en la tarjeta y en la ficha del proyecto. Quita cualquier entrada para retirarla. El último proyecto de una categoría también retira ese filtro.

## Orden y visibilidad

En `src/config/sections.config.ts` mueve las entradas en el arreglo para cambiar el orden. Por ejemplo, cambia el campo `visible` de la entrada Home de `true` a `false`. Se actualizarán la portada, el encabezado principal, el menú, el pie y el destino de regreso al inicio. Escribe identificadores distintos con letras minúsculas, números o guiones y conserva al menos una sección visible.

## Comprobación visual

1. Recorre la página a 375 px y en escritorio. Abre el menú móvil, filtra proyectos y navega con Tab, Enter y Escape.
2. Usa la luna o el sol, recarga la página y confirma la paleta elegida. Revisa ambos logotipos, el texto del Hero, los campos del formulario, el foco y el modal.
3. Prueba el formulario primero vacío y luego con datos ficticios. El aviso de éxito confirma la simulación local.
4. Ejecuta `npm run check` y `npm run preview`. Abre el código fuente inicial para verificar el título y los metadatos.

La [tabla y los 26 procedimientos](../CLAUDE.md#referencia) detallan el archivo y la propiedad de cada tarea, incluidos WhatsApp, SEO, tipografías y el adaptador de envío.
