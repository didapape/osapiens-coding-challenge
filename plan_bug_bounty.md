# Plan de Resolución: Bug Bounty Challenge - Osapiens Frontend

Este documento detalla el plan estratégico para identificar, diagnosticar y corregir los fallos reportados en la aplicación frontend de Osapiens. El objetivo es no solo solucionar los bugs, sino mejorar la robustez y calidad del código siguiendo las mejores prácticas de React, MobX e i18next.

## 1. Análisis de Situación y Objetivos

La aplicación es un proyecto React (v17) con TypeScript, que utiliza:
- **Material UI (MUI) 5**: Para la interfaz de usuario.
- **MobX**: Para la gestión del estado global (específicamente el usuario).
- **i18next**: Para la internacionalización.
- **React Router 5**: Para la navegación.

### Objetivos Principales:
- Eliminar advertencias de consola (Keys en listas).
- Corregir errores visuales y de formato (Texto en negrita).
- Resolver problemas de sincronización de estado (Avatar de usuario).
- Corregir comportamientos inconsistentes (Countdown).
- Implementar nuevas funcionalidades (Selector de idioma).

---

## 2. Fase 1: Diagnóstico Detallado

Para cada bug, seguiremos un proceso de "Localización -> Reproducción -> Análisis".

### 2.1 Bug: Warning de "Unique Key Prop"
- **Qué buscar**: Componentes que usen `.map()` para renderizar listas de elementos sin la propiedad `key` o con una `key` no única (como el índice del array en listas dinámicas).
- **Por qué es importante**: React utiliza las keys para identificar qué elementos han cambiado, se han añadido o eliminado. Sin ellas, el rendimiento se degrada y pueden ocurrir errores en el estado de los componentes.

### 2.2 Bug: Palabra "known" en Negrita
- **Qué buscar**: El archivo de traducción (probablemente en `src/i18n`) y el componente que renderiza la introducción.
- **Restricción**: No modificar el texto en el archivo i18n (mantener la consistencia de las traducciones).
- **Solución técnica**: Usar el componente `<Trans>` de `react-i18next` o envolver la palabra específica en un componente de estilo si la cadena de traducción permite etiquetas.

### 2.3 Bug: Avatar de Usuario Desaparecido
- **Qué buscar**: 
    1. El Store de MobX (probablemente en `src/stores` o `src/api`).
    2. El componente `AppBar` o `Header`.
    3. La lógica de "App start" que carga el usuario.
- **Hipótesis**: El objeto `user` puede estar cargándose asíncronamente y el componente no ser un `observer` de MobX, o la propiedad del avatar tiene un nombre incorrecto/está anidada. El "segundo bug" mencionado podría ser una condición de carrera o un error de nulidad al acceder al objeto.

### 2.4 Bug: Countdown Inconsistente (Opcional)
- **Qué buscar**: Lógica de `setInterval` o `setTimeout` dentro de un `useEffect`.
- **Análisis de causa raíz**: Probablemente falta una función de limpieza (cleanup) en el `useEffect`, lo que causa que múltiples intervalos corran simultáneamente si el componente se re-renderiza o se desmonta/remonta rápidamente.

### 2.5 Feature: Selector de Idioma (Opcional)
- **Implementación**: Añadir un componente `<Select>` o un `<Menu>` en la `AppBar` que llame a `i18n.changeLanguage()`.

---

## 3. Fase 2: Plan de Ejecución (Paso a Paso)

### Paso 1: Limpieza de Consola (Keys)
1. Buscar en `src/components` y `src/pages` cualquier uso de `.map()`.
2. Asegurar que cada elemento devuelto tenga una `key` única (preferiblemente un ID de los datos, no el índice).

### Paso 2: Formato de Texto (Bold "known")
1. Identificar la clave de traducción en `src/i18n/locales`.
2. Modificar el componente de introducción para usar `<Trans i18nKey="clave">` que permita renderizar etiquetas `<b>` o `<strong>` de forma segura.

### Paso 3: Debugging del Avatar (MobX)
1. Verificar que el componente que muestra el avatar esté envuelto en `observer` de `mobx-react`.
2. Comprobar que la acción de carga del usuario en el store actualice el estado correctamente.
3. Asegurar el manejo de estados "loading" o "null" para evitar que el avatar falle antes de que lleguen los datos.

### Paso 4: Reparación del Countdown
1. Localizar el componente del countdown.
2. Refactorizar el uso de efectos para asegurar que el `setInterval` se limpie correctamente:
   ```javascript
   useEffect(() => {
     const timer = setInterval(() => { ... }, 1000);
     return () => clearInterval(timer);
   }, []);
   ```

### Paso 5: Implementación del Selector de Idioma
1. Crear un pequeño componente `LanguageSwitcher`.
2. Integrarlo en la `AppBar`.
3. Configurar los recursos para Inglés (`en`) y Alemán (`de`).

---

## 4. Fase 3: Verificación y Entrega

1. **Pruebas Manuales**: Verificar cada punto en el navegador.
2. **Revisión de Consola**: Asegurar que no queden Warnings ni Errores.
3. **Internacionalización**: Comprobar que el cambio de idioma afecta a toda la aplicación, incluido el nuevo formato de la palabra "known".

---
*Este plan será ejecutado de forma iterativa, solicitando confirmación en cada paso crítico.*
