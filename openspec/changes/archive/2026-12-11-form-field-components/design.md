# Design

## Context

Motivación y alcance en `proposal.md`; comportamiento exigido en `specs/ui-fields/spec.md`.

- `shared/components/` ya tiene `Button`, `Icon` (solo `plus close left right alert list`), `ErrorNotice` y demás, migrados a los tokens de `@theme`. Los componentes no usan `cn`/`clsx`; componen clases con plantillas de texto y exponen `className` como los demás.
- El único formulario es `PostForm` (`app/example/`), con la paleta por defecto de Tailwind. No se toca: se borra con el primer módulo real.
- La convención 8 de `conventions.md` fija que el formulario (`useForm` + esquema) vive en el módulo y emite datos válidos. Estos campos son solo la capa visual y de accesibilidad.
- React 19: `ref` es una prop normal en componentes de función, así que no hace falta `forwardRef` para que `register` llegue al control.
- Referencia visual: README y `bundle.css` de `TextField` y `AmountField` del DS «Yupana», y `tokens.json`. Donde el bundle contradice a `tokens.json`, mandan los tokens (convención del proyecto).

## Goals / Non-Goals

**Goals:**
- Que el primer formulario real solo componga estos campos, sin repetir etiqueta, ids ni `aria-describedby`.
- Que los cuatro funcionen con `register` sin `Controller`.

**Non-Goals:**
- `Controller` o campos controlados por `value`/`onChange` propios.
- Formato de miles o parseo del monto: el campo guarda lo escrito, el mapper convierte (regla 22 de `architecture.md`).
- Ayuda y error en `SegmentedControl`: hoy no hay ningún caso que lo pida. Si aparece, se añade con su propio change.
- Un desplegable propio (combobox) en lugar del `<select>` nativo.

## Decisions

### `Field` interno con función como hijo

`Field` (en `shared/components/Field/`) recibe `label`, `hint`, `error`, `id` y `className` opcionales y `children`: una función que recibe `{ id, describedBy, invalid }` y devuelve el control. Genera los ids con `useId`, pinta la etiqueta (`<label htmlFor>`), y bajo el control pinta el error o, si no hay error, la ayuda. `describedBy` es el id del error si hay error, el de la ayuda si hay ayuda y `undefined` en otro caso; `invalid` es `true` solo con error.

El `className` de `TextField`, `AmountField` y `SelectField` va a la raíz del campo (el `div` de `Field`), no al control: el módulo lo usa para acomodar el campo entero, con su etiqueta y su mensaje (`mt-4`, `col-span-2`, ancho), igual que en `Button` va a la raíz del componente.

`TextField`, `AmountField` y `SelectField` lo usan; nadie más lo importa y la galería no le dedica sección.

- **Alternativa: `cloneElement` sobre el hijo.** Rechazada: oculta qué props se inyectan y rompe si el hijo es un envoltorio (`AmountField` envuelve su `input`).
- **Alternativa: un hook `useField` y cada componente pinta su etiqueta y mensajes.** Rechazada: repite el marcado de etiqueta, ayuda y error tres veces, que es lo que se quiere evitar.
- **Alternativa: contexto.** Rechazada: es más maquinaria para tres usos con el mismo patrón.

### El error no lleva `role="alert"` (desviación del DS)

El README de `TextField` del DS pide `role="alert"` en el error. Este change **no lo sigue**: el error se asocia al control con `aria-describedby` y el control lleva `aria-invalid="true"`; el error reemplaza a la ayuda y el `aria-describedby` apunta solo al error. `role="alert"` queda para `ErrorNotice`, que aparece fuera del foco.

Motivos:
- Varias alertas a la vez se interrumpen entre sí cuando el envío deja varios campos inválidos.
- Con la revalidación en cada cambio, un `alert` interrumpiría al usuario mientras escribe.
- Con el foco en el primer campo inválido (react-hook-form), `aria-describedby` ya lee el error una vez.

El ícono del error (`alert`) es decorativo (`aria-hidden`, ya lo es en `Icon`).

### `SegmentedControl` con radios nativos

`<fieldset>` con `<legend>` visible (misma tipografía que la etiqueta de los campos) y, por opción, un `<label>` que contiene un `<input type="radio">` oculto con `sr-only` y el texto. Las flechas del teclado, la selección única y el `name` compartido vienen del navegador; `register('campo')` se reparte a cada radio, sin `Controller`. El estilo de la opción elegida y del foco sale de los estados del radio con las variantes `has-[:checked]` y `has-[:focus-visible]` de Tailwind, sin estado de React.

