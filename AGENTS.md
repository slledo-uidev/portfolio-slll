# Portfolio Slll — Instrucciones de Agente

Proyecto portfolio personal construido con Angular 21. Todas las instrucciones de este archivo son
**obligatorias**. No hay excepciones.

---

## Stack técnico

| Tecnología | Versión | Nota |
|---|---|---|
| Angular | 21 | Standalone components, sin NgModules |
| TypeScript | 5.9 | Strict mode |
| SCSS | — | BEM estricto, sin estilos inline |
| Builder | @angular/build:application | esbuild, ultra-rápido |
| Tests | Vitest | Sin Karma |

---

## Arquitectura: Atomic Design

Los componentes viven en `src/app/components/` organizados por nivel.

```
atoms/        → UI básica: botón, icono, etiqueta, indicador
molecules/    → Combinaciones de átomos con una función concreta
organisms/    → Secciones complejas compuestas de moléculas/átomos
templates/    → Shells de layout con <ng-content> para inyección de secciones
pages/        → Componentes de ruta que componen organisms dentro de templates
```

**Regla de corriente:** los niveles inferiores nunca importan niveles superiores.
`atom` → nadie | `molecule` → atoms | `organism` → molecules + atoms |
`template` → organisms | `page` → template + organisms

---

## Reglas de componentes

1. **Siempre standalone** — `standalone: true`, sin NgModules.
2. **Un componente, una responsabilidad** — si hace más de una cosa, dividirlo.
3. **Inputs mínimos necesarios** — no parametrizar en exceso; un atom no necesita 10 inputs.
4. **Sin lógica en templates** — la lógica de presentación va en el `.ts`, no en el HTML.
5. **Sin over-engineering** — implementar solo lo que se pide, sin prever futuros hipotéticos.
6. **Lazy loading por defecto** — las páginas se cargan con `loadComponent()` en `app.routes.ts`.
7. **Sin CommonModule innecesario** — usar `@if`, `@for` (Angular 17+ control flow).

---

## Estructura de cada componente

Cada componente vive en su propia carpeta con exactamente estos tres archivos:

```
nombre-componente/
  nombre-componente.ts       ← lógica + metadata
  nombre-componente.html     ← template
  nombre-componente.scss     ← estilos BEM
```

### Plantilla `.ts`

```typescript
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-nombre-componente',
  standalone: true,
  imports: [],
  templateUrl: './nombre-componente.html',
  styleUrl: './nombre-componente.scss',
})
export class NombreComponenteComponent {
  // Usar signals input() para nuevos inputs en lugar de @Input()
}
```

### Naming

| Elemento | Convención | Ejemplo |
|---|---|---|
| Carpeta / archivos | `kebab-case` | `hero-section/` |
| Clase TypeScript | `PascalCase` + `Component` | `HeroSectionComponent` |
| Selector | `app-` + `kebab-case` | `app-hero-section` |
| Clases CSS | BEM | `.hero-section__title` |

---

## Reglas SCSS

> Ante cualquier duda de estilos, carga el skill `scss-bem`.

1. **Sin estilos inline** en ningún archivo.
2. **Sin selectores genéricos** (`h1`, `p`, `div`) — siempre clase BEM.
3. **Siempre importar** variables y mixins al inicio del `.scss` del componente:

```scss
@use '../../../../scss/variables' as *;
@use '../../../../scss/mixins' as *;
```

4. **Siempre BEM** con anidamiento `&`:

```scss
.bloque {
  &__elemento { ... }
  &--modificador { ... }
}
```

5. **Sin magic numbers** — usar variables de `_variables.scss` o tokens existentes.
6. **Responsive con mixins** — usar `respond-to('md')` y `respond-below('lg')`.

### Variables clave del proyecto

| Variable | Valor |
|---|---|
| `$color-primary` | `#000000` |
| `$color-bg` | `#ffffff` |
| `$color-accent` | `#FF0033` |
| `$color-cyan` | `#00FFFF` |
| `$font-display` | `'Black Ops One', cursive` |
| `$font-mono` | `'Roboto Mono', monospace` |
| `$spacing-section-y` | `8rem` |
| `$border-width` | `8px` |
| `$border-radius` | `0` |
| `$transition-magnetic` | `300ms cubic-bezier(0.23, 1, 0.32, 1)` |

---

## Calidad de código

- **Código limpio y legible** — nombres descriptivos, sin abreviaturas crípticas.
- **Sin comentarios obvios** — el código debe leerse solo; comentar solo lógica no evidente.
- **Sin dependencias innecesarias** — no añadir paquetes npm sin necesidad clara.
- **Sin consoles en producción** — eliminar `console.log` antes de hacer commit.
- **Funciones pequeñas** — si una función supera ~20 líneas, refactorizar.

---

## Flujo de trabajo

Ante cada tarea:

1. Identificar el nivel Atomic correcto del nuevo componente.
2. Leer los componentes vecinos del mismo nivel para mantener coherencia.
3. Crear los tres archivos (`.ts`, `.html`, `.scss`) con la estructura estándar.
4. Importar el componente en su padre inmediato (nivel superior).
5. No modificar archivos ajenos a la tarea.

---

## Skills disponibles

| Skill | Cuándo usarlo |
|---|---|
| `atomic-design-angular` | Crear o refactorizar componentes Angular |
| `scss-bem` | Escribir o revisar estilos SCSS del proyecto |
