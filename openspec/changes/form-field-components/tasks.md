# Tasks

## 1. Ícono `chevron-down` y `Field` interno

- [x] 1.1 Añadir el ícono `chevron-down` (chevron hacia abajo) a `Icon` y su caso al test de `Icon`; verificar que `npx vitest run src/shared/components/Icon` pasa.
- [x] 1.2 Crear `shared/components/Field/Field.tsx` (etiqueta con `htmlFor`, error con ícono `alert` o ayuda, ids con `useId`, hijo como función que recibe `{ id, describedBy, invalid }`) y su test en `Field/__tests__/Field.test.tsx`; verificar que el test cubre: etiqueta asociada, ayuda en `describedBy`, error que reemplaza a la ayuda, error sin `role="alert"`, y que ayuda y error desaparecen al quitarlos.

## 2. Campos de texto, monto y selección

- [x] 2.1 Crear `TextField` sobre `Field` con los estilos de `design.md` (foco, error, deshabilitado, `type` libre, `ref` y atributos del `input`) y su test; verificar que cubre: nombre accesible, placeholder sin sustituir la etiqueta, `aria-invalid`, descripción, deshabilitado sin edición y `type="date"`.
- [x] 2.2 Crear `AmountField` con `prefixText`, contenedor con borde y foco, `inputMode="decimal"`, prefijo en la descripción, y su test; verificar que cubre: prefijo visible y en `aria-describedby` antes de la ayuda o el error, `inputMode`, valor conservado tal cual, estado de error en el contenedor.
- [x] 2.3 Crear `SelectField` con `options`, `placeholder` opcional, `appearance-none` y el ícono `chevron-down` con `pointer-events-none`, y su test; verificar que cubre: elegir una opción, opción inicial vacía con su texto, ayuda y error, deshabilitado.
- [x] 2.4 Añadir a cada test de `TextField`, `AmountField` y `SelectField` un caso que los registra con un `useForm` real (sin `Controller`), envía y comprueba el valor recibido y que un campo inválido recibe el foco; verificar con `npx vitest run src/shared/components`.

## 3. Selector segmentado

- [x] 3.1 Crear `SegmentedControl` (`fieldset` + `legend` visible, radios nativos `sr-only` bajo etiquetas con `has-[:checked]` y `has-[:focus-visible]`, `options`, atributos del `input` repartidos a cada radio) y su test; verificar que cubre: grupo anunciado con su nombre, elegir con clic, flecha derecha elige la siguiente opción, deshabilitado, y valor recibido al registrarlo con `useForm`.

## 4. Galería

- [x] 4.1 Añadir `chevron-down` a la lista de íconos de `GalleryPage` y las secciones de `TextField` (normal, con ayuda, con error, deshabilitado y de fecha), `AmountField`, `SelectField` y `SegmentedControl` (con una opción elegida y deshabilitado), cada una con encabezado y región con nombre; actualizar el test de `GalleryPage` y verificar que pasa.
- [x] 4.2 Revisar en el navegador (`npm run dev`, `/gallery`) la apariencia frente al DS: foco, error, el ícono nativo del calendario, el tamaño del texto del monto y el selector segmentado en el celular; informar lo que se comprobó y lo que no. Si el calendario o el monto desentonan, detenerse y proponer `/opsx:update` en lugar de improvisar.

## 5. Verificación del change

- [x] 5.1 Ejecutar `npm run lint`, `npx tsc -b` (o el script de typecheck del proyecto) y `npm test`; verificar que pasan sin errores.
- [x] 5.2 Ejecutar el build de producción y comprobar que ningún archivo generado contiene los textos de la galería de los campos nuevos (como exige `dev-gallery`); verificar con `grep` sobre `dist/`.
- [x] 5.3 Revisar que el change respeta `docs/architecture.md` y `docs/conventions.md` (una carpeta por componente con su `__tests__/`, `FC` con flecha, imports con `@/` entre carpetas de primer nivel y relativos dentro de `shared/`) y confirmar que el único cambio en `docs/architecture.md` es la excepción de los colores del sistema en la regla 23, porque el change no decide estructura; dejar constancia del resultado.
