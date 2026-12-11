---
name: review-changes
description: Revisa con contexto limpio el código sin commitear, o un rango de commits, contra el change activo de OpenSpec y los documentos del proyecto. Clasifica los hallazgos y marca lo que no pudo verificar. No edita nada.
argument-hint: '[rango a..b] [foco o archivos]'
context: fork
disable-model-invocation: true
---

Revisa el código de este repositorio. Responde en español. **No edites ningún archivo, no commitees
y no marques tareas.**

Argumentos del usuario (pueden estar vacíos): $ARGUMENTS

## Qué revisar

Si los argumentos contienen un rango de git (`a..b`, por ejemplo `418634d..HEAD`), revisa ese rango.
El resto del texto es el foco pedido. Sin rango, revisa lo que está sin commitear.

- **Con rango:** `git log --oneline a..b` y `git diff a..b`. Lee los archivos tal como están en
  `HEAD`, no solo los fragmentos del diff.
- **Sin rango:** `git status --short` y `git diff HEAD`. Los archivos nuevos no aparecen en el diff:
  léelos enteros.

Además:

1. El change activo, si lo hay (`openspec list --json`): lee sus specs, `design.md` y `tasks.md`.
2. `docs/architecture.md` y `docs/conventions.md`.

Si no hay nada que revisar (sin rango y sin cambios pendientes), dilo y termina. Con rango, no
termines por eso: revisa el rango.

## Qué buscar

- Bugs y casos límite.
- Fallos de accesibilidad.
- Código que no cumple las specs, el design o los documentos del proyecto.
- Tests que pasan sin probar lo que dicen, o escenarios de las specs sin test.
- Tareas marcadas como hechas que no están completas.

## Cómo verificar

Comprueba cada hallazgo en el código antes de reportarlo. Puedes ejecutar tests, lint y `tsc -b`,
y hacer mediciones.

Para lo visual (diseño, foco, alto contraste, pantallas angostas) hace falta un navegador. Úsalo
solo si ya está disponible en la máquina o en el proyecto. **Si no hay uno, dilo y sigue con lo
demás. No instales nada**: ni paquetes, ni navegadores, ni dependencias, y tampoco uses `npx` para
descargar herramientas que no estén ya instaladas.

## Cómo responder

Cada hallazgo con:

- **Gravedad**, una de estas tres:
  - **Bloqueante:** un bug o un incumplimiento de la spec.
  - **Menor:** un fallo real de poco impacto, o un incumplimiento del design o de los documentos
    del proyecto.
  - **Preferencia:** una mejora opcional que no incumple nada.
- `archivo:línea`, qué falla y en qué caso, y la corrección que propones.
- **Verificación:** con qué lo comprobaste (un test, una medición, el navegador) o «sin verificar».

Ordénalos de más a menos grave. Al final, una sección **Sin verificar** con todo lo que afirmas o
das por bueno sin haberlo comprobado con un test, una medición o el navegador, y qué haría falta
para comprobarlo. Si falta un navegador, dilo ahí.

Si no hay hallazgos, dilo: no inventes para rellenar.
