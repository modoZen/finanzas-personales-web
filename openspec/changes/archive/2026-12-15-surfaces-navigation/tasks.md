# Tasks

## 1. Íconos y marca

- [x] 1.1 Agregar `home` y `chart` a `Icon` con los trazos del tablero `InicioCelular` y el grosor del set, y sumarlos a la sección `Icon` de la galería. Verificación: pasan `Icon.test.tsx` y `GalleryPage.test.tsx` con 9 íconos.
- [x] 1.2 Ampliar `Logo` a `tagline?: boolean | 'desktop'` (la leyenda de `'desktop'` con `hidden md:inline`) y mostrar esa variante en la galería. Verificación: `Logo.test.tsx` cubre los tres valores y `GalleryPage.test.tsx` pasa con la cuarta marca.

## 2. Layout

- [x] 2.1 En `RootLayout`, reemplazar `appName` por `<Logo tagline='desktop' />`, agregar `icon` a `NavItem` y dar al `<nav>` las dos disposiciones de design.md, con foco visible y subrayado del actual en `forced-colors`; pasar en `App` `home` a «Ejemplo» y `chart` a «Galería»; agregar `max-md:scroll-pb-23` a `<html>` desde un efecto de `RootLayout` mientras esté montado. Verificación: `RootLayout.test.tsx` (marca, un solo enlace por elemento, ícono, `aria-current`, clase en `<html>` al montar y sin ella al desmontar) y `App.test.tsx` con «Yupana» pasan, y `npm run build` compila.
- [x] 2.2 Mostrar `LoadingBar` fija arriba en `RootLayout` según `useIsFetching` y `useIsMutating`. Verificación: tests de `RootLayout` con una consulta pendiente, un envío pendiente y sin actividad, usando `renderWithRouterAndQuery`; `App.test.tsx` usa el mismo helper y pasa.
- [x] 2.3 Actualizar la regla 15 de `docs/architecture.md` (qué contiene `RootLayout`, el corte `md` y la barra de carga) y la sección de navegación de `docs/product/pantallas.md` («Registrar movimiento» va en el contenido de Inicio, no en el menú). Verificación: leer ambos textos contra `RootLayout.tsx` y el tablero `InicioEscritorio`.

## 3. Solo tokens

- [x] 3.1 Cambiar las clases de `app/example/` según la tabla de design.md y agregar `--color-*: initial` y `--text-*: initial` a `@theme`. Verificación: este comando no devuelve nada, pasan los tests, `npm run build` compila y cada clase de la columna «Después» de esa tabla, más `bg-surface`, aparece en el CSS de `dist/` (las variantes van escapadas, como `hover\:bg-primary-hover`):

      grep -rnE '(bg|text|border(-[trblxyse])?|outline|ring(-offset)?|fill|stroke|from|via|to|shadow|decoration|accent|caret|divide|placeholder)-((slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]+|white|black)\b|\btext-(xs|sm|base|lg|xl|[2-9]xl)\b' src index.html

- [x] 3.2 Actualizar la regla 23 de `docs/architecture.md`: ya no se conservan los colores ni los tamaños de texto por defecto. Verificación: el texto coincide con `src/index.css`.

## 4. Verificación integrada

- [x] 4.1 Ejecutar `npm run lint`, `npm run format:check`, `npm run test:coverage` y `npm run build`, y comprobar que el build de producción no contiene la galería. Verificación: los cuatro terminan sin errores y buscar «Galería de componentes» en `dist/` no da resultados.
- [x] 4.2 Comprobar en el Chromium instalado, a 320, 767, 768 y 1280 px: posición de la navegación y de la leyenda, sin desplazamiento horizontal nuevo por el marco, final del contenido y foco con teclado por encima de la barra, barra de carga con la red lenta, enlace actual en alto contraste y aspecto de `/example` y `/gallery`. Verificación: capturas en el scratchpad y resultado informado punto por punto, incluido lo que no se pudo comprobar.
