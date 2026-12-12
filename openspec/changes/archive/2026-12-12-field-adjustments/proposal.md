# Proposal

## Why

El Design System «Yupana» fijó el 11-12 tres ajustes de campos y dos verificaciones que el código todavía no refleja. Con la escala tipográfica ya aplicada (change `typography-scale`), el selector segmentado debe medir 48 px como los campos, y el placeholder del monto debe tener el mismo peso que el de los demás campos.

## What Changes

- `AmountField`: el placeholder pasa a peso 500 (`placeholder:font-medium`). Hoy hereda el 800 del `text-heading` del input. El formulario sigue pasando «0.00».
- `SegmentedControl`: la opción mide 44 px (`min-h-11` en vez de `min-h-9`) y el contenedor lleva 2 px de relleno en vez de 4 (`p-0.5` en vez de `p-1`), de modo que el selector mide 48 px, como los campos. Hay que comprobar que una opción en varias líneas no toque los bordes.
- Galería: el ejemplo «Cuatro opciones» de `SegmentedControl` se desborda 8 px a 320 px desde que `caption` pasó a 14 px. Es un caso extremo que no responde a un uso real; se cambia el ejemplo para que quepa, no el componente.
- Verificación sin cambio previsto (se edita solo si no está así): estado deshabilitado con opacidad 50 % y `cursor-not-allowed` en la caja visible (en `AmountField` también el prefijo; en `SelectField` también el chevron; la etiqueta no se atenúa), y chevron de `SelectField` de 20 px, `ink-muted`, a 16 px del borde derecho. Al leer el código parecen cumplirse.
- `docs/product/visual.md`: la lista de componentes del DS suma `SelectField` y `SegmentedControl`, y se quita que «falta el selector segmentado».
- Fuera de alcance: lo de la etapa 6 (nota «A crédito», `CurrencyToggle`, montos y notas largas de `MovementRow` y `SummaryCard`).

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

Ninguna. `ui-fields` sigue describiendo el mismo comportamiento: «atenuado» al deshabilitar, las tres opciones en una línea a 320 px, foco visible. Los 44 px, los 2 px de relleno y el peso del placeholder son valores de diseño, no contrato. El change declara `skip_specs: true`.

## Impact

- `src/shared/components/AmountField/AmountField.tsx` y `SegmentedControl/SegmentedControl.tsx`.
- Tests de `SegmentedControl` (`min-h-9` pasa a `min-h-11`) y de `AmountField` (nuevo caso del peso del placeholder).
- `src/app/gallery/pages/GalleryPage/GalleryPage.tsx` (ejemplo de cuatro opciones).
- `docs/product/visual.md`.
- Sin dependencias ni API nuevas.
