# Design

## Context

Los componentes compartidos viven en `src/shared/components/<Nombre>/<Nombre>.tsx` con su `__tests__/` (reglas 17 y 18 de `architecture.md`) y se escriben como `const X: FC<Props>`. Los tokens ya están en `@theme` de `src/index.css`; el DS «Yupana» (README, `bundle.css`, `bundle.js`, `tokens.json`) es la referencia visual y se reimplementa con utilidades de Tailwind, no se copia. `shared/` no importa de `core/`, `proxy/`, `domain/` ni `store/` (regla 9), así que nada de lo nuevo conoce el negocio. Motivación y alcance: ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Que cada componente tenga la API del DS y un test propio.
- Que el código nuevo y el migrado no use la paleta por defecto de Tailwind.

**Non-Goals:**
- Conectar `LoadingBar` a `useIsFetching`/`useIsMutating` o adoptar `Logo` en `RootLayout` (change de superficies).
- Decidir cómo navega el `Fab` ni crear un botón que navegue.
- Íconos de `TypeIcon` (`up`, `down`, `card`, `swap`).
- El reset de la paleta por defecto de Tailwind: entra en el change de superficies, al migrar `RootLayout`. Tras este change, un `grep` de las clases de esa paleta (`sky-`, `slate-`, `red-`, `text-white`) en `src/`, sin contar tests, solo encuentra `RootLayout` (header y navegación) y `app/example/` (`ExamplePage`, `ExampleDetailPage`, `PostForm`). `app/example/` se borra con el primer módulo real.

## Decisions

**Íconos en un componente `Icon`.** `shared/components/Icon/Icon.tsx` recibe `name` y dibuja el SVG inline (trazo 2.2, puntas redondeadas, caja de 24, `currentColor`, `aria-hidden`). El tamaño se pasa con `className`. Solo contiene `plus`, `close`, `left`, `right`, `alert`, `list`; el tipo del nombre es la unión de esos seis, y cada change que necesite otro lo añade. Alternativa descartada: una librería de íconos (dependencia nueva para seis trazos) o SVG repetido en cada componente (Button, IconButton, Fab, EmptyState y ErrorNotice comparten el trazo).

**`Button` solo es `<button>`.** Props: `variant` (`primary` por defecto, `secondary`, `ghost`, `danger`), `icon?` y los atributos de `<button>`. `type` es `button` por defecto. Las variantes salen de un objeto `as const` que asocia cada una con sus clases (convención 6). Texto con `text-body-strong`; `min-h-11`, `rounded-pill`; primary con `shadow-fab`; foco con `focus-visible:outline-2 outline-offset-2 outline-primary`; deshabilitado con `opacity-50`. Alternativas descartadas: `ButtonLink` y `as` polimórfico; navegar es un `Link` de texto (ver `NotFoundPage`), y el polimórfico obligaría a `function` por el genérico (convención 1).

**`IconButton` y `Fab` componen `Icon`.** `IconButton` exige `icon` y `label` (`aria-label`), 44 × 44, color `primary`. `Fab` es un `<button type="button">` de 56 px con `aria-label` por defecto «Registrar movimiento», `shadow-fab` y el ícono `plus`. Ambos aceptan los atributos de `<button>`. Los tres botones comparten el estilo de foco y de deshabilitado; si la duplicación pesa, se extrae una constante en el componente que la usa primero y no un archivo nuevo.

**`LoadingBar` presentacional.** Recibe `active` (`true` por defecto) y `label` («Cargando»); con `active={false}` devuelve `null`. Es un `div` `role="progressbar"` sin valor, de 3 px, riel `primary-soft` y segmento `primary` animado. La animación del segmento necesita un `@keyframes`, y la regla 23 dice que otro CSS global se separa en `styles/` con su propio change; por eso se usa la utilidad `animate-[...]` con el keyframe declarado dentro de `@theme` como `--animate-*`, o se anima con una utilidad nativa de Tailwind (`animate-pulse`) si la nativa basta. Se decide al implementar y se anota en la tarea; si hiciera falta CSS global, se detiene y se consulta. Con `motion-reduce` queda fija al 100 % y con `opacity-60`.

**`Spinner` solo migra a tokens.** Mismo markup, `role="status"`, texto `sr-only` y `motion-reduce:animate-none`; `border-primary-tint border-t-primary`. Convive con `LoadingBar`: `Spinner` es la espera de página (el `Suspense` de `App.tsx`), `LoadingBar` es el refresco con datos visibles.

