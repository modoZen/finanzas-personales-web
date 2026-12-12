# Tasks

## 1. Campos

- [ ] 1.1 Añadir `placeholder:font-medium` al input de `AmountField` y un caso en `AmountField.test.tsx` que compruebe la clase; verificar con `npm test -- AmountField` y leyendo el peso calculado del placeholder en `/gallery` con el Chromium de `~/.cache/ms-playwright/`.
- [ ] 1.2 En `SegmentedControl`, cambiar `min-h-9` por `min-h-11` en la opción y `p-1` por `p-0.5` en el contenedor, y actualizar la aserción de `SegmentedControl.test.tsx`; verificar con `npm test -- SegmentedControl` y midiendo en `/gallery` que el selector mide 48 px, igual que un `TextField`.
- [ ] 1.3 Comprobar en el navegador a 320 y 375 px que una opción de varias líneas no toca los bordes del contenedor (forzar una opción larga en la galería sin dejarla en el código) y que el selector de tres opciones sigue en una línea a 320 px (spec `ui-fields`); informar de lo que no se pudo verificar.
- [ ] 1.4 Cambiar el ejemplo «Cuatro opciones» de `GalleryPage` para que quepa a 320 px (texto exacto acordado con Max, ver Open Questions en design.md); verificar comparando `scrollWidth` y `clientWidth` del grupo a 320 px y con `npm test -- GalleryPage`.
- [ ] 1.5 Verificar en el navegador el estado deshabilitado (opacidad 50 % y `not-allowed` en la caja visible; prefijo en `AmountField`; chevron en `SelectField`; etiqueta sin atenuar) y el chevron de `SelectField` (20 px, `ink-muted`, a 16 px del borde derecho); editar solo lo que no esté así e informar del resultado.
- [ ] 1.6 Ejecutar `npm run lint`, `npx tsc -b` y `npm test`; verificar que pasan.

## 2. Documentación

- [ ] 2.1 En `docs/product/visual.md`, sumar `SelectField` y `SegmentedControl` a la lista de componentes del DS (el recuento pasa de 16 a 18) y quitar que «falta el selector segmentado» (las tarjetas de «¿Cómo lo pagaste?» siguen pendientes); verificar releyendo la sección y con `npx prettier --check docs/product/visual.md`.

## Workflow follow-up

- Entregar los comandos de commit al terminar cada grupo (`docs/workflow.md`).
- Revisar con `/review-changes` y archivar el change.
