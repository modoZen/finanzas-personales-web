# ui-fields Specification

## Purpose

Define los campos de formulario del sistema de diseño (texto, monto, selección y selector segmentado): cómo se etiquetan, cómo muestran su ayuda y su error a quien los usa y a las tecnologías de apoyo, y cómo se comportan con el teclado y al estar deshabilitados, para que todo formulario se vea y se use igual.

## Requirements

### Requirement: Todo campo tiene una etiqueta visible
Los campos de texto, de monto y de selección SHALL mostrar siempre una etiqueta asociada a su control, que se anuncia como su nombre accesible. El texto de ejemplo (placeholder) SHALL NOT sustituir a la etiqueta.

#### Scenario: Nombre accesible del campo
- **WHEN** se muestra un campo con la etiqueta «Título»
- **THEN** una tecnología de apoyo lo anuncia como el campo «Título», y pulsar la etiqueta enfoca el campo

#### Scenario: Campo con texto de ejemplo
- **WHEN** se muestra un campo con etiqueta y con texto de ejemplo
- **THEN** la etiqueta sigue visible aunque el campo esté vacío

### Requirement: La ayuda y el error se asocian al campo
Un campo SHALL poder mostrar un texto de ayuda y un mensaje de error bajo su control, asociados a él para las tecnologías de apoyo. Cuando hay error, el error SHALL reemplazar a la ayuda, el control SHALL marcarse como inválido y el mensaje SHALL llevar un ícono. El mensaje de error SHALL NOT anunciarse como alerta por sí mismo.

#### Scenario: Campo con ayuda
- **WHEN** se muestra un campo con texto de ayuda y sin error
- **THEN** la ayuda aparece bajo el control y se anuncia como su descripción

#### Scenario: Campo con error
- **WHEN** se muestra un campo con un mensaje de error
- **THEN** el mensaje aparece bajo el control con un ícono, el control se anuncia como inválido y su descripción es solo el error

#### Scenario: Campo con ayuda y con error
- **WHEN** se muestra un campo con texto de ayuda y con un mensaje de error
- **THEN** solo se muestra el error, y la ayuda ni se ve ni forma parte de la descripción del campo

#### Scenario: El error aparece sin interrumpir
- **WHEN** aparece el mensaje de error de un campo mientras el usuario escribe
- **THEN** no se interrumpe lo que la tecnología de apoyo estaba anunciando

#### Scenario: El error desaparece
- **WHEN** el campo deja de tener error
- **THEN** el mensaje desaparece, el control deja de anunciarse como inválido y la ayuda, si la hay, vuelve a mostrarse

### Requirement: Un campo deshabilitado no se edita
Un campo deshabilitado SHALL verse atenuado, SHALL NOT aceptar cambios del usuario y SHALL anunciarse como deshabilitado.

#### Scenario: Escribir en un campo deshabilitado
- **WHEN** el usuario intenta escribir o elegir en un campo deshabilitado
- **THEN** su valor no cambia

### Requirement: Foco visible en los campos
Todo campo y todo selector segmentado SHALL mostrar un indicador de foco visible cuando se alcanza con el teclado.

#### Scenario: Foco con teclado
- **WHEN** el usuario llega a un campo con la tecla de tabulación
- **THEN** el campo muestra el indicador de foco

#### Scenario: Foco en el selector segmentado
- **WHEN** el usuario llega al selector segmentado con la tecla de tabulación
- **THEN** la opción enfocada muestra el indicador de foco

### Requirement: El campo de texto admite el tipo de dato que se le pide
El campo de texto SHALL aceptar el tipo de dato que se le indique, incluida la fecha, y SHALL ofrecer el control nativo de ese tipo.

#### Scenario: Campo de fecha
- **WHEN** se muestra un campo de texto de tipo fecha
- **THEN** el usuario elige o escribe una fecha con el control nativo del navegador y el valor del campo es una fecha en formato `AAAA-MM-DD`

