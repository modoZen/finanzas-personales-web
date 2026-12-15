# app-navigation Specification

## Purpose

Define cómo se navega por la aplicación: el layout común con header y navegación, la redirección de la raíz, la página de ruta no encontrada y la carga diferida de módulos con un indicador de carga.

## Requirements

### Requirement: Layout común con header y navegación
La aplicación SHALL mostrar en todas las rutas un header con la marca «Yupana» y una navegación con un enlace por cada módulo, y SHALL mostrar el contenido de la ruta activa aparte del header.

#### Scenario: El header aparece en cualquier ruta
- **WHEN** el usuario abre cualquier ruta de la aplicación, incluida una que no existe
- **THEN** se muestran la marca «Yupana» y los enlaces de navegación junto al contenido de la ruta

#### Scenario: La navegación marca la ruta activa
- **WHEN** el usuario está en una ruta que pertenece a un módulo de la navegación
- **THEN** el enlace de ese módulo se identifica como la página actual para tecnologías de apoyo

#### Scenario: La navegación está etiquetada
- **WHEN** una tecnología de apoyo recorre la página
- **THEN** la navegación se expone como una región de navegación con nombre accesible

### Requirement: La raíz redirige al módulo inicial
La aplicación SHALL redirigir la ruta raíz al módulo inicial sin dejar la raíz en el historial del navegador.

#### Scenario: Entrar a la raíz
- **WHEN** el usuario abre `/`
- **THEN** la aplicación muestra el módulo inicial y la URL pasa a ser la de ese módulo

#### Scenario: Volver atrás desde el módulo inicial
- **WHEN** el usuario llegó a `/` y fue redirigido, y luego pulsa atrás
- **THEN** no regresa a `/`, porque la redirección reemplazó la entrada del historial

### Requirement: Página de ruta no encontrada
La aplicación SHALL mostrar una página de ruta no encontrada, en español y con un enlace para volver al inicio, cuando la URL no coincide con ninguna ruta.

#### Scenario: Ruta inexistente
- **WHEN** el usuario abre una URL que no pertenece a ningún módulo
- **THEN** se muestra la página de no encontrada con un enlace al inicio, y el header y la navegación siguen visibles

#### Scenario: Volver al inicio desde la página de no encontrada
- **WHEN** el usuario pulsa el enlace de la página de no encontrada
- **THEN** la aplicación lo lleva a `/` y de ahí al módulo inicial

### Requirement: Carga diferida de módulos con indicador de carga
La aplicación SHALL cargar cada módulo la primera vez que se visita y SHALL mostrar un indicador de carga mientras tanto, sin ocultar el header ni la navegación.

#### Scenario: Primera visita a un módulo
- **WHEN** el usuario abre un módulo cuyo código aún no se ha descargado
- **THEN** se muestra un indicador de carga en el área de contenido, el header y la navegación permanecen visibles, y al terminar la carga se muestra el módulo

#### Scenario: Indicador accesible
- **WHEN** se muestra el indicador de carga
- **THEN** se anuncia a las tecnologías de apoyo como un estado, con el texto "Cargando…"

#### Scenario: Preferencia de movimiento reducido
- **WHEN** el sistema del usuario pide reducir el movimiento
- **THEN** el indicador de carga no se anima

### Requirement: Rutas relativas dentro de un módulo
Un módulo SHALL poder navegar entre sus propias páginas sin conocer la ruta en la que está montado, de modo que cambiar su ruta base no obligue a modificar sus enlaces.

#### Scenario: Ir al detalle desde el índice del módulo
- **WHEN** el usuario pulsa en el índice de un módulo el enlace a un elemento con identificador
- **THEN** la aplicación muestra la página de detalle de ese elemento bajo la ruta base del módulo, con el identificador recibido

#### Scenario: Volver al índice desde el detalle
- **WHEN** el usuario pulsa el enlace de vuelta en la página de detalle
- **THEN** la aplicación muestra el índice del módulo

### Requirement: Fallo de un módulo con aviso y opción de recargar
La aplicación SHALL mostrar un aviso en español, con un botón para recargar la página, cuando un módulo falla al renderizarse o al descargarse, SHALL mantener visibles el header y la navegación, y SHALL NOT mostrar el texto técnico del error al usuario.

#### Scenario: Un módulo falla al renderizarse
- **WHEN** el usuario abre un módulo que lanza un error al renderizarse
- **THEN** el área de contenido muestra el aviso con el botón «Recargar página», se anuncia a las tecnologías de apoyo como una alerta, y el header y la navegación siguen visibles

#### Scenario: Un módulo falla al descargarse
- **WHEN** el usuario abre un módulo cuyo código no se puede descargar
- **THEN** se muestra el mismo aviso con el botón «Recargar página», y el header y la navegación siguen visibles

#### Scenario: El aviso no expone el error
- **WHEN** se muestra el aviso por cualquier fallo de un módulo
- **THEN** el texto del aviso es siempre el mismo y no incluye el mensaje ni la traza del error

#### Scenario: Recargar la página
- **WHEN** el usuario pulsa «Recargar página» en el aviso
- **THEN** el navegador vuelve a cargar la página actual

### Requirement: El aviso de fallo desaparece al cambiar de ruta
La aplicación SHALL quitar el aviso de fallo de un módulo cuando la ruta cambia, y SHALL mostrar el contenido de la nueva ruta.

#### Scenario: Navegar a otra ruta con el aviso visible
- **WHEN** el aviso de fallo está visible y el usuario sigue un enlace del header que lleva a una ruta distinta de la actual
- **THEN** el aviso desaparece y se muestra el contenido de la nueva ruta

#### Scenario: Pulsar el enlace de la ruta actual
- **WHEN** el aviso de fallo está visible y el usuario sigue un enlace que lleva a la misma ruta en la que está
- **THEN** el aviso permanece, porque la ruta no cambió, y la salida es «Recargar página» o volver atrás

### Requirement: La navegación se acomoda al ancho de la pantalla
La aplicación SHALL mostrar la navegación como una barra fija en el borde inferior en pantallas de menos de 768 px, y como un menú en el header desde 768 px. Cada enlace SHALL existir una sola vez.

#### Scenario: Pantalla angosta
- **WHEN** el ancho es menor que 768 px
- **THEN** la navegación está fija abajo, cada enlace muestra un ícono y su nombre, y la marca no muestra la leyenda

#### Scenario: Pantalla ancha
- **WHEN** el ancho es de 768 px o más
- **THEN** la navegación está arriba, junto a la marca con su leyenda, y los enlaces muestran solo su nombre

#### Scenario: La barra no tapa el contenido
- **WHEN** en una pantalla angosta el usuario llega al final de la página o recorre los controles con el teclado
- **THEN** el final del contenido y el control enfocado quedan visibles por encima de la barra

#### Scenario: Página actual en alto contraste
- **WHEN** el sistema usa alto contraste
- **THEN** el enlace de la página actual se distingue de los demás sin depender del color

### Requirement: Indicador de actividad con el servidor
La aplicación SHALL mostrar una barra de carga en el borde superior de la pantalla mientras haya al menos una consulta o un envío en curso, sin bloquear la interacción, y SHALL quitarla cuando no quede ninguno.

#### Scenario: Consulta en curso
- **WHEN** una pantalla está pidiendo datos al servidor
- **THEN** se muestra la barra de carga, anunciada como una barra de progreso

#### Scenario: Envío en curso
- **WHEN** se está enviando un cambio al servidor
- **THEN** se muestra la barra de carga

#### Scenario: Sin actividad
- **WHEN** no hay consultas ni envíos en curso
- **THEN** la barra no se muestra
