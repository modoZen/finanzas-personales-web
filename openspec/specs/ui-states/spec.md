# ui-states Specification

## Purpose

Define los indicadores y avisos de estado compartidos (espera de página, carga en segundo plano, lista vacía y error): cómo se anuncian a las tecnologías de apoyo y cómo respetan la preferencia de movimiento reducido.

## Requirements

### Requirement: Indicador de espera de página
El indicador de espera de página SHALL anunciarse como un estado con un texto, por defecto «Cargando…», que acepta otro texto, y SHALL NOT animarse cuando el sistema pide reducir el movimiento.

#### Scenario: Texto por defecto
- **WHEN** se muestra el indicador sin texto propio
- **THEN** se anuncia como un estado con el texto «Cargando…»

#### Scenario: Texto propio
- **WHEN** se muestra el indicador con un texto propio
- **THEN** se anuncia con ese texto

#### Scenario: Movimiento reducido
- **WHEN** el sistema del usuario pide reducir el movimiento
- **THEN** el indicador no se anima

### Requirement: Barra de carga
La aplicación SHALL ofrecer una barra de carga fina y no bloqueante que se anuncia como una barra de progreso con una etiqueta, por defecto «Cargando», y que se oculta cuando no está activa.

#### Scenario: Barra activa
- **WHEN** se muestra la barra de carga activa
- **THEN** se anuncia como una barra de progreso con la etiqueta «Cargando»

#### Scenario: Barra inactiva
- **WHEN** la barra de carga se desactiva
- **THEN** no se muestra nada

#### Scenario: Movimiento reducido
- **WHEN** el sistema del usuario pide reducir el movimiento
- **THEN** la barra queda fija y atenuada, sin animación

### Requirement: Estado vacío
El estado vacío SHALL mostrar un título, un texto opcional y una acción opcional, y SHALL mostrar un ícono decorativo que no se anuncia a las tecnologías de apoyo.

#### Scenario: Estado vacío completo
- **WHEN** se muestra con título, texto y una acción
- **THEN** se ven los tres, y la acción es operable

#### Scenario: Estado vacío mínimo
- **WHEN** se muestra solo con título
- **THEN** no aparece texto ni acción

### Requirement: Aviso de error
El aviso de error SHALL anunciarse a las tecnologías de apoyo como una alerta, SHALL mostrar un título obligatorio y, si se indican, un mensaje y una acción.

#### Scenario: Aviso con título y mensaje
- **WHEN** se muestra un aviso de error con título y mensaje
- **THEN** se anuncia como una alerta con ambos textos

#### Scenario: Aviso con acción
- **WHEN** se muestra un aviso de error con una acción
- **THEN** la acción es operable desde el aviso

#### Scenario: Aviso sin mensaje
- **WHEN** se muestra un aviso de error solo con título
- **THEN** no aparece texto de mensaje
