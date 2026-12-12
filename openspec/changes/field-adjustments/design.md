# Design

## Context

Ver proposal.md - Why. Los campos de texto, de selección y de monto miden `min-h-12` (48 px). El selector segmentado mide hoy 36 + 2·4 = 44 px; con opción de 44 y relleno de 2 mide 48. La opción conserva `py-1`, así que una opción en varias líneas tiene 4 px de aire propio más los 2 del contenedor. El peso del texto del input de `AmountField` es 800 (`text-heading`) y su placeholder lo hereda.

## Goals / Non-Goals

**Goals:**
- Igualar la altura del selector segmentado a la de los campos y el peso del placeholder del monto al de los demás.
- Dejar la galería sin desbordes a 320 px.

**Non-Goals:**
- Cambiar el comportamiento de los campos o la anchura mínima de las opciones del selector.
- Resolver el caso de muchas opciones largas en una sola fila: la spec limita el selector a tres o cuatro opciones de texto corto.

## Decisions

- **Placeholder con `placeholder:font-medium`.** Es la forma de cambiar el peso del placeholder sin tocar el del valor escrito, que sigue a 800. `TextField` no lo necesita porque su `text-body` ya es 500.
- **Cambiar el ejemplo de la galería, no el componente, para el desborde a 320 px.** Cuatro opciones con «Pago de deuda» no es un uso previsto; adaptar el componente (por ejemplo, permitir que las opciones partan línea) añadiría comportamiento sin necesidad.
- **Sin delta de spec.** Ver proposal.md - Capabilities.
- **Las verificaciones del estado deshabilitado y del chevron no llevan tarea de código.** Al leer el código ya se cumplen (`has-[:disabled]` en el wrapper del monto, que incluye el prefijo; `peer-disabled:opacity-50` en el chevron; `size-5`, `text-ink-muted`, `right-4`). Se comprueban en el navegador y se edita solo si algo falla.

## Risks / Trade-offs

- Con 2 px de relleno, una opción de varias líneas puede quedar pegada a los bordes → comprobarlo en el navegador a 320 px, con una opción larga forzada.
- Los tests que fijan clases (`min-h-9`) se rompen a propósito → actualizarlos en la misma tarea.

## Open Questions

- Texto exacto del nuevo ejemplo de cuatro opciones de la galería: se decide con Max al llegar a esa tarea; no cambia las specs ni el resto del plan.
