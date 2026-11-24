# ui-actions Specification

## Purpose

Define los botones del sistema de diseño (botón con texto, botón de ícono y botón flotante): sus variantes, su accesibilidad y su comportamiento al estar deshabilitados, para que toda acción de la aplicación se vea y se use igual.

## Requirements

### Requirement: Botón con variantes
La aplicación SHALL ofrecer un botón con cuatro variantes: primaria, secundaria, fantasma y de peligro. Por defecto SHALL ser primaria y de tipo `button`, de modo que no envíe un formulario sin pedirlo.

#### Scenario: Variante por defecto
- **WHEN** se muestra un botón sin indicar variante
- **THEN** se ve con la variante primaria y no envía el formulario que lo contiene al pulsarlo

#### Scenario: Cada variante se distingue
- **WHEN** se muestran las cuatro variantes
- **THEN** cada una tiene un aspecto propio, y solo la de peligro usa el color de error

#### Scenario: Botón con ícono
- **WHEN** se muestra un botón con un ícono de la lista disponible
- **THEN** el ícono aparece junto al texto y no se anuncia por separado a las tecnologías de apoyo

### Requirement: Botón deshabilitado
Un botón deshabilitado SHALL verse atenuado, SHALL NOT responder a pulsaciones y SHALL anunciarse como deshabilitado.

#### Scenario: Pulsar un botón deshabilitado
- **WHEN** el usuario pulsa un botón deshabilitado
- **THEN** no se ejecuta su acción

### Requirement: Tamaño táctil y foco visible
Todo botón SHALL medir al menos 44 × 44 px y SHALL mostrar un indicador de foco visible cuando se alcanza con el teclado.

#### Scenario: Foco con teclado
- **WHEN** el usuario llega a un botón con la tecla de tabulación
- **THEN** el botón muestra el anillo de foco

### Requirement: Botón de ícono con nombre accesible
El botón de ícono SHALL exigir una etiqueta y SHALL exponerla como su nombre accesible, porque no tiene texto visible.

#### Scenario: Nombre del botón de ícono
- **WHEN** se muestra un botón de ícono con la etiqueta «Cerrar»
- **THEN** una tecnología de apoyo lo anuncia como el botón «Cerrar»

### Requirement: Botón flotante
La aplicación SHALL ofrecer un botón flotante circular, de tipo `button`, cuya etiqueta accesible por defecto es «Registrar movimiento» y que acepta otra etiqueta.

#### Scenario: Etiqueta por defecto
- **WHEN** se muestra el botón flotante sin etiqueta
- **THEN** se anuncia como el botón «Registrar movimiento»

#### Scenario: Etiqueta propia
- **WHEN** se muestra el botón flotante con otra etiqueta
- **THEN** se anuncia con esa etiqueta
