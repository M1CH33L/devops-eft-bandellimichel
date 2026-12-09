# Estrategia de Ramificación y Convenciones del Repositorio

## 1. Modelo de ramificación
Se utiliza un enfoque inspirado en **Git Flow** simplificado para mantener orden y trazabilidad:
- **`main`**: Rama principal con el estado estable/entregable del proyecto. No se trabaja directo en ella sin revisión/PR.
- **`develop`**: Rama de integración donde se consolidan las funcionalidades en desarrollo antes de llevarlas a `main`.
- **`feature/<descripcion>`**: Ramas temporales creadas desde `develop` para incorporar nuevas características o mejoras.
- **`hotfix/<descripcion>`**: Ramas temporales creadas desde `main` para resolver fallos urgentes o correcciones puntuales.

## 2. Convenciones de commits
Cada *commit* debe incluir un prefijo claro (`feat:`, `fix:`, `hotfix:`, `chore:`, `docs:`) y una breve descripción de qué se hizo, por qué se tomó la decisión y qué configuración o archivo se tocó.

## 3. Flujo con Pull Requests (PR)
1. Crear la rama `feature/...` desde `develop` o `hotfix/...` desde `main`.
2. Realizar los *commits* atómicos y descriptivos en la rama correspondiente.
3. Subir la rama a GitHub y abrir un **Pull Request** hacia `develop` (para `feature`) o `main` (para `hotfix`), revisando los cambios antes de hacer *merge*.
