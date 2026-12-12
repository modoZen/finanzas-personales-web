# Tasks

## 1. Escala tipográfica

- [ ] 1.1 Cambiar en `src/index.css` los tokens `title` (24/32), `heading` (20/28), `body-strong` (16/24), `body` (16/24) y `caption` (14/20), sin tocar `display`, `small` ni los pesos; verificar con `git diff src/index.css` que solo cambian esos valores.
- [ ] 1.2 Comprobar que los componentes heredan la escala sin editar su código: campos a 16 (`TextField`, `SelectField`), monto (`AmountField`) y nombre del `Logo` a 20, h1 de `NotFoundPage` a 24; verificar leyendo el tamaño calculado en `/gallery` y en la página de no encontrada con el Chromium de `~/.cache/ms-playwright/`.
- [ ] 1.3 Revisar que `GalleryPage` no muestre cifras viejas (`grep -nE "26|17|15|13" src/app/gallery`) y que su sección de estilos de texto refleje la escala nueva.
- [ ] 1.4 Revisar a 320 y 375 px que nada se desborde ni se parta mal con los textos más grandes (galería: `SegmentedControl`, `Button`, `EmptyState`, `ErrorNotice`); informar de lo que no se pudo verificar.
- [ ] 1.5 Ejecutar `npm run lint`, `npx tsc --noEmit` (o el script de tipos del proyecto) y `npm test`; verificar que pasan sin cambios en los tests.

## 2. Documentación

- [ ] 2.1 Añadir a `docs/conventions.md` el punto 9 «Tipografía» con las dos reglas (solo los estilos de la escala, se sube el peso y no se inventa un tamaño ni se usa `text-sm`/`text-lg` de Tailwind; el texto que se escribe en un control usa 16 px o más, por el zoom de Safari en iOS, sin bloquear el zoom), sin copiar valores ni reglas del DS; verificar releyendo el archivo y que `npx prettier --check docs/conventions.md` pasa.
- [ ] 2.2 Confirmar que `docs/architecture.md` no necesita cambios (la regla 23 sigue igual) y que el punto 9 no contradice los demás; verificar con `grep -n "text-" docs/*.md`.

## Workflow follow-up

- Entregar los comandos de commit al terminar cada grupo (`docs/workflow.md`).
- Archivar el change tras la revisión.
