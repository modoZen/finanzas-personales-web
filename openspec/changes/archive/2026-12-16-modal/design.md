# Design

## Context

Ver proposal.md. Además:

- El DS «Yupana» define `Modal` con `open`, `title`, `onClose`, `footer`, `children` e `id`. Su bundle
  es un `div` con `role="dialog"` y `aria-modal`, sin trampa de foco: el README dice que «quien lo
  usa maneja el foco inicial y su retorno». Forma: capa `overlay`, ventana con `radius-xl`,
  `shadow-modal` y ancho máximo 480 px; título en `heading`, cabecera, cuerpo con scroll y pie.
- Consumidores previstos: el formulario de movimiento en escritorio, la confirmación de eliminar (que
  en escritorio reemplaza al modal del formulario) y la confirmación del saldo inicial. El modal
  global de errores queda con `store/`.
- El preflight de Tailwind pone `margin: 0`, `padding: 0` y `border: 0 solid` a `*` y a `::backdrop`.
  Eso pisa el `margin: auto` con que el navegador centra un `<dialog>`.
- jsdom 30 trae `HTMLDialogElement` vacío: no tiene `showModal()` ni `close()`.
- `main.tsx` monta `StrictMode`, que en desarrollo monta, limpia y vuelve a montar cada efecto.
- `RootLayout` ya agrega un `scroll-padding` inferior a `<html>` con un efecto (change
  `surfaces-navigation`). No interfiere con el bloqueo del scroll.
- `GalleryPage` está escrita solo con JSX y cada sección muestra todas sus variantes a la vez.
- Se probó en el Chromium instalado, con un `<dialog>` suelto (sin React): ver «Retorno del foco».

## Goals / Non-Goals

**Goals:**

- Un `Modal` que delegue en el navegador la trampa de foco, el fondo inerte y el retorno del foco, y
  que no pida a quien lo usa nada de eso.
- Una API mínima, sin estado que sincronizar: se monta para abrir y se desmonta para cerrar.
- Que el comportamiento que jsdom no puede mostrar (foco, fondo inerte, scroll) se compruebe en
  Chromium y quede dicho qué se verificó y qué no.

**Non-Goals:**

- `ConfirmDialog`, que es una composición de `Modal` y llega con su primer consumidor.
- `data-autofocus`: el orden del DOM da el foco que piden las confirmaciones («Cancelar», «Volver») y
  el del formulario es su primer control. Entra cuando un formulario quiera empezar en otro (ver
  «Foco inicial por el orden del DOM»).
- Animación de apertura o cierre, apilamiento de modales con lógica propia y un portal: el `<dialog>`
  modal vive en la capa superior del navegador.
- Mover el foco cuando el disparador desaparece al desmontarse (la confirmación que reemplaza al
  formulario): se decide en el explore de Inicio.
- Un hook en `shared/hooks/` o en `core/`: ver «Lógica dentro y fuera».
- Deshabilitar u ocultar el botón de cerrar, e ignorar `Escape` ya consumido por un control hijo: ver
  «Open Questions».

## Decisions

### `<dialog>` nativo con `showModal()`

`Modal` renderiza un `<dialog>` y lo abre con `showModal()` en un `useLayoutEffect` al montarse.

- **Qué da el navegador:** trampa de foco, fondo inerte, capa superior (sin `z-index` ni portal),
  `Escape` y retorno del foco al cerrar.
- **Alternativa, `div` con `role="dialog"` como el bundle del DS:** obliga a escribir a mano la trampa
  de foco, el `inert` del fondo y el retorno del foco, o a sumar una librería.
- **Contra:** jsdom no lo implementa (ver «Stub de jsdom») y el comportamiento nativo no se prueba en
  Vitest, solo en Chromium.

### API: montar para abrir, desmontar para cerrar

Props: `title`, `onClose`, `children`, `footer?` y `closeOnBackdrop?` (por defecto `false`). Sin `open`
y sin `id`: el título se enlaza con `useId`.

- **Por qué sin `open`:** la convención 8 de `conventions.md` ya hace que la página desmonte el
  formulario en el `onSuccess`. Con `open` habría que sincronizar la prop con `showModal()` y
  `close()`, y reabrir un formulario reutilizado arrastraría su estado.
