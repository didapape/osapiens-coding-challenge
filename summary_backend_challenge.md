# Informe de Resolución: Backend Coding Challenge / Resolution Report: Backend Coding Challenge

## 🇪🇸 Resumen en Español

Este documento resume las implementaciones realizadas para mejorar el motor de workflows del backend.

### 1. Mejoras en el Modelo de Datos (Entities)
- **Task Entity**: Se añadieron los campos `output` (texto/JSON) y `dependency` (relación a otra tarea). Esto permite que cada tarea guarde su propio resultado y sepa de quién depende.
- **Workflow Entity**: Se añadió `finalResult` (texto/JSON) para almacenar la consolidación de todas las tareas al finalizar el flujo.

### 2. Nuevos Trabajos Implementados (Jobs)
- **PolygonAreaJob**: Implementado en `src/jobs/PolygonAreaJob.ts`. Calcula el área en metros cuadrados de la geometría GeoJSON proporcionada en la tarea.
- **ReportGenerationJob**: Implementado en `src/jobs/ReportGenerationJob.ts`. Recolecta los `output` de todas las tareas del workflow y genera un resumen estructurado.

### 3. Lógica de Dependencias y Automatización
- **WorkflowFactory**: Ahora procesa la propiedad `dependsOn` en el YAML. Si el paso 2 depende del paso 1, la tarea se crea vinculada correctamente en la base de datos.
- **TaskWorker**: Se modificó la consulta a la base de datos para que el trabajador ignore las tareas cuyas dependencias no estén en estado `completed`.
- **TaskRunner**: Se actualizó para persistir el resultado de cada job en `task.output` y para disparar la agregación final en `workflow.finalResult` cuando se completa la última tarea.

### 4. Nuevos Endpoints de API
- **Estado**: `GET /workflow/:id/status` - Devuelve el progreso (completadas vs totales) y el estado general.
- **Resultados**: `GET /workflow/:id/results` - Devuelve los datos agregados finales.

---

## 🇺🇸 English Summary

This document summarizes the implementations made to enhance the backend workflow engine.

### 1. Data Model Enhancements (Entities)
- **Task Entity**: Added `output` (text/JSON) and `dependency` (relation to another task) fields. This allows each task to save its own result and track its prerequisites.
- **Workflow Entity**: Added `finalResult` (text/JSON) to store the consolidation of all tasks once the workflow finishes.

### 2. New Jobs Implemented
- **PolygonAreaJob**: Implemented in `src/jobs/PolygonAreaJob.ts`. Calculates the area in square meters of the GeoJSON geometry provided in the task.
- **ReportGenerationJob**: Implemented in `src/jobs/ReportGenerationJob.ts`. Collects the `output` from all tasks in the workflow and generates a structured summary.

### 3. Dependency Logic and Automation
- **WorkflowFactory**: Now processes the `dependsOn` property in the YAML. If step 2 depends on step 1, the task is created correctly linked in the database.
- **TaskWorker**: Modified the database query so the worker ignores tasks whose dependencies are not in a `completed` state.
- **TaskRunner**: Updated to persist each job's result into `task.output` and to trigger the final aggregation in `workflow.finalResult` upon completing the last task.

### 4. New API Endpoints
- **Status**: `GET /workflow/:id/status` - Returns progress (completed vs total) and overall status.
- **Results**: `GET /workflow/:id/results` - Returns the final aggregated data.
