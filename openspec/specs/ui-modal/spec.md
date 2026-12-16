# ui-modal Specification

## Purpose

Define la ventana modal del sistema de diseño: cómo se abre y se cierra, cómo avisa que se pide cerrarla, el foco y el fondo inerte, el bloqueo del scroll de la página y su aspecto, para que el formulario y las confirmaciones usen la misma ventana.

## Requirements

### Requirement: Ventana modal con título y contenido
La aplicación SHALL ofrecer una ventana modal que muestra un título, un contenido y, opcionalmente, un pie con acciones. La ventana SHALL abrirse al montarse el componente y cerrarse al desmontarse, sin una propiedad que indique si está abierta. Mientras está abierta, el título SHALL ser su nombre accesible.

#### Scenario: Abrir la ventana
- **WHEN** se monta la ventana con un título, un contenido y un pie
- **THEN** se muestran el título, el contenido y el pie sobre una capa que cubre la pantalla, y una tecnología de apoyo la anuncia como un diálogo con el nombre del título

#### Scenario: Sin pie
- **WHEN** se monta la ventana sin pie
- **THEN** se muestran el título y el contenido, y no queda un espacio vacío para el pie

#### Scenario: Cerrar la ventana
- **WHEN** quien usa la ventana la desmonta
- **THEN** la ventana y su capa desaparecen

### Requirement: La ventana pide el cierre, no se cierra sola
La ventana SHALL avisar con `onClose` cuando la persona pide cerrarla con la tecla `Escape`, con el botón de cerrar o con la cancelación que pide el navegador (por ejemplo, el botón o gesto atrás de Android), y SHALL NOT cerrarse por su cuenta: quien la usa decide si la desmonta. Con `Escape` y con la cancelación SHALL impedir el cierre propio del navegador, de modo que la ventana no se cierre si quien la usa ignora el aviso.

#### Scenario: Pulsar Escape
- **WHEN** la persona pulsa `Escape` con la ventana abierta
- **THEN** se llama a `onClose` una vez y la ventana sigue abierta hasta que quien la usa la desmonte

#### Scenario: Cancelación del navegador
- **WHEN** el navegador pide cancelar el diálogo, como con el botón o gesto atrás de Android
- **THEN** se llama a `onClose` una vez y la ventana sigue abierta hasta que quien la usa la desmonte

#### Scenario: Pulsar el botón de cerrar
- **WHEN** la persona pulsa el botón de cerrar
- **THEN** se llama a `onClose` una vez

#### Scenario: Ignorar el aviso
- **WHEN** quien usa la ventana ignora `onClose`, por ejemplo mientras guarda
- **THEN** la ventana sigue abierta, también si la persona pulsa `Escape` varias veces seguidas sin hacer nada más

### Requirement: Cierre al tocar la capa, opcional
La ventana SHALL llamar a `onClose` al tocar la capa solo si se activa `closeOnBackdrop`, que por defecto está apagado. El toque SHALL contar solo si la pulsación y la suelta ocurren ambas sobre la capa, de modo que seleccionar texto del contenido y soltar fuera no cierre la ventana.

#### Scenario: Capa sin cierre por defecto
- **WHEN** la persona toca la capa en una ventana sin `closeOnBackdrop`
- **THEN** no se llama a `onClose`

#### Scenario: Tocar la capa con el cierre activado
- **WHEN** la persona toca la capa en una ventana con `closeOnBackdrop`
- **THEN** se llama a `onClose` una vez

#### Scenario: Tocar el contenido
- **WHEN** la persona toca el contenido de una ventana con `closeOnBackdrop`
- **THEN** no se llama a `onClose`

#### Scenario: Seleccionar texto y soltar fuera
- **WHEN** la persona pulsa dentro del contenido de una ventana con `closeOnBackdrop` y suelta sobre la capa
- **THEN** no se llama a `onClose`

### Requirement: Foco y fondo inerte
Mientras la ventana está abierta, el resto de la página SHALL quedar inerte y el foco SHALL permanecer dentro de la ventana. Al abrirse, el foco SHALL caer en el primer control del contenido, no en el botón de cerrar, que SHALL ser el último en el orden del teclado aunque se vea arriba a la derecha. Al cerrarse, el foco SHALL volver al elemento que lo tenía antes de abrirla.

#### Scenario: Foco inicial
- **WHEN** se abre una ventana cuyo contenido tiene un campo
- **THEN** el foco está en ese campo

#### Scenario: Recorrer con el teclado
- **WHEN** la persona avanza con la tecla de tabulación desde el último control de la ventana
- **THEN** el foco no sale de la ventana, y el botón de cerrar es el último control que recibe el foco

#### Scenario: Devolver el foco
- **WHEN** la persona abre la ventana desde un botón y la ventana se desmonta
- **THEN** el foco vuelve a ese botón

### Requirement: El fondo no se desplaza
Mientras hay una ventana abierta, la página de fondo SHALL NOT desplazarse y su contenido SHALL NOT moverse horizontalmente al desaparecer o aparecer la barra de desplazamiento.

#### Scenario: Desplazar con la ventana abierta
- **WHEN** la persona intenta desplazar la página con una ventana abierta
- **THEN** la página no se mueve

#### Scenario: Sin salto horizontal
- **WHEN** se abre y se cierra una ventana en una pantalla con barra de desplazamiento visible
- **THEN** el contenido de la página no cambia de ancho

### Requirement: Aspecto de la ventana
La ventana SHALL mostrarse centrada, con un ancho máximo de 480 px, sobre una capa con el color `overlay`, con la superficie, el radio y la sombra del sistema de diseño. El título SHALL usar el estilo `heading`. En pantallas angostas SHALL dejar un margen alrededor, y si el contenido no cabe, SHALL desplazarse el contenido sin mover el título ni el pie. El botón de cerrar SHALL medir al menos 44 × 44 px y SHALL tener un nombre accesible.

#### Scenario: Ventana centrada con capa
- **WHEN** se abre la ventana
- **THEN** aparece centrada, no pegada a una esquina, con la capa del color `overlay` detrás

#### Scenario: Contenido largo
- **WHEN** el contenido es más alto que la pantalla
- **THEN** el contenido se desplaza dentro de la ventana, y el título y el pie siguen visibles

#### Scenario: Pantalla angosta
- **WHEN** se abre la ventana en una pantalla de 320 px de ancho
- **THEN** la ventana deja un margen a cada lado y no se desborda

#### Scenario: Botón de cerrar
- **WHEN** se abre la ventana
- **THEN** el botón de cerrar aparece arriba a la derecha, mide al menos 44 × 44 px y se anuncia como «Cerrar»

#### Scenario: Alto contraste
- **WHEN** la persona usa el modo de alto contraste del sistema
- **THEN** el borde de la ventana, la capa y el botón de cerrar siguen distinguiéndose