- **Contra:** no hay animación de cierre, porque el desmontaje es inmediato. El DS no define ninguna.
- **`Modal` no sabe de `isPending`:** la página ignora `onClose` mientras guarda. El modal pide el
  cierre y quien lo usa decide.

### Retorno del foco: `close()` en la limpieza de un `useLayoutEffect`

Quitar un `<dialog>` modal del DOM no devuelve el foco. Prueba en el Chromium instalado:

| Caso | Foco tras cerrar |
|---|---|
| Quitar el `<dialog>` sin `close()` | `body` |
| `close()` y después quitarlo | el botón que abrió el diálogo |

Por eso el efecto que llama a `showModal()` devuelve una limpieza que llama a `close()`. Es un
`useLayoutEffect` porque su limpieza corre antes de que React quite el nodo del DOM; con un
`useEffect` el nodo podría haberse ido ya.

- **Con `StrictMode`:** montar, limpiar y volver a montar deja el diálogo cerrado por la limpieza y
  abierto por el segundo `showModal()`; no hay error por abrir dos veces.
- **Por verificar en el apply, con React real:** que la limpieza corra antes de quitar el nodo y que
  el foco vuelva al disparador. La prueba de arriba no usó React.
- **Alternativa, devolver el foco a mano** (guardar `document.activeElement` y llamar a `.focus()`):
  repite lo que el navegador ya hace en `close()`.

### Foco inicial por el orden del DOM

El botón de cerrar va al final del DOM, después del cuerpo y del pie, y se coloca arriba a la derecha
con CSS. `showModal()` enfoca el primer elemento enfocable, que así es el primer control del cuerpo.

- **Formulario de movimiento** (solo en escritorio): cae en el primer control del cuerpo, que es el
  selector de tipo (el orden es tipo, cómo lo pagaste, monto…). Si el formulario quiere empezar en el
  monto, se decide en su explore y sería el primer uso real de `data-autofocus`. En el celular no hay
  modal y no se abre el teclado.
- **Confirmaciones:** el primer enfocable del pie es «Cancelar» o «Volver», nunca la acción
  destructiva. El pie va `[Cancelar] [Acción]` igual en el DOM y en la pantalla, y quien lo arma
  pone «Cancelar» primero.
- **Probado:** `showModal()` enfoca el primer control con la X al final. Un `.focus()` inmediatamente
  después de `showModal()` también funciona; queda como camino para `data-autofocus` si algún día hace
  falta.
- **Contra:** el orden de tabulación coloca la X después del pie. Es el patrón habitual (Radix) y es lo
  que pide el spec.

### Escape, botón de cerrar y capa

- **Escape:** se maneja en el `keydown` del `<dialog>` con `preventDefault()` y `onClose`. Así el
  navegador no llega a pedir el cierre (no hay evento `cancel`).
- **Cancelación del navegador:** en Chrome para Android, el botón o el gesto atrás pide cerrar el
  `<dialog>` con un evento `cancel` que no pasa por el `keydown`, y lo cerraría dejando `Modal`
  montado. Por eso el `<dialog>` también maneja `onCancel` con `preventDefault()` y `onClose`. El
  `keydown` sigue para `Escape`. Un mismo `Escape` llama a `onClose` una sola vez, porque con el
  `preventDefault()` del `keydown` el navegador no emite `cancel`.
- **Capa, opcional con `closeOnBackdrop`:** el `<dialog>` va sin padding y el contenido en un `div`
  interno que lo llena, de modo que un clic sobre la capa tiene como destino el propio `<dialog>`. El
  cierre solo cuenta si el `mousedown` y el `mouseup` caen ambos en el `<dialog>` (y el `click` también):
  dos refs guardan dónde empezó y dónde terminó la pulsación. Si no, el `click` de una pulsación que
  empieza y termina en elementos distintos tiene como destino su ancestro común, que puede ser el
  propio `<dialog>`. Seleccionar texto dentro y soltar fuera no cierra, porque el `mousedown` cae en el
  contenido, y pulsar en la capa y soltar dentro tampoco, porque el `mouseup` cae en el contenido.
- **Apagado por defecto:** el formulario no lo activa, para no perder lo escrito. Lo activan las
  confirmaciones.
