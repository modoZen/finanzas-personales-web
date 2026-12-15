# Design

## Context

Ver proposal.md. Además:

- `RootLayout` vive en `shared/`, recibe `appName` y `navItems`, y envuelve el `ErrorBoundary` y el
  `Suspense` (regla 15 de `architecture.md`).
- El `QueryClientProvider` está en `main.tsx`, por encima de `App`.
- El lienzo dibuja dos anchos, celular (390 px) y escritorio. El corte entre ambos no está definido.
- Referencias visuales: tableros `InicioCelular` e `InicioEscritorio`, y README del DS de `Logo` y
  `LoadingBar`.

## Goals / Non-Goals

**Goals:**

- Un solo marco que sirva en celular y escritorio con un solo DOM.
- Que solo se puedan usar colores y estilos de texto que sean tokens.

**Non-Goals:**

- Pantallas sin marco (formulario en celular, saldo inicial, tablas de detalle).
- Un espacio en el header para controles de la página.
- Pasar `app/example/` a los componentes compartidos.
- Cambiar el `<title>` del documento.

## Decisions

### Un solo `<nav>` que cambia de posición

El `<nav>` se queda dentro del `<header>` y por CSS es `fixed` abajo, y desde `md` un elemento más de
la fila del header. El ícono se oculta desde `md`.

- **Un solo corte, `md` (768 px):** el menú sube y la leyenda aparece con el mismo prefijo.
- **Alternativa, dos `<nav>` alternados:** duplica los enlaces en jsdom, que no aplica CSS, y obliga
  a mantener dos marcados.
- El `<header>` no puede llevar `transform`, `filter` ni `backdrop-filter`: cambiarían la referencia
  del `fixed`.

### Espacio para la barra

La barra mide 76 px (`h-19`), como en el lienzo. `main` la despeja con su relleno inferior (`pb-23`:
la barra más 16 px). `RootLayout` agrega `max-md:scroll-pb-23`, igual a ese relleno, a
`document.documentElement` en un efecto al montarse y la quita al desmontarse, para que un control
enfocado y su anillo no queden debajo.

- **En `<html>`,** porque `scroll-padding` solo actúa en el elemento que hace scroll. El espacio existe
  solo mientras existe la barra, y vive junto a ella.
- **La clase va como string literal,** para que Tailwind la genere.
- **Con `scroll-pb-19`, el alto justo de la barra, no alcanza:** el control queda pegado a ella, su
  anillo de 4 px se esconde debajo y el selector segmentado queda además tapado en parte.
- **Alternativa, clase fija en `index.html`:** ata a todas las pantallas, también a las que no lleven
  barra.
- **Alternativa, variante `has-[…]` en `<html>`:** sigue en `index.html` y depende de un selector sobre
  el marcado del layout.
- **Alternativa, barra `sticky`:** exige sacar el `<nav>` del header o reordenar con grid.
- **Alternativa, regla en `index.css`:** sería CSS global, que la regla 23 manda a `styles/`.

### Medidas

Salen del lienzo, traducidas a tokens y a la escala:

| Parte | Angosta | Desde `md` |
| --- | --- | --- |
| Header | sin fondo ni borde | `bg-surface`, borde `line` abajo, ancho máximo 1180 px |
| Navegación | `bg-surface`, borde `line` arriba, columnas iguales | píldora `bg-bg` con relleno |
| Enlace | ícono de 22 px sobre `text-small` | `text-caption`, alto 44 px |
| Actual | `text-primary` y negrita | además `bg-surface` y `shadow-raised` |
| Contenido | margen lateral 16 px | margen 32 px, ancho máximo 1180 px |

- El lienzo dibuja enlaces de 40 px en escritorio; se usan 44 px, el mínimo táctil del DS.
- En `forced-colors` el enlace actual va subrayado. Es una utilidad sin color, así que no amplía la
  excepción de la regla 23.
- El contenedor del layout pone `bg-bg`, `text-ink` y `min-h-dvh`.

### `tagline?: boolean | 'desktop'` en `Logo`

`true` muestra la leyenda siempre; `'desktop'`, solo desde `md`. `RootLayout` pasa `'desktop'`. La
regla no vive en el `Logo` porque los tableros de login y crear cuenta en celular sí llevan leyenda.
Descartado pintar dos logos y ocultar uno.

### `LoadingBar` en `RootLayout`

`RootLayout` lee `useIsFetching()` y `useIsMutating()` y coloca la barra `fixed` arriba. `shared/`
puede depender de TanStack Query porque no es conocimiento del negocio (regla 9).

- **Alternativa, prop desde `App`:** deja `RootLayout` sin provider, pero reparte el layout en dos.
- El `Spinner` del `Suspense` y el de cada página se mantienen: son la espera de una página sin datos.
  En una primera carga se verán la barra y el `Spinner` a la vez.

En `forced-colors` el riel y el segmento se pintaban del color de la página y la barra no se veía. El
segmento lleva `forced-colors:bg-[Highlight]`, un color del sistema, que la regla 23 permite ahí. El
riel queda sin pintar.

Los enlaces inactivos llevan `hover:text-primary`.

### `navItems` declara su ícono

`NavItem.icon` es obligatorio, de tipo `IconName`. `home` y `chart` copian los trazos del lienzo con el
grosor del set (2.2; el lienzo usa 2).

### Retiro de los valores por defecto

`--color-*: initial` y `--text-*: initial` al inicio de `@theme`. Se comprobó compilando aparte: se
dejan de generar las clases por defecto, y `text-center`, `text-shadow-*`, `transparent` y `current`
siguen funcionando. `white` y `black` también se van.

En `app/example/` cambian solo clases:

| Antes | Después |
| --- | --- |
| `text-2xl font-bold` | `text-title` |
| `text-sm text-red-700` | `text-small text-error` |
| `border-slate-300` | `border-control-border` |
| `bg-sky-600`, `hover:bg-sky-700`, `text-white` | `bg-primary`, `hover:bg-primary-hover`, `text-on-primary` |
| `text-sky-600`, `hover:text-sky-700` | `text-primary`, `hover:text-primary-hover` |
| `hover:bg-slate-100` | `hover:bg-surface-muted` |

Los `input` y `textarea` suman `bg-surface`, porque el fondo de la página deja de ser blanco.

## Risks / Trade-offs

- [Una clase retirada no da error, solo no hace nada] → búsqueda en `src/` e `index.html` de colores
  con nombre, `white`, `black` y tamaños por defecto.
- [jsdom no aplica CSS: posición, corte y alto contraste no se prueban con Vitest] → comprobación en
  el Chromium instalado, a 320, 767, 768 y 1280 px.
- [En desarrollo, el botón de React Query Devtools (abajo a la derecha) puede tapar el último enlace
  de la barra] → se acepta: no existe en producción.

## Open Questions

- Para el explore de Inicio: en celular el selector S/ · US$ comparte fila con el `Logo` del layout.
  Aquí no se agrega un espacio para él.
- Con la primera pantalla sin marco habrá que decidir cómo se omiten header y barra.
- Para el Design System: `home` y `chart` salen del lienzo y no están en su set de íconos.
