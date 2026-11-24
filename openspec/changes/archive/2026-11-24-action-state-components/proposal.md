# Proposal

## Why

Los tokens de diseño ya están en `index.css`, pero los componentes compartidos (`Spinner`, `ErrorMessage`, `ErrorFallback`, `NotFoundPage`) siguen con la paleta por defecto de Tailwind, y faltan los componentes de acciones y estados del Design System «Yupana». Las vistas de la Etapa 1 necesitan botones, avisos de error y estados vacíos con el aspecto del DS; construirlos primero, por familia y aislados, evita hacerlo a la vez que las pantallas.

## What Changes

- Nuevos componentes en `shared/components/`: `Icon`, `Logo`, `Button` (primary, secondary, ghost, danger), `IconButton`, `Fab`, `LoadingBar`, `EmptyState` y `ErrorNotice`, con la API del DS.
- `Icon` es un conjunto de SVG inline sin dependencia nueva, con solo los íconos que usan estos componentes: `plus`, `close`, `left`, `right`, `alert`, `list`.
- **BREAKING** (interno): `ErrorMessage` se renombra a `ErrorNotice` y cambia su API: `title` es obligatorio, `message` es opcional y se añade `action`. Se borra `ErrorMessage` y se adaptan sus 4 usos (`ExamplePage` x2, `ExampleDetailPage`, `ErrorFallback`).
- `Spinner` migra a tokens y conserva su comportamiento. Convive con `LoadingBar`: el `Spinner` es la espera de página; `LoadingBar` queda sin consumidor hasta el change de superficies, que la conecta a `useIsFetching` y `useIsMutating` en `RootLayout`.
- `ErrorFallback` se reconstruye con `ErrorNotice` y un `Button` primary «Recargar página»; su comportamiento no cambia.
- `NotFoundPage` migra a tokens y mantiene su `h1` y su enlace de texto «Volver al inicio»; no usa `EmptyState` ni `Button`, porque volver al inicio es navegación, no una acción.
- `Fab` es un `<button>`; cómo navega en el celular se decide en el explore de Inicio.
- La galería gana una sección por componente nuevo y muestra los componentes migrados.
- Texto con los tokens existentes (sin token de 14 px): `Button` usa `text-body-strong`; los textos de `ErrorNotice` y `EmptyState`, `text-body`.

Fuera de alcance: el reset de la paleta por defecto de Tailwind, que entra en el change de superficies al migrar `RootLayout`. Después de este change esas clases (`sky-`, `slate-`, `red-`, `text-white`) solo quedan en `RootLayout` y en `app/example/` (`ExamplePage`, `ExampleDetailPage`, `PostForm`), comprobado con `grep`. También: `RootLayout` (no adopta `Logo` ni `LoadingBar`), `EmptyState` con prop de nivel de título, un `ButtonLink`, `TypeIcon` y sus íconos.

## Capabilities

### New Capabilities

- `ui-actions`: botones del sistema de diseño (`Button`, `IconButton`, `Fab`): variantes, estados deshabilitado y de foco, nombre accesible y tamaño táctil.
- `ui-states`: indicadores y avisos de estado (`Spinner`, `LoadingBar`, `EmptyState`, `ErrorNotice`): cómo se anuncian y cómo se comportan con movimiento reducido.
- `ui-brand`: la marca `Logo` y sus variantes.

### Modified Capabilities

- `dev-gallery`: la galería pasa a tener una sección por cada componente compartido nuevo, y el mensaje de error pasa a llamarse aviso de error.

## Impact

- Código: `src/shared/components/` (8 carpetas nuevas, `ErrorMessage` renombrada a `ErrorNotice`, 4 migradas), `src/app/example/pages/` (2 páginas) y `src/app/gallery/pages/GalleryPage/GalleryPage.tsx`.
- Tests: uno por componente nuevo, y se actualizan los de los 4 migrados y los de las páginas de `example/` que buscan el aviso.
- Specs: `app-navigation` y `remote-data` no cambian, porque describen comportamiento que se mantiene (carga, alerta, recarga, volver al inicio).
- Sin dependencias nuevas. `docs/architecture.md` probablemente no cambia; se revisa en la verificación.