- **Botón de cerrar:** un `IconButton` con el ícono `close` y la etiqueta «Cerrar».

### Plan B para el doble `Escape` y el gesto atrás

Chromium implementa una protección para que una página no atrape a la persona: si se pulsa `Escape`
dos veces sin interacción entre medias, el segundo cierra el diálogo aunque la página haya hecho
`preventDefault()` del `cancel`. Si pasara mientras se guarda, el diálogo quedaría cerrado pero
montado. El gesto atrás de Android tiene el mismo riesgo por el camino del `cancel`.

- **Riesgo:** en la prueba con el Chromium instalado (navegador automatizado) no se reprodujo: los dos
  `cancel` llegaron y el diálogo siguió abierto. Puede que el navegador automatizado cuente como
  interacción, o que esta versión no la tenga. La protección viene de la especificación y no se
  confirmó en este navegador.
- **Mitigación preferida:** manejar `Escape` en el `keydown` y la cancelación en `onCancel`, ambos con
  `preventDefault()` y `onClose`, para que el navegador no cierre el diálogo por su cuenta.
- **Verificación, tarea del apply:** probar el doble `Escape` sin interacción entre medias, con el
  `Modal` real y con `onClose` ignorado.
- **Cobertura:** el doble `Escape` no tiene test automático. Lo cubre la verificación manual de la
  tarea 4.3, hecha en Chromium con el `Modal` real. En jsdom un test no reproduce el riesgo, porque
  jsdom no emula el cierre nativo del navegador: uno que pulse `Escape` dos veces solo comprobaría el
  `preventDefault()`, que el test de un solo `Escape` ya cubre.
- **Pendiente en dispositivo real:** el botón o gesto atrás de Chrome para Android no se puede
  comprobar aquí, igual que el bloqueo del scroll en iOS. Queda dicho en la verificación.
- **Plan B, solo si lo anterior no alcanza (cubre los dos caminos):** escuchar el evento `close` y, si
  el componente sigue montado, volver a llamar a `showModal()`. No se escribe hasta que la
  verificación lo pida.

### Estilos: reset de `<dialog>` y `::backdrop`

El navegador y el preflight de Tailwind dejan al `<dialog>` sin centrar y con medidas propias. Se
reemplazan en las clases del componente:

- `m-auto` (el preflight borra el margen automático) con `w-[calc(100%-2rem)] max-w-120` (480 px, y
  16 px de margen a cada lado en pantallas angostas) y un alto máximo de `100dvh` menos esos 32 px, en lugar del `calc(100% - 6px - 2em)` del navegador.
- `bg-surface text-ink rounded-xl shadow-modal`, en lugar de `Canvas` y `CanvasText`.
- `open:flex flex-col` y no `flex` a secas: `flex` pisaría el `display: none` del diálogo cerrado.
- Sin padding en el `<dialog>`; el relleno va en la cabecera, el cuerpo y el pie (`px-6`, como el DS).
  El cuerpo lleva el scroll (`overflow-y-auto`) y el `overflow` propio del navegador se anula.
- `backdrop:bg-overlay`, con el token existente. Se probó que `::backdrop` hereda `--color-overlay`.
- `text-heading` en el título, con peso alto como el resto de títulos del DS.
- **Alto contraste:** en `forced-colors` la ventana lleva siempre un borde, porque ahí la sombra
  desaparece y sin él la ventana se confundiría con el fondo. Usa los colores del sistema de la
  excepción de la regla 23 (`CanvasText`). Verificado en Chromium: el borde (1 px) y el botón de cerrar
  se distinguen. La capa se nota poco en alto contraste; se acepta, porque el borde es lo que separa
  la ventana del fondo.

### Scroll de la página: dos reglas globales

```css
@layer base {
  html { scrollbar-gutter: stable; }
  html:has(dialog[open]) { overflow: hidden; }
}
```

- **`:has`:** es declarativo, no necesita efecto ni contador de modales abiertos, y con dos modales
  apilados se sostiene hasta que se cierra el último.
- **`scrollbar-gutter: stable` siempre,** no solo dentro del `:has`: `overflow: hidden` quita la barra
  y el contenido se ensancharía unos 15 px (con barras clásicas); con el gutter reservado no hay
  salto. En Chromium con barras clásicas el gutter mide 15 px abiertas o cerradas.
