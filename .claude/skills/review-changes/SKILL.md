---
name: review-changes
description: Revisa con contexto limpio el código sin commitear, contra el change activo de OpenSpec y los documentos del proyecto. No edita nada.
argument-hint: '[foco o archivos]'
context: fork
disable-model-invocation: true
---

Revisa el código sin commitear de este repositorio. Responde en español. **No edites ningún archivo,
no commitees y no marques tareas.**

Foco pedido por el usuario (si está vacío, revisa todo lo pendiente): $ARGUMENTS

## Qué revisar

1. `git status --short` y `git diff HEAD`. Los archivos nuevos no aparecen en el diff: léelos
   enteros.
2. El change activo, si lo hay (`openspec list --json`): lee sus specs, `design.md` y `tasks.md`.
3. `docs/architecture.md` y `docs/conventions.md`.

Si no hay nada sin commitear, dilo y termina.

## Qué buscar

- Bugs y casos límite.
- Fallos de accesibilidad.
- Código que no cumple las specs, el design o los documentos del proyecto.
- Tests que pasan sin probar lo que dicen, o escenarios de las specs sin test.
- Tareas marcadas como hechas que no están completas.

Comprueba cada hallazgo en el código antes de reportarlo. Puedes ejecutar tests, lint y `tsc -b`.

## Cómo responder

Los hallazgos ordenados por gravedad, cada uno con `archivo:línea`, qué falla y en qué caso, y la
corrección que propones. Separa los que son errores de los que son preferencias. Si no hay
hallazgos, dilo: no inventes para rellenar.
