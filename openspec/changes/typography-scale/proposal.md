# Proposal

## Why

La escala tipográfica actual (15 px en el cuerpo, 13 px en la etiqueta) deja campos de texto por debajo de 16 px, y Safari en iOS hace zoom al enfocarlos. El Design System «Yupana» decidió el 11-12 una escala nueva con reglas claras; hay que traerla al código. Además, `index.css` solo guarda valores: falta una convención que diga cómo escribir texto en los componentes (qué estilos usar y qué mínimo tiene un control).

## What Changes

- Cambiar en `@theme` de `src/index.css` los tokens de texto (letra/interlineado, pesos sin cambio):
  - `title` 26/32 → 24/32
  - `heading` 17/24 → 20/28
  - `body-strong` 15/22 → 16/24
  - `body` 15/22 → 16/24
  - `caption` 13/18 → 14/20
  - `display` (32/36) y `small` (12/16) no cambian.
- Los componentes ya usan los tokens, así que heredan el cambio sin tocar su código: los campos pasan a 16, el monto y el nombre del `Logo` a 20 (se cierra el desvío del `Logo`) y el h1 de `NotFoundPage` a 24. Se verifica, no se edita.
- Añadir el punto 9 «Tipografía» a `docs/conventions.md` (es una regla de cómo escribir componentes, no de estructura; la regla 23 de `docs/architecture.md` no cambia):
  - el texto usa solo los estilos de la escala (`text-display`, `text-title`, `text-heading`, `text-body-strong`, `text-body`, `text-caption`, `text-small`); se puede subir el peso, no inventar un tamaño ni usar `text-sm`/`text-lg` de Tailwind;
  - el texto que se escribe en un control (`input`, `select`) usa un estilo de 16 px o más, porque Safari en iOS hace zoom al enfocar campos más chicos; no se resuelve bloqueando el zoom.
  - Los valores y las reglas para armar la escala viven en el DS; no se copian al repo.
- Fuera de alcance: `RootLayout` y `app/example/` (usan `text-lg`, `text-2xl` y `text-sm` de Tailwind: son excepciones conocidas a la regla nueva hasta que se migren o se borren), y los ajustes de componentes del change `field-adjustments`.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

Ninguna. Los specs no fijan tamaños tipográficos; la fuente de verdad de los valores es `src/index.css` (regla 23 de `docs/architecture.md`). El change declara `skip_specs: true`.

## Impact

- `src/index.css` (tokens `--text-*`).
- `docs/conventions.md` (punto 9 nuevo).
- Aspecto de todo texto que use `text-title`, `text-heading`, `text-body-strong`, `text-body` y `text-caption`: más grande en cuerpo, campos y etiquetas; más pequeño en `title`.
- `GalleryPage` muestra los tokens por nombre y clase, sin cifras en px: no hay valores viejos que corregir.
- Sin dependencias ni API nuevas.
