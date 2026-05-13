# Informe de Resolución: Bug Bounty Challenge / Resolution Report: Bug Bounty Challenge

## 🇪🇸 Resumen en Español

Este documento resume las correcciones y mejoras realizadas en la aplicación frontend para completar el desafío Bug Bounty.

### 1. Corrección de Advertencias de Consola (Keys)
- **Problema**: Mensaje de error "Each child in a list should have a unique 'key' prop" en la página de inicio.
- **Solución**: Se añadió la propiedad `key` única a los elementos del componente `List` en `Home/index.tsx`.
- **Por qué**: React necesita estas claves para optimizar el renderizado y evitar errores de estado en listas dinámicas.

### 2. Formato de Texto (Negrita en "known")
- **Problema**: La palabra "known" no aparecía en negrita a pesar de tener etiquetas `<b>` en el i18n.
- **Solución**: Se sustituyó el método `t()` por el componente `<Trans>` en `Home/index.tsx`.
- **Por qué**: El componente `<Trans>` permite renderizar contenido HTML incrustado en las traducciones de forma segura.

### 3. Avatar de Usuario y Bug de MobX
- **Problema**: El avatar no se mostraba y existía el riesgo de errores de ejecución (TypeErrors).
- **Solución 1**: Se corrigió el typo `this.urser` por `this.user` en el store de MobX (`User/store.ts`).
- **Solución 2**: Se implementaron chequeos de seguridad (optional chaining y filtros) en `AvatarMenu/index.tsx` para manejar nombres cortos o nulos.
- **Por qué**: Los errores tipográficos rompían la reactividad de MobX, y la falta de validación causaba fallos al procesar iniciales de usuario.

### 4. Estabilidad del Contador (Countdown)
- **Problema**: Comportamiento errático e impredecible del temporizador en la cabecera.
- **Solución**: Se añadió la limpieza del intervalo (`clearInterval`) y se limitó el valor mínimo a cero.
- **Por qué**: Sin limpieza, se creaban múltiples procesos en segundo plano cada vez que el componente se remontaba, causando que el tiempo saltara o se acelerara.

### 5. Selector de Idioma (Nueva Funcionalidad)
- **Implementación**: Se creó el componente `LanguageSwitcher` y se integró en la `AppHeader`.
- **Traducciones**: Se completó el archivo `de.json` con las traducciones correspondientes al alemán.

---

## 🇺🇸 English Summary

This document summarizes the fixes and improvements implemented in the frontend application to complete the Bug Bounty Challenge.

### 1. Console Warning Fix (Keys)
- **Issue**: "Each child in a list should have a unique 'key' prop" error message on the Home page.
- **Solution**: Added a unique `key` property to the `List` elements in `Home/index.tsx`.
- **Rationale**: React requires these keys to optimize rendering and prevent state bugs in dynamic lists.

### 2. Text Formatting (Bold "known")
- **Issue**: The word "known" was not displayed in bold despite having `<b>` tags in the i18n file.
- **Solution**: Replaced the `t()` method with the `<Trans>` component in `Home/index.tsx`.
- **Rationale**: The `<Trans>` component allows for safe rendering of embedded HTML content within translations.

### 3. User Avatar and MobX Bug
- **Issue**: The avatar was missing, and there was a risk of runtime errors (TypeErrors).
- **Solution 1**: Fixed the `this.urser` typo to `this.user` in the MobX store (`User/store.ts`).
- **Solution 2**: Implemented safety checks (optional chaining and filters) in `AvatarMenu/index.tsx` to handle short or null names.
- **Rationale**: Typos broke MobX reactivity, and lack of validation caused crashes when processing user initials.

### 4. Countdown Stability
- **Issue**: Erratic and unpredictable behavior of the header timer.
- **Solution**: Added interval cleanup (`clearInterval`) and capped the minimum value at zero.
- **Rationale**: Without cleanup, multiple background processes were created every time the component remounted, causing the timer to skip or accelerate.

### 5. Language Switcher (New Feature)
- **Implementation**: Created the `LanguageSwitcher` component and integrated it into the `AppHeader`.
- **Translations**: Completed the `de.json` file with the corresponding German translations.