- **Contra:** en una página corta con barra clásica queda una franja reservada aunque no haya scroll.
  Es lo que cuesta que sea predecible. La alternativa de activar `stable` solo con el `:has` produce
  el salto en las páginas cortas.
- **Dónde vive:** en `index.css` bajo `@layer base`. Esto cambia la regla 23 de `architecture.md`,
  que mandaba el CSS global a `styles/` con su propio change: ahora `index.css` admite las pocas
  reglas base de la plataforma, y `styles/` queda para un reset o una hoja extensa. Se descartaron
  `styles/` (tres líneas no justifican una carpeta) y un efecto con contador en `Modal` (más código
  para lo que el CSS declara solo).
- **Verificado en Chromium con barras visibles** (Playwright lanza Chromium con `--hide-scrollbars`:
  hubo que quitar ese argumento): la página no se desplaza, el contenido no se mueve al abrir y cerrar
  (`main` conserva su posición) y la capa no cubre la franja del gutter (ver el riesgo asumido). **Sin
  verificar:** que en iOS Safari `overflow: hidden` en `html` bloquee el scroll; no se puede comprobar
  aquí.

### Stub de jsdom en `setup-tests.ts`

`setup-tests.ts` define `HTMLDialogElement.prototype.showModal` y `close` solo si faltan
(`if (!HTMLDialogElement.prototype.showModal)`): `showModal()` pone el atributo `open`; `close()` lo
quita y dispara `close`.

- **No es un mock:** completa una API que jsdom no implementa, con su comportamiento mínimo, y no se
  restaura entre tests. Por eso la regla 7 de `conventions.md` necesita una frase que lo distinga de
  la sustitución en fronteras, y la regla 19 de `architecture.md` menciona el setup como su lugar.
- **Condicional,** para que el día que jsdom la implemente, el stub deje de actuar sin tocar nada.
- **Qué no cubre:** la trampa de foco, el `inert`, el retorno del foco y `Escape` (jsdom no lo convierte
  en `cancel`; el test de `Escape` dispara el `keydown` a mano y el de la cancelación dispara el
  evento `cancel`). Eso se verifica en Chromium.
- **Alternativa, un helper en `shared/test-utils/`:** cada test de página con modal tendría que
  acordarse de llamarlo.

### Galería: un solo `ModalDemo`, usado dos veces

`GalleryPage` no puede mostrar un modal «a la vez» ni sin estado. La sección de `Modal` usa un
componente `ModalDemo` en `app/gallery/components/ModalDemo/`, con un `useState` para abrirlo, un botón y
un `Modal` con contenido y pie de ejemplo. Recibe `closeOnBackdrop?` y se usa dos veces: el normal y
el que cierra al tocar la capa.

- **Excepción explícita:** la regla «página solo con JSX» de `architecture.md` y el requisito de
  variantes «visibles a la vez» del spec de `dev-gallery` admiten el modal como excepción: se muestra
  con un botón que lo abre.
- **Un componente, no dos:** las dos variantes solo difieren en una prop.
- **Estructura:** `app/gallery/` deja de ser el módulo mínimo (router más `pages/`) y gana `components/`.
  La regla 5 dice qué es un módulo mínimo, no que no pueda crecer; `architecture.md` actualiza la
  descripción de la galería.
- **Alternativa, no mostrar `Modal` en la galería:** rompe la regla de que cada change de componentes
  añade su sección.

### Lógica dentro y fuera de `Modal`

Dentro de `Modal` va solo la mecánica del elemento `<dialog>`:

- la ref al `<dialog>`,
- el `useLayoutEffect` con `showModal()` y la limpieza con `close()`,
- el `onKeyDown` con `Escape` y el `onCancel`,
- una ref para el `mousedown` de la capa.

Fuera, en la página o el componente que lo usa, va el negocio y el estado:

- quién monta el modal (un `useState` o una ruta),
- ignorar `onClose` mientras `isPending`,
- el formulario, `mutate` y el `onSuccess` que desmonta,
- los botones del pie y su orden.