### Requirement: El campo de monto muestra un prefijo y pide teclado decimal
El campo de monto SHALL mostrar a la izquierda del valor un prefijo de texto que le indique quien lo usa, SHALL pedir el teclado decimal en los dispositivos táctiles y SHALL incluir el prefijo en la descripción del campo para las tecnologías de apoyo. No SHALL conocer monedas ni dar formato al valor.

#### Scenario: Prefijo del monto
- **WHEN** se muestra un campo de monto con el prefijo «S/»
- **THEN** «S/» aparece a la izquierda de lo escrito y forma parte de la descripción del campo

#### Scenario: Teclado en el celular
- **WHEN** el usuario enfoca el campo de monto en un dispositivo táctil
- **THEN** se ofrece el teclado decimal

#### Scenario: Valor sin formato
- **WHEN** el usuario escribe «4850.5» en el campo de monto
- **THEN** el campo conserva exactamente lo escrito

### Requirement: El campo de selección elige una opción de una lista
El campo de selección SHALL mostrar las opciones que se le pasen con el control nativo de selección, SHALL poder ofrecer una opción inicial vacía con un texto indicativo y SHALL mostrar un ícono de chevron hacia abajo que no intercepta los clics.

#### Scenario: Elegir una opción
- **WHEN** el usuario elige la opción «Soles» de un campo de selección
- **THEN** el valor del campo es el de esa opción

#### Scenario: Opción inicial vacía
- **WHEN** se muestra un campo de selección con el texto indicativo «Elige una moneda»
- **THEN** ese texto aparece como primera opción y su valor es la cadena vacía

#### Scenario: Pulsar la flecha
- **WHEN** el usuario pulsa la flecha del campo de selección
- **THEN** se abre la lista de opciones como si hubiera pulsado el campo

### Requirement: El selector segmentado elige una opción entre pocas
El selector segmentado es para hasta tres o cuatro opciones de texto corto; para más opciones se usa otro componente. SHALL ser un grupo con nombre accesible, mostrado como una etiqueta visible, SHALL mostrar todas sus opciones a la vez y SHALL permitir elegir exactamente una. El teclado SHALL moverse entre las opciones con las flechas.

#### Scenario: Nombre del grupo
- **WHEN** se muestra un selector segmentado con la etiqueta «Tipo»
- **THEN** una tecnología de apoyo lo anuncia como el grupo «Tipo», con sus opciones como botones de opción

#### Scenario: Elegir una opción
- **WHEN** el usuario pulsa una opción no elegida
- **THEN** esa opción queda elegida, la que lo estaba deja de estarlo y la elegida se distingue visualmente de las demás

#### Scenario: Moverse con el teclado
- **WHEN** el usuario enfoca la opción elegida y pulsa la flecha derecha
- **THEN** se elige la opción siguiente

#### Scenario: Alto contraste
- **WHEN** el sistema operativo tiene activo el modo de alto contraste
- **THEN** la opción elegida se sigue distinguiendo de las demás

#### Scenario: Pantalla angosta
- **WHEN** se muestra con las opciones «Ingreso», «Gasto» y «Cambio de moneda» en una pantalla de 320 px de ancho
- **THEN** las tres opciones caben en una sola línea

#### Scenario: Selector deshabilitado
- **WHEN** se muestra un selector segmentado deshabilitado
- **THEN** se ve atenuado y el usuario no puede cambiar la opción elegida

### Requirement: Los campos se usan con un formulario controlado por react-hook-form
Los campos de texto, de monto y de selección y el selector segmentado SHALL aceptar el nombre, los manejadores y la referencia que entrega el registro de un campo en react-hook-form, de modo que se registran directamente, sin envoltorios adicionales.

#### Scenario: Valores enviados
- **WHEN** un formulario registra un campo de cada tipo, el usuario los rellena y lo envía
- **THEN** el formulario recibe el valor escrito o elegido en cada uno

#### Scenario: Enfoque del primer campo inválido
- **WHEN** un formulario con un campo inválido se envía
- **THEN** el control de ese campo recibe el foco
