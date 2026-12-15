# Proposal

## Why

Tres pantallas de la Etapa 1 necesitan una ventana modal: el formulario de movimiento en escritorio,
la confirmación de eliminar y la confirmación del saldo inicial. El Design System define `Modal`, pero
su bundle es un `div` sin trampa de foco y deja el foco y el bloqueo del fondo a quien lo usa. Es el
siguiente componente del roadmap, tras `surfaces-navigation`, y ninguna de esas vistas puede empezar
sin él.

## What Changes

- Nuevo `Modal` en `shared/components/`, sobre el `<dialog>` nativo abierto con `showModal()`. El
  navegador pone la trampa de foco, deja el fondo inerte y devuelve el foco al cerrar.
- API: `title`, `onClose`, `children`, `footer?` y `closeOnBackdrop?` (apagado por defecto). Sin `open`:
  el modal se abre al montarse y se cierra al desmontarse. `Modal` no sabe de `isPending`: quien lo
  usa ignora `onClose` mientras guarda.
- `Escape`, la cancelación del navegador (el gesto atrás de Android), el botón de cerrar y (si
  `closeOnBackdrop`) el clic en la capa llaman a `onClose`. El
  botón de cerrar va al final del DOM y se coloca arriba a la derecha con CSS, de modo que el foco
  inicial cae en el primer control del cuerpo.
- Reset de los estilos del navegador para `<dialog>` y `::backdrop`, con la capa en `overlay` y
  `shadow-modal`.
- Dos reglas globales en `index.css` bajo `@layer base`: el scroll de la página queda bloqueado
  mientras hay un diálogo abierto y `scrollbar-gutter: stable` evita el salto de la barra.
- `setup-tests.ts` define `showModal()` y `close()` de `HTMLDialogElement` solo si jsdom no los trae.
- La galería suma la sección de `Modal` con un `ModalDemo` que se usa dos veces (normal y con
  `closeOnBackdrop`). Es una excepción a «página solo con JSX», porque un modal necesita estado para
  abrirse.
- Documentación: `architecture.md` (reglas 19 y 23, y la excepción de la galería) y `conventions.md`
  (regla 7: los rellenos de APIs que faltan en jsdom no son mocks).

Fuera de este change: `ConfirmDialog` (composición de `Modal`), `data-autofocus` (entra con un uso
real), el foco al desmontar cuando el disparador ya no existe (la confirmación que reemplaza al
formulario se decide en el explore de Inicio), el hook de estado abierto del lado de quien lo usa, las
animaciones y el modal global de errores (va con `store/`).

## Capabilities

### New Capabilities

- `ui-modal`: ventana modal compartida: apertura y cierre, formas de pedir el cierre, foco, fondo
  inerte y scroll bloqueado, y su aspecto.

### Modified Capabilities

- `dev-gallery`: la galería muestra una sección de `Modal`, con el ejemplo abierto desde un botón.

## Impact

- `src/shared/components/Modal/` (componente y test), `src/index.css`, `src/setup-tests.ts`.
- `src/app/gallery/`: `ModalDemo` y su sección en `GalleryPage`, con sus tests.
- `docs/architecture.md` y `docs/conventions.md`.
- Sin dependencias nuevas.
