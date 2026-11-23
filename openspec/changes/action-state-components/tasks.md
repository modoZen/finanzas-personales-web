# Tasks

Cada grupo termina con `npm run lint`, `npm run test` y `npm run build` en verde, y con una pausa para que el usuario haga el commit (`docs/workflow.md`). Los tests siguen las convenciones de `docs/conventions.md` (un archivo por componente, `userEvent.setup()` por test).

## 1. Icon y Button

- [x] 1.1 Crear `shared/components/Icon/Icon.tsx` con los íconos `plus`, `close`, `left`, `right`, `alert` y `list` (SVG inline, `aria-hidden`, `currentColor`) y su test; verificar que cada nombre dibuja un SVG oculto a las tecnologías de apoyo y que `className` llega al SVG.
- [x] 1.2 Crear `shared/components/Button/Button.tsx` con las variantes `primary` (por defecto), `secondary`, `ghost` y `danger`, `icon?`, `type="button"` por defecto, tokens (`text-body-strong`, `rounded-pill`, `shadow-fab`, foco y deshabilitado) y su test; verificar variante por defecto, no envío de formulario, ícono oculto, y que un botón deshabilitado no ejecuta `onClick`.
- [x] 1.3 Añadir a `GalleryPage` las secciones «Icon» (los seis íconos, cada uno con su nombre) y «Button» (las 4 variantes, con ícono y deshabilitado), una región por componente, y actualizar su test; verificar que cada sección es una región con su encabezado y que la de «Icon» muestra seis íconos con su nombre.

## 2. IconButton y Fab

- [x] 2.1 Crear `shared/components/IconButton/IconButton.tsx` (`icon`, `label` obligatorio como `aria-label`, 44 × 44, color `primary`) y su test; verificar el nombre accesible y que dispara `onClick`.
- [x] 2.2 Crear `shared/components/Fab/Fab.tsx` (`<button type="button">` de 56 px, `aria-label` por defecto «Registrar movimiento», `shadow-fab`) y su test; verificar la etiqueta por defecto, una etiqueta propia y `onClick`.
- [x] 2.3 Añadir a `GalleryPage` las secciones «IconButton» y «Fab» y actualizar su test; verificar con el test de la galería.

## 3. LoadingBar y Spinner

- [x] 3.1 Crear `shared/components/LoadingBar/LoadingBar.tsx` (`active`, `label`, `role="progressbar"`, riel `primary-soft` y segmento `primary`, fija y atenuada con `motion-reduce`) y su test; resolver el `@keyframes` dentro de `@theme` o con una utilidad nativa, y detenerse y consultar si exigiera CSS global (regla 23). Verificar la etiqueta por defecto, que con `active={false}` no se renderiza nada y que las clases de movimiento reducido están presentes.
- [x] 3.2 Migrar `Spinner` a tokens (`border-primary-tint`, `border-t-primary`) sin cambiar su comportamiento; verificar que los tests existentes pasan sin cambios de contenido y que no queda ninguna clase de la paleta por defecto en el archivo.
- [x] 3.3 Añadir a `GalleryPage` la sección «LoadingBar» y mantener «Spinner» (ya migrado); verificar con el test de la galería.

## 4. ErrorNotice y EmptyState

- [ ] 4.1 Renombrar `ErrorMessage` a `ErrorNotice` (carpeta, archivo y test) con la API `title` obligatorio, `message?`, `action?`, `role="alert"`, ícono `alert` y tokens; verificar los casos: título y mensaje, solo título, acción operable.
- [ ] 4.2 Adaptar todos los consumidores (`ExamplePage` x2, `ExampleDetailPage` y `ErrorFallback`: import y props, con `title` obligatorio, `title="Algo salió mal"` y el mismo `message`), de modo que el grupo compile tras el renombrado de la 4.1; `ErrorFallback` conserva por ahora su `<button>` actual, que la 5.1 sustituye. Verificar que los tests de esas páginas y el de `ErrorFallback` pasan, que `npm run build` compila y que `grep -r ErrorMessage src` devuelve cero resultados, sin excepción.
- [ ] 4.3 Crear `shared/components/EmptyState/EmptyState.tsx` (título en `h3`, `text?`, `action?`, `icon` con `list` por defecto, ícono decorativo) y su test; verificar título solo, título con texto y acción operable, e ícono oculto.
- [ ] 4.4 Actualizar `GalleryPage`: la sección «ErrorMessage» pasa a «ErrorNotice» (solo título, título y mensaje, con acción) y se añade «EmptyState»; actualizar su test; verificar con el test de la galería.

## 5. ErrorFallback y NotFoundPage

- [ ] 5.1 Sustituir el `<button>` de `ErrorFallback` (que ya usa `ErrorNotice` desde la 4.2) por un `Button` primary «Recargar página», pasado como `action`, que recarga con `window.location.reload`; verificar que su test existente sigue pasando (alerta con el mensaje, un único botón, recarga una vez) y que `App.test.tsx` también.
- [ ] 5.2 Migrar `NotFoundPage` a tokens (`text-title`, `text-ink-muted`, `Link` con `text-primary underline hover:text-primary-hover`) sin cambiar su estructura ni sus textos; verificar que su test existente pasa y que no queda ninguna clase de la paleta por defecto en el archivo.
- [ ] 5.3 Comprobar que la galería muestra `ErrorFallback` con el nuevo aspecto; verificar con el test de la galería y revisando `/gallery` en el navegador (anotar lo que no se pudo ver).

## 6. Logo, galería y cierre

- [ ] 6.1 Crear `shared/components/Logo/Logo.tsx` (símbolo SVG oculto, nombre «Yupana», `tagline`, `showName`, `role="img"` con `aria-label="Yupana"` cuando no hay nombre) y su test; verificar marca completa, con leyenda y solo el símbolo.
- [ ] 6.2 Añadir a `GalleryPage` la sección «Logo» (completa, con leyenda y solo el símbolo) y actualizar su test; verificar con el test de la galería.
- [ ] 6.3 Revisar toda la galería en el navegador frente al DS «Yupana»: foco con teclado, estados deshabilitados, movimiento reducido y aspecto; informar de lo que no se pudo comprobar.
- [ ] 6.4 Comprobar que el build de producción no incluye el código de la galería ni los textos nuevos de la galería (`grep` sobre `dist/`), como exige la spec `dev-gallery` (el build de contraste necesita `NODE_ENV=development`).
- [ ] 6.5 Buscar con `grep` las clases de la paleta por defecto de Tailwind (`sky-`, `slate-`, `red-`, `text-white`…) en `src/` fuera de los tests y verificar que solo quedan en `RootLayout` y en `app/example/` (`ExamplePage`, `ExampleDetailPage`, `PostForm`); cualquier otro archivo con esas clases se migra o se consulta antes de cerrar.
- [ ] 6.6 Verificar que el change respeta `docs/architecture.md` y `docs/conventions.md` y confirmar si el change tomó alguna decisión de estructura; si la tomó, actualizar `docs/architecture.md` y verificarlo releyéndolo, y si no, dejarlo anotado en el informe de verificación.

## Workflow follow-up

- Archivar el change con `/opsx:archive` una vez implementado y verificado; los specs `ui-actions`, `ui-states` y `ui-brand` pasan a ser principales y `dev-gallery` se actualiza.
- Adopción de `Logo` y conexión de `LoadingBar` en `RootLayout`: change de superficies y navegación.
- Cómo navega el `Fab` en el celular: explore de Inicio.
- Reset de la paleta por defecto de Tailwind: change de superficies, al migrar `RootLayout`.
