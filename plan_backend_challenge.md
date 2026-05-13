# Plan de Resolución: Backend Coding Challenge - Osapiens
# Resolution Plan: Backend Coding Challenge - Osapiens

Este documento detalla el plan estratégico para implementar las mejoras y nuevas funcionalidades requeridas en el sistema de gestión de flujos de trabajo (workflows) del backend.
This document outlines the strategic plan to implement the improvements and new features required in the backend workflow management system.

---

## 🇪🇸 Resumen en Español

### 1. Fase 1: Extensión del Modelo de Datos (TypeORM)
*   **Workflow Entity**: Añadir el campo `finalResult` (tipo JSON/text) para almacenar el resultado agregado de todas las tareas.
*   **Task Entity**: Añadir el campo `dependency` (relación Many-to-One consigo misma o ID de tarea) para permitir que una tarea dependa de otra.

### 2. Fase 2: Implementación de Nuevos Trabajos (Jobs)
*   **PolygonAreaJob**:
    *   Usar la librería `@turf/area`.
    *   Extraer `geoJson` del input de la tarea, calcular el área y guardarla en `output`.
*   **ReportGenerationJob**:
    *   Recopilar los `output` de todas las tareas previas del mismo workflow.
    *   Generar un objeto JSON estructurado con el resumen.

### 3. Fase 3: Lógica de Interdependencia y Agregación
*   **TaskRunner**:
    *   Modificar para que verifique si las dependencias están completadas antes de ejecutar.
    *   Al completar la última tarea del workflow, ejecutar la lógica de agregación de resultados hacia el campo `finalResult` del `Workflow`.
*   **WorkflowFactory**:
    *   Actualizar para procesar el campo `dependsOn` desde el archivo YAML y crear las relaciones en la base de datos.

### 4. Fase 4: Nuevos Endpoints de API (Express)
*   `GET /workflow/:id/status`: Devolver el estado actual y el progreso (tareas completadas vs totales).
*   `GET /workflow/:id/results`: Devolver el `finalResult` si el workflow ha terminado.

---

## 🇺🇸 English Summary

### 1. Phase 1: Data Model Extension (TypeORM)
*   **Workflow Entity**: Add the `finalResult` field (JSON/text type) to store the aggregated result of all tasks.
*   **Task Entity**: Add the `dependency` field (Many-to-One self-relation or task ID) to allow a task to depend on another.

### 2. Phase 2: Implementation of New Jobs
*   **PolygonAreaJob**:
    *   Use the `@turf/area` library.
    *   Extract `geoJson` from the task input, calculate the area, and save it to `output`.
*   **ReportGenerationJob**:
    *   Collect the `output` of all previous tasks in the same workflow.
    *   Generate a structured JSON object with the summary.

### 3. Phase 3: Interdependency and Aggregation Logic
*   **TaskRunner**:
    *   Modify it to check if dependencies are completed before execution.
    *   Upon completing the last task of the workflow, execute the logic to aggregate results into the `finalResult` field of the `Workflow`.
*   **WorkflowFactory**:
    *   Update it to process the `dependsOn` field from the YAML file and create the relationships in the database.

### 4. Phase 4: New API Endpoints (Express)
*   `GET /workflow/:id/status`: Return the current status and progress (completed vs total tasks).
*   `GET /workflow/:id/results`: Return the `finalResult` if the workflow is finished.

---

## 🛠️ Próximos Pasos / Next Steps
1.  **Instalación de dependencias**: Instalar `@turf/area`.
2.  **Modificación de Entidades**: Actualizar `src/models/Task.ts` y `src/models/Workflow.ts`.
3.  **Desarrollo de Jobs**: Crear los archivos en `src/jobs/`.
4.  **Actualización de Core**: Modificar `TaskRunner.ts` y `WorkflowFactory.ts`.
5.  **Endpoints**: Añadir las rutas en `src/routes/`.