Recibe `legend`, `options: { value, label }[]` y los atributos del `input` (`name`, `onChange`, `onBlur`, `ref`, `disabled`), que reparte a cada radio. Visual del DS (`CurrencyToggle`/`.yp-seg`): píldora en `surface` con `shadow-raised` y opción activa en `primary` con `on-primary`.

Detalles de la implementación:
- **Selección sin formulario:** acepta `defaultValue` (la opción elegida al montar). Si no recibe `name`, genera uno con `useId`, porque los radios solo se excluyen entre sí cuando lo comparten.
- **Raíz:** `className` va al `fieldset`, como en los demás campos. No admite `aria-label`, `aria-labelledby`, `aria-describedby` ni `aria-invalid`, que se repartirían a todos los radios: el nombre del grupo es la `legend` y no hay ayuda ni error. Se declaran como `?: never`, porque quitarlos con `Omit` no basta: JSX acepta cualquier atributo con guion no declarado.
- **Pantallas angostas:** el selector es para hasta tres o cuatro opciones de texto corto; para más opciones se usa otro componente, y por eso no hay `overflow-x-auto` ni `flex-wrap`. Las tres opciones del formulario de movimiento («Ingreso», «Gasto», «Cambio de moneda») caben en una línea a 320 px. El `fieldset` lleva `min-w-0`, así puede encogerse, y el texto de una opción pasa a otra línea en sus espacios; con palabras largas o más opciones todavía se desborda, y no se garantiza su aspecto. El ancho mínimo de cada opción es de 52 px: 36 px en el texto (`min-w-9`) más el relleno de la etiqueta (`px-2`). Va en el texto y no en la etiqueta, para que ninguna se encoja por debajo de su palabra más larga.
- **Forma de las opciones:** `rounded-lg` (16 px, token) y no `rounded-pill`, porque con el texto en varias líneas el radio de una píldora (la mitad de la altura) las vuelve casi un círculo y las letras se salen del fondo. En una línea se ve igual de redondeada. Llevan `min-h-9` (36 px) más `py-1`, para que con varias líneas el texto no toque el borde de arriba ni el de abajo, y el contenedor lleva `items-center`, para que una opción no se estire al alto de la más alta. Con «Pago de deuda» en tres líneas la opción mide 62 px y el texto queda a 4 px de cada borde.
- **Alto contraste (`forced-colors`):** el navegador reemplaza los colores y la opción elegida dejaría de distinguirse. Esa opción usa `Highlight` y `HighlightText` con `forced-color-adjust: none`, y el anillo de foco pasa a `CanvasText`, porque con ese ajuste conservaría `primary`, poco visible sobre un fondo oscuro. Es una **excepción a la regla 23** de `architecture.md`: son colores del sistema operativo, no de la paleta, y no tienen token.

- **Alternativa: botones con `aria-pressed`** (como el `CurrencyToggle` del DS). Rechazada: `aria-pressed` es para botones sueltos que se activan y desactivan, no para elegir una opción de un grupo.
- **Alternativa: botones con `role="radio"`.** Rechazada: hay que programar las flechas y el `tabindex` móvil, y registrar con `Controller`.

### `TextField` hace también de campo de fecha

No hay `DateField`: `TextField type="date"` ofrece el selector nativo, mejor en el celular, y el diseño no le pide nada propio. Si en la galería el ícono nativo del calendario desentona, se reabre esa decisión.

### `SelectField` nativo

`<select>` con `appearance-none` y, encima, el ícono `chevron-down` (nuevo en `Icon`) posicionado a la derecha con `pointer-events-none` para que el clic llegue al `select`. Recibe `options: { value, label }[]` y un `placeholder` opcional que se pinta como primera `<option value="">`. Razones: accesibilidad, el selector nativo del celular y `register` directo.

El ícono se llama `chevron-down` y no `down` porque en el DS `down` es la flecha ↓ que usa `TypeIcon` (gasto y pago de deuda). `down` queda reservado para esa flecha, que llega con `TypeIcon` junto con `up`, `card` y `swap`. `left` y `right`, que también son chevrones, no cambian.

- **Alternativa: llamar `down` al chevron y `arrow-down` a la flecha futura.** Rechazada: separa los nombres de `Icon` de los del DS.

