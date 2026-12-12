# Spec Delta

## MODIFIED Requirements

### Requirement: Marca de la aplicación
La aplicación SHALL ofrecer la marca «Yupana» formada por un símbolo y el nombre, y SHALL poder mostrarla con la leyenda «finanzas personales», con la leyenda solo en pantallas anchas o solo con el símbolo.

#### Scenario: Marca completa
- **WHEN** se muestra la marca sin opciones
- **THEN** se ven el símbolo y el nombre «Yupana», sin leyenda

#### Scenario: Marca con leyenda
- **WHEN** se muestra la marca con leyenda
- **THEN** se ven el símbolo, el nombre y la leyenda «finanzas personales», en cualquier ancho

#### Scenario: Leyenda solo en pantallas anchas
- **WHEN** se muestra la marca con la leyenda para pantallas anchas
- **THEN** la leyenda se ve desde 768 px de ancho y no por debajo

#### Scenario: Solo el símbolo
- **WHEN** se muestra la marca sin nombre
- **THEN** se ve solo el símbolo
