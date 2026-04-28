---
name: scss-bem
description: 'Escribir, revisar o corregir estilos SCSS siguiendo BEM en este proyecto Angular. Usar cuando: añadir estilos, crear scss, revisar BEM, variables scss, mixins, responsive, breakpoints, animaciones, diseño, layout, colores, tipografía, espaciado.'
argument-hint: 'Describe qué estilos necesitas: componente, sección, o tipo de ajuste visual.'
---

# SCSS + BEM — Guía del proyecto

## Reglas absolutas

1. **Sin estilos inline** en ningún archivo `.html` ni `.ts`.
2. **Sin selectores genéricos** — nunca `h1`, `p`, `div` directamente; siempre clase BEM.
3. **Sin magic numbers** — todo valor de color, tamaño o espaciado usa variables.
4. **BEM estricto** — `.bloque`, `.bloque__elemento`, `.bloque--modificador`.
5. **Anidamiento solo con `&`** — no anidar selectores arbitrariamente.

---

## Cabecera obligatoria en cada `.scss` de componente

```scss
@use '../../../../scss/variables' as *;
@use '../../../../scss/mixins' as *;
```

Ajustar la ruta relativa según el nivel del componente:
- `atoms/`, `molecules/`, `organisms/`, `templates/` → `../../../../scss/`
- `pages/` → `../../../scss/`

---

## Variables disponibles — `_variables.scss`

### Colores

```scss
$color-primary    // #000000 — negro principal
$color-bg         // #ffffff — fondo blanco
$color-accent     // #FF0033 — rojo acento (usar con moderación)
$color-cyan       // #00FFFF — cian secundario
$color-muted      // #f5f5f5 — gris suave para fondos
```

### Tipografía

```scss
$font-display     // 'Black Ops One', cursive — títulos impactantes
$font-mono        // 'Roboto Mono', monospace — textos técnicos/etiquetas
```

### Espaciados y layout

```scss
$spacing-section-y   // 8rem — padding vertical de secciones
$border-width        // 8px  — grosor del borde decorativo
$border-radius       // 0    — sin redondeo (estética geométrica)
```

### Transiciones

```scss
$transition-magnetic  // 300ms cubic-bezier(0.23, 1, 0.32, 1) — efecto cursor magnético
```

### Z-index stack

```scss
$z-background   // 0
$z-content      // 10
$z-nav          // 40
$z-cursor-dot   // 9999
```

### Breakpoints

```scss
$bp-sm   // 576px
$bp-md   // 768px
$bp-lg   // 1024px
$bp-xl   // 1280px
$bp-2xl  // 1536px
```

---

## Mixins disponibles — `_mixins.scss`

### Layout

```scss
@include max-container($max-width)   // Contenedor centrado con max-width y padding horizontal
@include section-padding             // Padding vertical $spacing-section-y + horizontal responsive
@include flex-center                 // display:flex; align/justify: center
@include flex-between                // display:flex; justify: space-between; align: center
@include flex-col-center             // flex-direction:column + centering
```

### Bordes decorativos

```scss
@include thick-border($color, $side)
// $side: 'top' | 'right' | 'bottom' | 'left'
// Aplica borde grueso $border-width del color indicado
```

### Tipografía / UX

```scss
@include text-truncate              // Corta texto con ellipsis en una línea
@include visually-hidden            // Oculta visualmente pero accesible para screen readers
@include focus-ring($color)         // outline accesible en :focus-visible
@include reset-button               // Reset completo de <button> (sin bordes, bg, padding)
```

### Responsive

```scss
@include respond-to('sm')           // min-width: 576px
@include respond-to('md')           // min-width: 768px
@include respond-to('lg')           // min-width: 1024px
@include respond-to('xl')           // min-width: 1280px

@include respond-below('md')        // max-width: 767px
@include respond-below('lg')        // max-width: 1023px
```

---

## Patrón BEM con Sass

```scss
.bloque {
  // Estilos del bloque raíz

  &__elemento {
    // Elemento hijo del bloque
  }

  &__elemento--modificador {
    // Elemento con variante
  }

  &--modificador {
    // Variante del bloque completo
  }
}
```

### Ejemplo real del proyecto

```scss
@use '../../../../scss/variables' as *;
@use '../../../../scss/mixins' as *;

.expertise-card {
  padding: 2rem;
  border: $border-width solid $color-primary;
  background: $color-primary;
  color: $color-bg;

  &__title {
    font-family: $font-display;
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: $color-accent;
  }

  &__description {
    font-family: $font-mono;
    font-size: 0.875rem;
    line-height: 1.6;
  }

  &--highlighted {
    background: $color-accent;
  }

  @include respond-to('lg') {
    padding: 3rem;
  }
}
```

---

## Responsive: móvil primero

Escribir siempre estilos base para móvil, luego escalar con `respond-to()`:

```scss
.hero-section {
  padding: 4rem 1rem;          // mobile base

  @include respond-to('md') {
    padding: 6rem 2rem;        // tablet
  }

  @include respond-to('lg') {
    padding: $spacing-section-y 4rem;  // desktop
  }
}
```

---

## Estilos globales vs componente

| Tipo | Dónde va |
|---|---|
| Reset / normalize | `src/scss/_reset.scss` |
| Tipografía base (body, font-face) | `src/scss/_typography.scss` |
| Animaciones globales (keyframes) | `src/scss/_animations.scss` |
| Variables y tokens | `src/scss/_variables.scss` |
| Mixins reutilizables | `src/scss/_mixins.scss` |
| Estilos específicos de componente | `<componente>.scss` |

Nunca poner estilos de componente en los archivos globales de `src/scss/`.

---

## Anti-patrones — evitar siempre

- ❌ `color: #FF0033` — usar `$color-accent`
- ❌ `margin-top: 8rem` — usar `$spacing-section-y`
- ❌ `@media (min-width: 768px)` — usar `@include respond-to('md')`
- ❌ `.hero-section h2` — usar `.hero-section__title`
- ❌ Anidar más de 3 niveles de `&`
- ❌ `!important` — si se necesita, hay un problema de especificidad que resolver
- ❌ Duplicar valores que ya son variables