**`ErrorMessage` se renombra a `ErrorNotice` con la API del DS.** `title` obligatorio, `message?`, `action?: ReactNode`; `role="alert"`, fondo `error-soft`, título en `text-body-strong text-error`, mensaje en `text-body text-ink` e ícono `alert`. La carpeta, el archivo y el test se renombran (sin dejar un alias). Los consumidores que no pasaban título pasan `title="Algo salió mal"` (el antiguo valor por defecto), y su `message` no cambia, de modo que el texto que ve el usuario es el mismo. Alternativa descartada: mantener `ErrorMessage` junto a `ErrorNotice`, que duplicaría el concepto.

**`EmptyState`.** Tarjeta `bg-surface rounded-xl` con círculo `primary-soft` e `Icon` (`list` por defecto), título en un `h3` fijo (`text-heading`), texto `text-body text-ink-muted` y `action` como `ReactNode`. Sin prop de nivel de título hasta que haya un consumidor real.

**`ErrorFallback` sobre `ErrorNotice`, en dos pasos.** El renombrado de `ErrorMessage` (grupo 4) adapta también a `ErrorFallback` (import y props, con `title` obligatorio) para que el grupo compile, y el grupo 5 sustituye su `<button>` por `Button`. Resultado final: título «Algo salió mal», el mensaje actual («Ocurrió un error al mostrar esta página. Recarga la página para volver a intentarlo.») y `action` con `Button` primary «Recargar página» que llama a `window.location.reload`. Es la única acción de la vista, y la regla del DS reserva primary para eso (su `preview.html` de `ErrorNotice` usa secondary; se sigue la decisión del explore). Mantiene la lógica y los textos; los tests existentes siguen valiendo.

**`NotFoundPage` solo migra a tokens.** Conserva `section`, `h1` (`text-title`), mensaje (`text-ink-muted`) y el `Link` de texto «Volver al inicio» (`text-primary underline hover:text-primary-hover`). No usa `EmptyState` (necesita su `h1` y no es una tarjeta) ni `Button` (navegar no es una acción).

**`Logo`.** SVG de 30 px con el cuadro `fill-primary` y cuatro círculos que alternan `fill-primary-tint` y `fill-on-primary` (clases de relleno de Tailwind sobre el SVG), seguido del nombre «Yupana» (`text-ink`, peso 800) y, con `tagline`, «finanzas personales» en `text-ink-muted`. El SVG es `aria-hidden`; el nombre es lo que se anuncia. El tamaño del nombre (20 px) no coincide con ningún token de texto: se usa `text-heading` (17 px, el más próximo del DS), y la diferencia se anota. `showName={false}` deja solo el símbolo; entonces la marca necesita un nombre accesible: se le da `role="img"` con `aria-label="Yupana"`. Sin archivo de logo oficial: este componente lo dibuja.

**Galería.** Una sección por componente nuevo (`aria-labelledby`, como las existentes) con todas sus variantes y estados; `Icon` tiene su propia sección, con una cuadrícula de los seis íconos y su nombre; las secciones de `Spinner`, `ErrorMessage` y `ErrorFallback` pasan a mostrar los migrados, y la de `ErrorMessage` se llama `ErrorNotice`. Sin datos de servidor.

## Risks / Trade-offs

- [El `@keyframes` de `LoadingBar` puede exigir CSS global, que la regla 23 reserva a `styles/`] → resolverlo dentro de `@theme` o con una utilidad nativa; si no es posible, parar y consultar antes de crear `styles/`.
- [`Logo` con `text-heading` en lugar de 20 px] → desvío menor y documentado; se revisa cuando exista el logo oficial.
- [Renombrar `ErrorMessage` rompe los tests que lo importan o buscan su texto] → los tests de `example/` y de `ErrorFallback` se actualizan en el mismo grupo que el renombrado, y `npm run test` y `npm run lint` pasan antes de cerrarlo.
- [`LoadingBar` y `Fab` quedan sin consumidor en la aplicación] → aceptado: solo se ven en la galería hasta los changes de superficies e Inicio.
- [Algunos aspectos solo se verifican en el navegador (foco, movimiento reducido, apariencia frente al DS)] → se revisan en `/gallery` y se informa de lo que no se pudo comprobar.
