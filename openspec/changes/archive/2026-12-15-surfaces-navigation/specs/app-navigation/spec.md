# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
