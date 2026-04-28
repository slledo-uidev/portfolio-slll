---
name: atomic-design-angular
description: 'Crear, modificar o revisar componentes Angular siguiendo Atomic Design. Usar cuando: new component, add component, crear atom, crear molecule, crear organism, crear template, crear page, refactorizar componente, estructura de componentes Angular standalone.'
argument-hint: 'Describe el componente a crear: nivel (atom/molecule/organism/template/page), nombre, y qué debe hacer.'
---

# Atomic Design en Angular — Procedimiento

## Niveles y criterios de decisión

| Nivel | ¿Qué es? | Ejemplos en el proyecto |
|---|---|---|
| **Atom** | Unidad mínima, sin dependencias internas de otros componentes | `ButtonComponent`, `SectionLabelComponent`, `ScrollIndicatorComponent` |
| **Molecule** | Combina 2+ atoms con una función concreta | `ExpertiseCardComponent`, `NavLinkComponent`, `GalleryCardComponent` |
| **Organism** | Sección completa, puede combinar molecules y atoms | `HeroSectionComponent`, `AboutSectionComponent`, `FloatingNavComponent` |
| **Template** | Shell de layout con `<ng-content>`; no contiene lógica de negocio | `PortfolioTemplateComponent` |
| **Page** | Componente de ruta que instancia el template y inyecta organisms | `HomePage` |

**Regla de corriente** — nunca importar niveles superiores desde niveles inferiores:
```
atom → nadie  |  molecule → atoms  |  organism → molecules + atoms
template → organisms  |  page → template + organisms
```

---

## Procedimiento: crear un componente nuevo

### 1. Determinar el nivel correcto

Antes de crear, responder:
- ¿Puede existir solo sin conocer el contexto de la página? → candidato a atom/molecule
- ¿Agrupa lógica visual de una sección completa? → organism
- ¿Es solo un contenedor con slots? → template
- ¿Es una ruta navegable? → page

### 2. Crear la carpeta y archivos

```
src/app/components/<nivel>/<nombre-componente>/
  <nombre-componente>.ts
  <nombre-componente>.html
  <nombre-componente>.scss
```

Para pages:
```
src/app/pages/<nombre>/
  <nombre>.ts
  <nombre>.html
  <nombre>.scss
```

### 3. Plantilla `.ts` — estructura obligatoria

```typescript
import { Component, input } from '@angular/core';
// Importar otros componentes hijos aquí (no CommonModule salvo necesidad real)

@Component({
  selector: 'app-nombre-componente',
  standalone: true,
  imports: [
    // Solo los componentes/directivas que se usan en el template
  ],
  templateUrl: './nombre-componente.html',
  styleUrl: './nombre-componente.scss',
})
export class NombreComponenteComponent {
  // Signals input para inputs públicos:
  // label = input<string>('');
  // variant = input<'primary' | 'secondary'>('primary');
}
```

**Reglas del `.ts`:**
- Usar `input()` (signal) en lugar de `@Input()` para componentes nuevos.
- Si el componente no tiene lógica, el cuerpo de la clase queda vacío.
- Nunca inyectar servicios en atoms/molecules salvo necesidad real justificada.
- Ordenar: imports → `@Component` → clase → inputs → outputs → métodos.

### 4. Plantilla `.html` — estructura obligatoria

```html
<div class="nombre-componente">
  <!-- contenido con clases BEM -->
  <!-- usar @if, @for en lugar de *ngIf, *ngFor -->
</div>
```

**Reglas del template:**
- La raíz siempre tiene la clase BEM del bloque (`.nombre-componente`).
- Usar Angular 17+ control flow: `@if (cond) {}`, `@for (item of items; track item.id) {}`.
- Sin lógica compleja — expresiones simples, máximo una pipe.
- Para slots de contenido, usar `<ng-content />`.

### 5. Plantilla `.scss` — cabecera obligatoria

```scss
@use '../../../../scss/variables' as *;
@use '../../../../scss/mixins' as *;

.nombre-componente {
  // estilos del bloque

  &__elemento {
    // estilos del elemento
  }

  &--modificador {
    // estilos del modificador
  }
}
```

La ruta relativa cambia según el nivel:
- `atoms/` → `../../../../scss/`
- `molecules/` → `../../../../scss/`
- `organisms/` → `../../../../scss/`
- `templates/` → `../../../../scss/`
- `pages/` → `../../../scss/`

### 6. Registrar en el padre

Añadir el nuevo componente al `imports: []` del componente padre que lo usa.
No hay módulos que registrar. Solo el array `imports` del `@Component`.

---

## Patrones habituales del proyecto

### Atom con variante

```typescript
export type CardVariant = 'default' | 'featured';

export class MyAtomComponent {
  variant = input<CardVariant>('default');
  label = input<string>('');
}
```

```html
<div [class]="'my-atom my-atom--' + variant()">
  {{ label() }}
</div>
```

### Organism que compone molecules

```typescript
@Component({
  selector: 'app-my-section',
  standalone: true,
  imports: [MyMoleculeComponent, AnotherMoleculeComponent],
  templateUrl: './my-section.html',
  styleUrl: './my-section.scss',
})
export class MySectionComponent {}
```

### Template con slot

```html
<div class="my-template">
  <app-floating-nav />
  <main class="my-template__main">
    <ng-content />
  </main>
</div>
```

---

## Anti-patrones — evitar siempre

- ❌ `CommonModule` en components nuevos (usar control flow nativo `@if/@for`)
- ❌ Lógica de negocio en organisms/templates (va en services o pages)
- ❌ Pasar datos por más de 2 niveles de componentes (usar service o signal store)
- ❌ Selectores genéricos HTML en SCSS (`h2 { }` en lugar de `.section__title { }`)
- ❌ Componente con más de ~150 líneas de template — dividir en sub-componentes
- ❌ Crear un organism para algo que cabe en una molecule
