# Proposal

## Why

Los formularios de la aplicación necesitan campos con la apariencia del Design System «Yupana» y con la accesibilidad resuelta una sola vez. Hoy el único formulario (`PostForm`, de `app/example/`) repite a mano en cada campo la etiqueta, el `aria-invalid`, el `aria-describedby` y el párrafo de error, con la paleta por defecto de Tailwind. El primer formulario real (el de movimiento) llega después de superficies y del contrato de la API; los campos genéricos se construyen antes, como el resto de las familias de componentes, para que ese formulario solo los componga.

## What Changes

- Cuatro componentes públicos nuevos en `shared/components/`, sin conocimiento del negocio:
  - `TextField`: campo de texto con etiqueta, ayuda y error. Con `type="date"` sirve también de campo de fecha: no hay `DateField`.
  - `AmountField`: campo de monto, con un prefijo de texto (`prefixText`) que el módulo decide y teclado decimal en el celular. No conoce monedas.
  - `SelectField`: `<select>` nativo con la misma apariencia que el resto de los campos.
  - `SegmentedControl`: selector de una opción entre pocas, hecho con un `fieldset` y su `legend` y radios nativos ocultos bajo etiquetas con el estilo del DS.
- Un componente interno, `Field`, que da a `TextField`, `AmountField` y `SelectField` la etiqueta, la ayuda, el error y los ids con su `aria-describedby`. `SegmentedControl` no lo usa: su etiqueta es la `legend`.
- Los cuatro componentes funcionan con `register` de react-hook-form sin `Controller`.
- Desviación del DS: el mensaje de error del campo **no** lleva `role="alert"`, que el README de `TextField` sí pide. Se asocia al control con `aria-describedby` y el control lleva `aria-invalid="true"`. El error reemplaza a la ayuda. `role="alert"` queda para `ErrorNotice`.
- Un ícono nuevo en `Icon`: `chevron-down` (chevron hacia abajo), que necesita `SelectField`. El nombre `down` queda reservado para la flecha del DS, que llega con `TypeIcon`.
- La galería suma una sección por cada componente público nuevo, con sus estados.

Fuera de este change: `DescriptionField` (sin sugerencias es un `TextField` con el placeholder que pasa el módulo), `CurrencyToggle`, `CategoryGrid` y `PaymentMethodCards` (nacen en el módulo del formulario de movimiento), `textarea`, el formato de miles en el monto, y cualquier cambio en `app/example/`.

## Capabilities

### New Capabilities

- `ui-fields`: los campos de formulario del sistema de diseño (texto, fecha, monto, selección y selector segmentado): etiqueta, ayuda y error asociados al control, estados de error, foco y deshabilitado, y uso con react-hook-form.

### Modified Capabilities

- `dev-gallery`: la galería suma una sección por cada campo de formulario y el ícono `chevron-down` en la lista de íconos disponibles.

## Impact

- Código nuevo en `src/shared/components/`: `Field/` (interno), `TextField/`, `AmountField/`, `SelectField/`, `SegmentedControl/`, cada uno con su `__tests__/`.
- `src/shared/components/Icon/Icon.tsx` (y su test): se añade `chevron-down`.
- `src/app/gallery/pages/GalleryPage/GalleryPage.tsx` (y su test): secciones nuevas.
- Sin dependencias nuevas. Sin cambios en `app/example/` ni en `form-validation`: sus requisitos siguen igual, los campos nuevos los hacen posibles.
- `docs/architecture.md`: la regla 23 gana una excepción para los colores del sistema dentro de `forced-colors`. Este change no decide estructura de carpetas ni dependencias entre ellas.
- `docs/conventions.md`: se revisa al final; no cambia.