### `AmountField` con prefijo de texto

Recibe `prefixText` (no `prefix`, que choca con el atributo HTML del mismo nombre en `InputHTMLAttributes`). Como `shared/` no conoce monedas, el módulo decide el texto («S/», «US$»).

El borde, el halo de foco y el estado de error van en un contenedor, y el `input` va sin borde dentro, tras el `<span>` del prefijo. Así el prefijo mide lo que mida su texto: el bundle del DS usa un `padding-left` fijo de 52 px y un prefijo posicionado en absoluto, que se rompe con un prefijo más ancho. El contenedor aplica `focus-within` y `has-[[aria-invalid=true]]`.

El `input` es `type="text"` con `inputMode="decimal"` y `autoComplete="off"`; el valor es el string escrito. El `span` del prefijo tiene su propio id, que se antepone al `describedBy` de `Field` para que se anuncie como parte de la descripción.

El tamaño del texto del monto: el bundle usa 20 px/800, que no es ningún token (`tokens.json` no lo tiene). Se usa `text-heading` (17 px/800) con `tabular-nums`. Si al verlo en la galería queda corto, se propone al DS un token en lugar de un valor suelto.

### Estilos de los campos

Siguen `tokens.json`, no el bundle, donde difieren:
- Control: `min-h-12`, `rounded-lg`, `border-[1.5px] border-control-border`, fondo `surface`, texto `text-body text-ink`; el placeholder en `ink-muted`. Foco: `border-primary` más un anillo sólido de 1 px (`ring-1 ring-primary`), sin `outline` visible (`focus:outline-hidden`, que en alto contraste sí se pinta). Se aparta del DS «Yupana», que usa un halo `primary-soft` de 3 px casi invisible sobre blanco. Error: `border-error`. Deshabilitado: atenuado (`opacity-50`) y `cursor-not-allowed`, como `Button`.
- Error y foco a la vez: la misma receta que el foco normal, en `error`: borde más anillo de 1 px (`ring-error`), unos 2,5 px en total (en `AmountField`, sobre el contenedor con `focus-within`, que es también quien lleva `outline-hidden`: en alto contraste el contorno rodea la caja entera, y el `input` interior no pinta el suyo). Así los dos estados pesan igual y solo cambia el color. Se descartaron un `outline` en `primary` por fuera del borde rojo (dos anillos de colores distintos) y un anillo rojo de 2 px (más pesado que el foco normal). Que el DS tiene el foco casi invisible, sobre todo con error, se propone corregirlo allá.
- Etiqueta: `text-caption text-ink-muted` (los tokens la ponen como «etiquetas de campo» en `ink-muted`; el bundle la pinta en `ink`).
- Ayuda: `text-small text-ink-muted`. Error: `text-small text-error` con `Icon alert`.
- Separación entre etiqueta, control y mensaje: `gap-1`.

### Cada componente en su carpeta

Reglas 17 y 18 de `architecture.md`: `Field/Field.tsx`, `TextField/TextField.tsx`, etc., con su `__tests__/`. Los tests de `TextField`, `AmountField` y `SelectField` cubren el contrato de la spec; `Field` se prueba a través de ellos y por sí solo para el reemplazo de la ayuda por el error y el contenido de `describedBy`. Un test por componente que registra el campo con `useForm` real para comprobar que `register` funciona sin `Controller`.

## Risks / Trade-offs

- [Cada opción del selector segmentado mide 36 px de alto, no 44 px, igual que en el DS (36 px dentro de un contenedor con 4 px de relleno)] → Se acepta como en el DS; si en el celular se queda corto, las etiquetas pueden crecer a `min-h-11` sin cambiar la spec.
- [El ícono nativo del calendario de `type="date"` puede desentonar y su aspecto varía entre navegadores] → Se revisa en la galería; si no se arregla con CSS, se reabre `DateField`.
- [Sin `role="alert"`, quien no tiene el foco en el campo con error no oye el cambio] → Aceptado: el foco va al primer campo inválido y los avisos de error de la pantalla (servidor) usan `ErrorNotice`, que sí es alerta.
- [El `has-[[aria-invalid=true]]` de `AmountField` depende de que el `input` lleve `aria-invalid`] → El `input` lo recibe de `Field`; un test lo cubre.
- [`prefixText` en el `describedBy` hace que el lector lea «S/» después de la etiqueta] → Es lo deseado, la moneda es parte del dato; si molesta en uso real, se quita.