No hay un util (la regla 21 reserva `utils/` a TypeScript sin APIs de React y esta lógica es de React) ni
un hook: son unas 25 líneas ligadas a una sola ref. Si `Modal` crece, la mecánica se extrae a un hook
sin cambiar la API. **El hook del lado de quien lo usa** (`const [open, setOpen] = useState(false)` y
variantes) se evalúa cuando aparezca el segundo consumidor que repita ese patrón; con uno solo no se
crea (regla 3).

## Risks / Trade-offs

- **[El foco no vuelve al desmontar con React real]** → Se verifica en el apply con Chromium, con un
  disparador real. Si la limpieza corriera tarde, se pasa a guardar el elemento enfocado y devolverle
  el foco a mano.
- **[Doble `Escape` cierra el diálogo mientras se guarda]** → Escape en el `keydown`; verificación del
  doble `Escape`; plan B con el evento `close` (ver su sección).
- **[El gesto atrás de Android cierra el diálogo y deja `Modal` montado]** → `onCancel` con
  `preventDefault()` y `onClose`; el mismo plan B; pendiente de verificar en un Android real.
- **[`::backdrop` no cubre el gutter]** → **Riesgo asumido.** Con barras clásicas (solo escritorio en
  Windows y Linux), la franja de la barra (15 px) queda sin oscurecer, con el fondo de la página: el
  `<dialog>` se centra en el viewport sin el gutter (en Chromium, un desvío de −7 px respecto de la
  ventana completa). En macOS y en celulares las barras son superpuestas y no hay franja. Arreglarlo
  exige componer la capa sobre el fondo de `html` mientras haya un diálogo abierto, y no compensa. Se
  verificó la geometría; no hay captura, porque Playwright no incluye las barras en las suyas.
- **[En alto contraste la capa se nota poco]** → Aceptado: el borde de la ventana la separa del fondo.
- **[Safari en iOS no bloquea el scroll con `overflow: hidden`]** → No verificable aquí; queda dicho
  en la verificación como pendiente en celular real.
- **[El stub oculta una diferencia con el navegador]** → Es mínimo y condicional; lo que no simula
  está listado y se comprueba en Chromium.
- **[Sin animación de cierre]** → El DS no la define; si llega, hará falta un estado de «cerrando».
- **[El foco al desmontar cuando el disparador ya no existe cae en `body`]** → Se decide en el explore
  de Inicio, que es donde se compone la confirmación que reemplaza al formulario.

## Migration Plan

Aditivo: ningún código existente cambia de comportamiento. Las reglas globales de `index.css` afectan a
toda la página (`scrollbar-gutter`), así que se revisa el layout en Chromium con barras visibles antes
de cerrar. Para deshacerlo, se revierte el commit del grupo.

## Open Questions

- **El botón de cerrar mientras se guarda.** `Modal` no sabe de peticiones: la página ignora
  `onClose` mientras guarda, pero la X sigue viéndose activa sin hacer nada (el pie lo arma la
  página, y deshabilita «Cancelar» ella misma, como pide el DS). Queda fuera de este change. El
  primer consumidor que guarde dentro del modal (el formulario, o una confirmación como eliminar o
  saldo inicial, lo que llegue primero) suma una prop booleana opcional para deshabilitar la X,
  con su spec y su test. `Modal` sigue sin saber de peticiones: solo recibe el booleano, y `Escape`
  y el gesto atrás siguen llegando a `onClose`, que la página ignora.
- **Ocultar el botón de cerrar.** Una prop booleana opcional que oculte la X, probablemente con
  `ConfirmDialog`, donde «Cancelar» o «Volver» la hacen redundante. Queda fuera de este change y
  entra con ese primer consumidor, con su spec y su test. `Escape` y el gesto atrás siguen
  funcionando sin la X, y siguen llegando a `onClose`.
- **`Escape` ya consumido por un control hijo.** `handleKeyDown` pide el cierre con cualquier
  `Escape` que burbujee hasta el `<dialog>`. Cuando entre el primer control hijo que use `Escape` para
  lo suyo (un combobox, un menú) o una composición con IME, se ignora el evento si
  `event.defaultPrevented` o `event.nativeEvent.isComposing`, con su test. Hoy ningún consumidor lo
  provoca.
