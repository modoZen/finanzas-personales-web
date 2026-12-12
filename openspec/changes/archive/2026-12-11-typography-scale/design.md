# Design

## Context

Los tokens de texto viven en el bloque `@theme` de `src/index.css` (regla 23 de `docs/architecture.md`) y los componentes usan sus utilidades (`text-body`, `text-heading`…). Ver proposal.md - Why para la motivación. `GalleryPage` enseña cada estilo con su nombre y clase, sin px, y se actualiza sola.

## Goals / Non-Goals

**Goals:**
- Aplicar la escala nueva en un solo punto (`@theme`) y que los componentes la hereden.
- Dejar escrita en las convenciones la regla de uso de la escala.

**Non-Goals:**
- Migrar `RootLayout` ni `app/example/` fuera de la paleta por defecto de Tailwind.
- Tocar componentes: los ajustes de `AmountField` y `SegmentedControl` van en otro change.

## Decisions

- **Solo cambia `index.css`.** Los tokens ya existen y los componentes los consumen; editar clases sería duplicar la decisión. Alternativa descartada: fijar tamaños en cada componente.
- **La regla va en `docs/conventions.md`, no en `architecture.md` ni en `visual.md`.** Es una regla de cómo escribir componentes, no de estructura. `architecture.md` solo exige que los tokens vivan en `@theme` (regla 23), y eso no cambia. Los valores y las reglas para armar la escala quedan en el DS; copiarlos al repo los dejaría desincronizados.
- **Sin delta de spec.** Ningún requisito observable menciona tamaños; la escala es un valor de diseño, no un contrato de comportamiento.

## Risks / Trade-offs

- Textos más grandes pueden desbordar o partir líneas en pantallas angostas (320 y 375 px) → comprobarlo en el navegador con Chromium en la galería, sobre todo `SegmentedControl` (opciones en `text-caption`), `Button` y `EmptyState`.
- `text-small` (12 px) queda por debajo de 16, pero solo se usa en ayudas y errores, que no son controles → la regla de los 16 px habla de lo que se escribe en un control.
- `RootLayout` y `app/example/` usan `text-lg`, `text-2xl` y `text-sm` y chocan con la regla nueva → se documentan como excepciones conocidas en este change; se resuelven al migrarlos o al borrar `example/`.
