# Proposal

## Why

`RootLayout` sigue siendo el header provisional: el nombre en texto, enlaces sueltos y la paleta por
defecto de Tailwind. El diseño define otro marco (marca Yupana, barra inferior en el celular, menú
arriba en escritorio y barra de carga), y las vistas de la Etapa 1 necesitan que ya exista. Los
componentes que le faltaban (`Logo`, `LoadingBar`, `Icon`) ya están construidos.

## What Changes

- El header muestra la marca «Yupana» en lugar del texto «Finanzas personales», con la leyenda solo
  en pantallas anchas. **BREAKING**: `RootLayout` deja de recibir `appName`.
- La navegación es una barra fija abajo en pantallas angostas y un menú arriba en anchas. En la
  barra, cada enlace lleva ícono y nombre. Cada elemento de `navItems` declara su ícono.
- `Icon` suma `home` y `chart` (las barras). La casa va con «Ejemplo» y las barras con «Galería»,
  hasta que existan Inicio y Análisis.
- El layout muestra la barra de carga arriba mientras hay consultas o envíos en curso.
- La página adopta el fondo y el color de texto de los tokens.
- Se retiran los colores y los tamaños de texto por defecto de Tailwind (`--color-*` y `--text-*`);
  `RootLayout` y `app/example/` pasan a los tokens, cambiando solo clases.
- `docs/product/pantallas.md`: en escritorio, «Registrar movimiento» va en el contenido de Inicio, no
  en el menú.

Fuera de este change: el botón flotante de la barra (llega con el formulario), `Modal` (change
siguiente), y la hoja de filtros, los chips y `PeriodSwitcher` (nacen con Inicio).

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `app-navigation`: el header muestra la marca Yupana; la navegación cambia de lugar según el ancho;
  hay un indicador de actividad con el servidor.
- `ui-brand`: la leyenda puede mostrarse solo en pantallas anchas.
- `dev-gallery`: la sección de la marca muestra también esa variante.

## Impact

- `src/shared/components/`: `RootLayout`, `Logo`, `Icon` y sus tests. `RootLayout` pasa a depender de
  TanStack Query, así que sus tests y los de `App` necesitan ese provider.
- `src/App.tsx`, `src/index.css`, `index.html` (una clase), `src/app/example/` (clases) y
  `src/app/gallery/`.
- `docs/architecture.md` y `docs/product/pantallas.md`.
- Sin dependencias nuevas.
