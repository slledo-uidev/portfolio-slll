# Guía de Migración: Portfolio Brutalist → Angular + SCSS + BEM + Atomic Design

> **Propósito**: Esta guía permite a GitHub Copilot replicar fielmente este portfolio experimental en un proyecto base Angular. Contiene todos los tokens de diseño, layouts exactos, interacciones, animaciones y estructura de componentes necesaria para una migración 1:1.

---

## Índice

1. [Identidad Visual y Design Tokens](#1-identidad-visual-y-design-tokens)
2. [Tipografía](#2-tipografía)
3. [Estructura Atomic Design](#3-estructura-atomic-design)
4. [Arquitectura de Archivos SCSS](#4-arquitectura-de-archivos-scss)
5. [Variables SCSS globales](#5-variables-scss-globales)
6. [Atoms](#6-atoms)
7. [Molecules](#7-molecules)
8. [Organisms](#8-organisms)
9. [Templates y Pages](#9-templates-y-pages)
10. [Animaciones y Keyframes](#10-animaciones-y-keyframes)
11. [Interacciones JavaScript/TypeScript](#11-interacciones-javascripttypescript)
12. [Servicios Angular requeridos](#12-servicios-angular-requeridos)
13. [Módulos y dependencias Angular](#13-módulos-y-dependencias-angular)
14. [Checklist de implementación](#14-checklist-de-implementación)

---

## 1. Identidad Visual y Design Tokens

### Paleta de colores

| Token              | Valor HEX   | Uso                                                     |
|--------------------|-------------|---------------------------------------------------------|
| `$color-primary`   | `#000000`   | Color base, bordes, textos                              |
| `$color-bg`        | `#ffffff`   | Fondo general de la página                              |
| `$color-accent`    | `#FF0033`   | Acento principal (rojo), bordes decorativos, highlights |
| `$color-cyan`      | `#00FFFF`   | Acento secundario (cian), hover states, divisores       |
| `$color-muted`     | `#f5f5f5`   | Fondos muted / sutiles                                  |
| `$color-muted-fg`  | `#666666`   | Textos secundarios                                      |

### Regla de uso de colores

- **Secciones blancas** (`HeroSection`, `GallerySection`, `ContactSection`): `background: #ffffff`, texto en negro.
- **Sección negra** (`AboutSection`): `background: #000000`, texto en blanco.
- **Bordes**: grosor de `8px` solid. Se usan solo con los 3 colores de la paleta principal.
- **Border-radius**: `0` siempre — el diseño es completamente angular, sin redondeos.

### Reglas ornamentales (Brutalismo)

- Cuadrado decorativo rojo (`64x64px`) → esquina superior izquierda del Hero.
- Borde cian (`96x96px`, `border: 8px solid #00FFFF`) → esquina inferior derecha del Hero.
- Bloques de color decorativos en el footer del Contact (3 cuadros: negro, rojo, cian — cada uno `64x64px`).

---

## 2. Tipografía

### Importar fuentes (Google Fonts)

Agregar en el archivo `styles.scss` global o en `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Roboto+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
```

### Definición de fuentes

| Variable CSS         | Font Family               | Uso                                     |
|----------------------|---------------------------|-----------------------------------------|
| `--font-display`     | `'Black Ops One', cursive`| Títulos grandes, nombres de secciones, nav|
| `--font-mono`        | `'Roboto Mono', monospace`| Cuerpo de texto, labels, etiquetas, footer|

### Reglas tipográficas

- Todo el texto está en **MAYÚSCULAS** (`text-transform: uppercase`).
- Títulos de sección: `font-size` fluido entre `8vw` y `15vw` según sección (ver detalle por sección).
  - Hero: `12vw` (mobile) → `15vw` (desktop ≥768px)
  - Gallery heading: `8vw` → `12vw`
  - About heading: `10vw` → `6vw` (lg)
  - Contact heading: `10vw` → `12vw`
- `line-height` en títulos: `0.85` / `leading-none`
- `letter-spacing` en títulos: `tracking-tighter` (≈ `-0.05em`)
- `letter-spacing` en labels mono: `0.3em` a `0.4em` (`tracking-widest`)
- Sub-etiquetas (ej. "SCROLL", categorías): `font-size: 0.75rem`, `letter-spacing: 0.3em+`

---

## 3. Estructura Atomic Design

```
src/
└── app/
    └── shared/
        └── components/
            ├── atoms/
            │   ├── decorative-square/
            │   ├── section-label/
            │   ├── scroll-indicator/
            │   └── color-accent-block/
            ├── molecules/
            │   ├── gallery-card/
            │   ├── expertise-card/
            │   ├── contact-info-item/
            │   └── nav-link/
            ├── organisms/
            │   ├── animated-background/
            │   ├── magnetic-cursor/
            │   ├── floating-nav/
            │   ├── hero-section/
            │   ├── gallery-section/
            │   ├── about-section/
            │   └── contact-section/
            ├── templates/
            │   └── portfolio-template/
            └── pages/
                └── home-page/
```

---

## 4. Arquitectura de Archivos SCSS

```
src/
└── styles/
    ├── _variables.scss        ← tokens de color, fuentes, espaciado
    ├── _typography.scss       ← reglas tipográficas globales
    ├── _animations.scss       ← @keyframes globales
    ├── _base.scss             ← reset, body, html, ::selection, cursor
    ├── _mixins.scss           ← mixins reutilizables
    └── styles.scss            ← @use de todos los parciales anteriores
```

Agregar en `angular.json` bajo `"styles"`:
```json
"styles": ["src/styles/styles.scss"]
```

---

## 5. Variables SCSS globales

**`src/styles/_variables.scss`**

```scss
// === COLORES ===
$color-primary:    #000000;
$color-bg:         #ffffff;
$color-accent:     #FF0033;
$color-cyan:       #00FFFF;
$color-muted:      #f5f5f5;
$color-muted-fg:   #666666;

// === TIPOGRAFÍA ===
$font-display:     'Black Ops One', cursive;
$font-mono:        'Roboto Mono', monospace;

// === BORDES ===
$border-width:     8px;
$border-radius:    0;

// === ESPACIADO ===
$spacing-section-y: 8rem;   // py-32 = 8rem
$spacing-section-x: 2rem;   // px-8 = 2rem
$spacing-section-x-lg: 4rem; // px-16 = 4rem para breakpoints md+

// === BREAKPOINTS ===
$bp-sm:  640px;
$bp-md:  768px;
$bp-lg:  1024px;
$bp-xl:  1280px;
$bp-2xl: 1536px;

// === Z-INDEX STACK ===
$z-background:  0;
$z-content:     10;
$z-nav:         40;
$z-nav-toggle:  50;
$z-cursor-ring: 9998;
$z-cursor-dot:  9999;

// === TRANSICIONES ===
$transition-fast:    150ms ease;
$transition-base:    300ms ease;
$transition-slow:    500ms ease;
$transition-magnetic: 300ms cubic-bezier(0.23, 1, 0.32, 1);
```

**`src/styles/_mixins.scss`**

```scss
@use 'variables' as *;

// Mixin fluido para font-size
@mixin fluid-text($min-vw, $max-vw) {
  font-size: $min-vw;
  @media (min-width: $bp-md) {
    font-size: $max-vw;
  }
}

// Contenedor máximo centrado
@mixin max-container($max-width: 1800px) {
  max-width: $max-width;
  margin-left: auto;
  margin-right: auto;
}

// Padding de sección
@mixin section-padding {
  padding: $spacing-section-y $spacing-section-x;
  @media (min-width: $bp-md) {
    padding: $spacing-section-y $spacing-section-x-lg;
  }
}

// Borde grueso decorativo
@mixin thick-border($color, $side: 'all') {
  @if $side == 'all' {
    border: $border-width solid $color;
  } @else {
    border-#{$side}: $border-width solid $color;
  }
}
```

**`src/styles/_base.scss`**

```scss
@use 'variables' as *;

*,
*::before,
*::after {
  cursor: none !important;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  margin: 0;
  background-color: $color-bg;
  color: $color-primary;
  overflow-x: hidden;
  min-height: 100vh;
}

// Selección de texto
::selection {
  background-color: $color-accent;
  color: $color-bg;
}

// Magnetic class global
.magnetic {
  transition: transform $transition-magnetic;

  &:hover {
    transform: scale(1.05);
  }
}
```

**`src/styles/_animations.scss`**

```scss
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(60px) rotate(-2deg);
  }
  to {
    opacity: 1;
    transform: translateY(0) rotate(0deg);
  }
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50%       { opacity: 1; }
}
```

---

## 6. Atoms

### `decorative-square` — Atom

Cuadrado de color sólido o como borde decorativo. Se usa en las esquinas de `HeroSection` y en el footer de `ContactSection`.

**Template HTML:**
```html
<!-- decorative-square.component.html -->
<div
  class="decorative-square"
  [ngClass]="[
    'decorative-square--' + variant,
    'decorative-square--' + size
  ]"
></div>
```

**Inputs:**
- `variant: 'solid-accent' | 'solid-cyan' | 'solid-black' | 'outline-cyan'`
- `size: 'sm' (64px) | 'md' (96px) | 'lg' (128px)`

**SCSS — `decorative-square.component.scss`:**
```scss
@use '../../../../../styles/variables' as *;

.decorative-square {
  display: block;
  flex-shrink: 0;

  // Sizes
  &--sm  { width: 64px;  height: 64px; }
  &--md  { width: 96px;  height: 96px; }
  &--lg  { width: 128px; height: 128px; }

  // Variants
  &--solid-accent   { background-color: $color-accent; }
  &--solid-cyan     { background-color: $color-cyan; }
  &--solid-black    { background-color: $color-primary; }
  &--outline-cyan   {
    background-color: transparent;
    border: $border-width solid $color-cyan;
  }
}
```

---

### `section-label` — Atom

Etiqueta pequeña en mayúsculas con font-mono. Se usa como subtítulo de categoría en `GalleryCard` y como label de campo en `ContactInfoItem`.

**Template HTML:**
```html
<!-- section-label.component.html -->
<p class="section-label" [ngClass]="'section-label--' + color">
  {{ text }}
</p>
```

**Inputs:**
- `text: string`
- `color: 'default' | 'cyan' | 'white'` (default = negro)

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;

.section-label {
  font-family: $font-mono;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  margin: 0;

  &--default { color: $color-primary; }
  &--cyan    { color: $color-cyan; }
  &--white   { color: $color-bg; }
}
```

---

### `scroll-indicator` — Atom

Indicador de scroll vertical que aparece en la parte inferior central del Hero. Consiste en una línea vertical + texto "SCROLL" rotado.

**Template HTML:**
```html
<!-- scroll-indicator.component.html -->
<div class="scroll-indicator">
  <div class="scroll-indicator__line"></div>
  <p class="scroll-indicator__text">SCROLL</p>
</div>
```

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;

.scroll-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;

  &__line {
    width: 1px;
    height: 96px;
    background-color: $color-primary;
  }

  &__text {
    font-family: $font-mono;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.3em;
    transform: rotate(90deg);
    transform-origin: center;
    margin: 0;
  }
}
```

---

### `color-accent-block` — Atom

Bloque decorativo triple de colores en el footer del Contact.

**Template HTML:**
```html
<!-- color-accent-block.component.html -->
<div class="color-accent-block">
  <span class="color-accent-block__item color-accent-block__item--black"></span>
  <span class="color-accent-block__item color-accent-block__item--accent"></span>
  <span class="color-accent-block__item color-accent-block__item--cyan"></span>
</div>
```

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;

.color-accent-block {
  display: flex;
  gap: 2rem;

  &__item {
    display: block;
    width: 64px;
    height: 64px;

    &--black  { background-color: $color-primary; }
    &--accent { background-color: $color-accent; }
    &--cyan   { background-color: $color-cyan; }
  }
}
```

---

## 7. Molecules

### `gallery-card` — Molecule

Tarjeta individual de proyecto con imagen, overlay de gradiente y overlay de texto que aparece en el hover.

**Template HTML:**
```html
<!-- gallery-card.component.html -->
<div
  class="gallery-card magnetic"
  [ngClass]="'gallery-card--' + item.size"
  (mouseenter)="onHover(true)"
  (mouseleave)="onHover(false)"
>
  <!-- Imagen -->
  <img
    class="gallery-card__image"
    [ngClass]="{ 'gallery-card__image--hovered': isHovered }"
    [src]="item.image"
    [alt]="item.title"
  />

  <!-- Overlay de gradiente (hover) -->
  <div
    class="gallery-card__overlay"
    [ngClass]="{ 'gallery-card__overlay--visible': isHovered }"
  ></div>

  <!-- Overlay de texto (hover) -->
  <div
    class="gallery-card__content"
    [ngClass]="{ 'gallery-card__content--visible': isHovered }"
  >
    <div class="gallery-card__meta">
      <div class="gallery-card__accent-bar"></div>
      <div class="gallery-card__info">
        <app-section-label [text]="item.category" color="cyan" />
        <h3 class="gallery-card__title">{{ item.title }}</h3>
      </div>
    </div>

    <div class="gallery-card__footer">
      <p class="gallery-card__cta">VIEW PROJECT</p>
      <div class="gallery-card__arrow">→</div>
    </div>
  </div>

  <!-- Destellos de esquina (hover) -->
  @if (isHovered) {
    <div class="gallery-card__corner gallery-card__corner--tr"></div>
    <div class="gallery-card__corner gallery-card__corner--bl"></div>
  }
</div>
```

**Component TS:**
```typescript
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionLabelComponent } from '../../atoms/section-label/section-label.component';

export interface GalleryItem {
  id: number;
  image: string;
  title: string;
  category: string;
  size: 'small' | 'medium' | 'large' | 'xlarge';
}

@Component({
  selector: 'app-gallery-card',
  standalone: true,
  imports: [CommonModule, SectionLabelComponent],
  templateUrl: './gallery-card.component.html',
  styleUrls: ['./gallery-card.component.scss'],
})
export class GalleryCardComponent {
  @Input() item!: GalleryItem;
  isHovered = false;

  onHover(state: boolean): void {
    this.isHovered = state;
  }
}
```

**SCSS — `gallery-card.component.scss`:**
```scss
@use '../../../../../styles/variables' as *;
@use '../../../../../styles/animations' as *;

.gallery-card {
  position: relative;
  overflow: hidden;
  border: $border-width solid $color-primary;
  background-color: $color-primary;
  transition: box-shadow $transition-slow;

  &:hover {
    box-shadow: 20px 20px 0 0 $color-accent;
  }

  // Size modifiers
  &--xlarge {
    aspect-ratio: 1;
    @media (min-width: $bp-md) {
      grid-column: span 2;
      grid-row: span 2;
    }
  }

  &--large {
    aspect-ratio: 16 / 9;
    @media (min-width: $bp-md) {
      grid-column: span 2;
    }
  }

  &--medium {
    aspect-ratio: 4 / 5;
  }

  &--small {
    aspect-ratio: 1;
  }

  // Image
  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform $transition-slow, filter $transition-slow;
    display: block;

    &--hovered {
      transform: scale(1.1);
      filter: blur(4px);
    }
  }

  // Gradient overlay
  &__overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, $color-accent, transparent, $color-cyan);
    mix-blend-mode: multiply;
    opacity: 0;
    transition: opacity $transition-slow;

    &--visible {
      opacity: 0.6;
    }
  }

  // Text content overlay
  &__content {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 2rem;
    transition: opacity $transition-slow, transform $transition-slow;
    opacity: 0;
    transform: translateY(2rem);

    &--visible {
      opacity: 1;
      transform: translateY(0);
    }
  }

  &__meta {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  &__accent-bar {
    width: 8px;
    height: 64px;
    background-color: $color-accent;
    flex-shrink: 0;
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  &__title {
    font-family: $font-display;
    font-size: clamp(1.5rem, 3vw, 2.5rem);
    text-transform: uppercase;
    letter-spacing: -0.02em;
    color: $color-bg;
    margin: 0;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 4px solid $color-accent;
    padding-top: 1rem;
  }

  &__cta {
    font-family: $font-mono;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: $color-bg;
    margin: 0;
  }

  &__arrow {
    width: 48px;
    height: 48px;
    border: 4px solid $color-bg;
    display: flex;
    align-items: center;
    justify-content: center;
    color: $color-bg;
    font-size: 1.5rem;
  }

  // Corner accents on hover
  &__corner {
    position: absolute;
    width: 64px;
    height: 64px;
    animation: pulse 1s ease-in-out infinite;

    &--tr {
      top: 0;
      right: 0;
      background-color: $color-accent;
    }

    &--bl {
      bottom: 0;
      left: 0;
      background-color: $color-cyan;
      animation-delay: 0.2s;
    }
  }
}
```

---

### `expertise-card` — Molecule

Tarjeta de habilidad para la sección About. Borde blanco grueso que cambia a fondo cian en hover.

**Template HTML:**
```html
<!-- expertise-card.component.html -->
<div class="expertise-card magnetic">
  <app-section-label [text]="label" color="white" />
  <h3 class="expertise-card__title">{{ title }}</h3>
  <p class="expertise-card__description">{{ description }}</p>
</div>
```

**Inputs:** `label: string`, `title: string`, `description: string`

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;

.expertise-card {
  border: $border-width solid $color-bg;
  padding: 3rem;
  transition: background-color $transition-base,
              border-color $transition-base,
              color $transition-base;

  &:hover {
    background-color: $color-cyan;
    border-color: $color-cyan;
    color: $color-primary;

    .expertise-card__title,
    .expertise-card__description {
      color: $color-primary;
    }

    // El section-label también cambia de color (blanco → negro)
    ::ng-deep .section-label {
      color: $color-primary;
    }
  }

  &__title {
    font-family: $font-display;
    font-size: 2.25rem;
    text-transform: uppercase;
    color: $color-bg;
    margin: 1.5rem 0;
    transition: color $transition-base;
  }

  &__description {
    font-family: $font-mono;
    text-transform: uppercase;
    color: $color-bg;
    margin: 0;
    transition: color $transition-base;
  }
}
```

---

### `contact-info-item` — Molecule

Bloque de información de contacto con una barra izquierda cian, etiqueta pequeña y un link.

**Template HTML:**
```html
<!-- contact-info-item.component.html -->
<div class="contact-info-item">
  <app-section-label [text]="labelText" />
  <a
    class="contact-info-item__link magnetic"
    [href]="href"
  >
    {{ linkText }}
  </a>
</div>
```

**Inputs:** `labelText: string`, `linkText: string`, `href: string`

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;

.contact-info-item {
  border-left: $border-width solid $color-cyan;
  padding-left: 2rem;

  &__link {
    display: block;
    font-family: $font-display;
    font-size: clamp(1.5rem, 3vw, 2.25rem);
    text-transform: uppercase;
    text-decoration: none;
    color: $color-primary;
    margin-top: 0.5rem;
    transition: color $transition-base;

    &:hover {
      color: $color-accent;
    }
  }
}
```

---

### `nav-link` — Molecule

Enlace de navegación de tamaño jumbo para el panel de navegación fullscreen.

**Template HTML:**
```html
<!-- nav-link.component.html -->
<a
  class="nav-link magnetic"
  [href]="href"
  (click)="clicked.emit()"
>
  {{ label }}
</a>
```

**Inputs:** `href: string`, `label: string`
**Outputs:** `clicked: EventEmitter<void>`

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;

.nav-link {
  font-family: $font-display;
  font-size: 8vw;
  text-transform: uppercase;
  letter-spacing: -0.05em;
  text-decoration: none;
  color: $color-primary;
  transition: color $transition-base;

  &:hover {
    color: $color-accent;
  }
}
```

---

## 8. Organisms

### `animated-background` — Organism

Tres blobs difuminados y pulsantes, fijos en el fondo de toda la página.

**Template HTML:**
```html
<!-- animated-background.component.html -->
<div class="animated-background">
  <div class="animated-background__blob animated-background__blob--tl"></div>
  <div class="animated-background__blob animated-background__blob--br"></div>
  <div class="animated-background__blob animated-background__blob--center"></div>
</div>
```

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;

.animated-background {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: $z-background;
  overflow: hidden;

  &__blob {
    position: absolute;
    width: 384px;
    height: 384px;
    border-radius: 50%;
    filter: blur(80px);
    animation: pulse 3s ease-in-out infinite;

    &--tl {
      top: 0;
      left: 0;
      background-color: $color-accent;
      opacity: 0.05;
      animation-delay: 0s;
    }

    &--br {
      bottom: 0;
      right: 0;
      background-color: $color-cyan;
      opacity: 0.05;
      animation-delay: 1s;
    }

    &--center {
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background-color: $color-accent;
      opacity: 0.03;
      animation-delay: 2s;
    }
  }
}
```

---

### `magnetic-cursor` — Organism

Cursor personalizado compuesto de un cuadrado rojo (dot) y un contorno cuadrado (ring). El dot crece cuando el usuario hace hover sobre elementos `.magnetic`. Usa `mix-blend-mode: difference`.

**TypeScript — `magnetic-cursor.component.ts`:**
```typescript
import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-magnetic-cursor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './magnetic-cursor.component.html',
  styleUrls: ['./magnetic-cursor.component.scss'],
})
export class MagneticCursorComponent implements OnInit, OnDestroy {
  cursorX = 0;
  cursorY = 0;
  isHovering = false;

  private onMouseMove = (e: MouseEvent) => {
    this.cursorX = e.clientX;
    this.cursorY = e.clientY;
  };

  private onMouseEnter = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.classList.contains('magnetic') || target.closest('.magnetic')) {
      this.isHovering = true;
    }
  };

  private onMouseLeave = () => {
    this.isHovering = false;
  };

  ngOnInit(): void {
    document.addEventListener('mousemove', this.onMouseMove);
    this.addMagneticListeners();
  }

  ngOnDestroy(): void {
    document.removeEventListener('mousemove', this.onMouseMove);
    this.removeMagneticListeners();
  }

  private addMagneticListeners(): void {
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mouseenter', this.onMouseEnter as EventListener);
      el.addEventListener('mouseleave', this.onMouseLeave);
    });
  }

  private removeMagneticListeners(): void {
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.removeEventListener('mouseenter', this.onMouseEnter as EventListener);
      el.removeEventListener('mouseleave', this.onMouseLeave);
    });
  }
}
```

**Template HTML:**
```html
<!-- magnetic-cursor.component.html -->
<!-- Dot (cuadrado rojo) -->
<div
  class="magnetic-cursor__dot"
  [ngClass]="{ 'magnetic-cursor__dot--expanded': isHovering }"
  [style.left.px]="cursorX"
  [style.top.px]="cursorY"
></div>

<!-- Ring (contorno cuadrado) -->
<div
  class="magnetic-cursor__ring"
  [style.left.px]="cursorX"
  [style.top.px]="cursorY"
></div>
```

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;

.magnetic-cursor {
  // Dot
  &__dot {
    pointer-events: none;
    position: fixed;
    z-index: $z-cursor-dot;
    mix-blend-mode: difference;
    background-color: $color-accent;
    width: 32px;
    height: 32px;
    transform: translate(-50%, -50%);
    transition: width $transition-fast, height $transition-fast;

    &--expanded {
      width: 64px;
      height: 64px;
    }
  }

  // Ring
  &__ring {
    pointer-events: none;
    position: fixed;
    z-index: $z-cursor-ring;
    width: 48px;
    height: 48px;
    border: 2px solid $color-accent;
    transform: translate(-50%, -50%);
    transition: width $transition-base, height $transition-base;
  }
}
```

> **Nota**: Los selectores BEM del cursor (`magnetic-cursor__dot`, etc.) deben aplicarse directamente en los elementos del template ya que no hay un elemento raíz `.magnetic-cursor` como host. Usar `:host` en el SCSS para aplicar estilos al host si se necesita, o bien usar `encapsulation: ViewEncapsulation.None`.

---

### `floating-nav` — Organism

Botón hamburguesa fijo en esquina superior derecha + panel de navegación fullscreen deslizante.

**TypeScript — `floating-nav.component.ts`:**
```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavLinkComponent } from '../../molecules/nav-link/nav-link.component';

@Component({
  selector: 'app-floating-nav',
  standalone: true,
  imports: [CommonModule, NavLinkComponent],
  templateUrl: './floating-nav.component.html',
  styleUrls: ['./floating-nav.component.scss'],
})
export class FloatingNavComponent {
  isOpen = false;

  toggle(): void {
    this.isOpen = !this.isOpen;
  }

  close(): void {
    this.isOpen = false;
  }
}
```

**Template HTML:**
```html
<!-- floating-nav.component.html -->
<!-- Botón hamburguesa -->
<button
  class="floating-nav__toggle magnetic"
  [ngClass]="{ 'floating-nav__toggle--open': isOpen }"
  (click)="toggle()"
  aria-label="Abrir menú"
>
  <!-- Usar iconos inline SVG o una librería de iconos Angular -->
  <span class="floating-nav__toggle-icon">
    @if (isOpen) { ✕ } @else { ☰ }
  </span>
</button>

<!-- Panel fullscreen -->
<nav
  class="floating-nav__panel"
  [ngClass]="{ 'floating-nav__panel--open': isOpen }"
  aria-hidden="{{ !isOpen }}"
>
  <div class="floating-nav__links">
    <app-nav-link href="#work"    label="WORK"    (clicked)="close()" />
    <app-nav-link href="#about"   label="ABOUT"   (clicked)="close()" />
    <app-nav-link href="#contact" label="CONTACT" (clicked)="close()" />
  </div>

  <div class="floating-nav__footer">
    <p class="floating-nav__footer-text">Portfolio 2026</p>
  </div>
</nav>
```

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;

// Botón hamburguesa
.floating-nav__toggle {
  position: fixed;
  top: 2rem;
  right: 2rem;
  z-index: $z-nav-toggle;
  width: 80px;
  height: 80px;
  background-color: $color-primary;
  color: $color-bg;
  border: 4px solid $color-accent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: none;
  transition: background-color $transition-base, color $transition-base;

  &:hover,
  &--open {
    background-color: $color-accent;
    color: $color-bg;
  }

  &-icon {
    font-size: 2.5rem;
    line-height: 1;
    user-select: none;
  }
}

// Panel fullscreen
.floating-nav__panel {
  position: fixed;
  inset: 0;
  z-index: $z-nav;
  background-color: $color-bg;
  border: $border-width solid $color-accent;
  transform: translateX(100%);
  transition: transform $transition-slow;

  &--open {
    transform: translateX(0);
  }
}

.floating-nav__links {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3rem;
}

.floating-nav__footer {
  position: absolute;
  bottom: 2rem;
  left: 2rem;
  right: 2rem;
  border-top: 4px solid $color-accent;
  padding-top: 1rem;
}

.floating-nav__footer-text {
  font-family: $font-mono;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  margin: 0;
}
```

---

### `hero-section` — Organism

Sección a pantalla completa con título en dos líneas, efecto parallax en scroll, indicador de scroll y ornamentos decorativos en las esquinas.

**TypeScript — `hero-section.component.ts`:**
```typescript
import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollIndicatorComponent } from '../../atoms/scroll-indicator/scroll-indicator.component';
import { DecorativeSquareComponent } from '../../atoms/decorative-square/decorative-square.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule, ScrollIndicatorComponent, DecorativeSquareComponent],
  templateUrl: './hero-section.component.html',
  styleUrls: ['./hero-section.component.scss'],
})
export class HeroSectionComponent {
  scrollY = 0;

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrollY = window.scrollY;
  }

  get parallaxTransform(): string {
    return `translateY(${this.scrollY * 0.5}px)`;
  }
}
```

**Template HTML:**
```html
<!-- hero-section.component.html -->
<section class="hero-section">
  <!-- Contenido central con parallax -->
  <div class="hero-section__content" [style.transform]="parallaxTransform">
    <h1 class="hero-section__title">
      CREATIVE
      <br />
      <span class="hero-section__title-accent">STUDIO</span>
    </h1>
    <p class="hero-section__subtitle">
      EXPERIMENTAL DESIGN × URBAN AESTHETICS
    </p>
  </div>

  <!-- Scroll indicator -->
  <div class="hero-section__scroll-indicator">
    <app-scroll-indicator />
  </div>

  <!-- Ornamentos esquinas -->
  <div class="hero-section__ornament hero-section__ornament--tl">
    <app-decorative-square variant="solid-accent" size="sm" />
  </div>
  <div class="hero-section__ornament hero-section__ornament--br">
    <app-decorative-square variant="outline-cyan" size="md" />
  </div>
</section>
```

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;

.hero-section {
  position: relative;
  height: 100vh;
  background-color: $color-bg;
  border-bottom: $border-width solid $color-accent;
  overflow: hidden;
  z-index: $z-content;

  // Contenido centrado
  &__content {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  // Título principal
  &__title {
    font-family: $font-display;
    font-size: 12vw;
    line-height: 0.85;
    letter-spacing: -0.05em;
    text-transform: uppercase;
    margin: 0 0 2rem;

    @media (min-width: $bp-md) {
      font-size: 15vw;
    }
  }

  &__title-accent {
    color: $color-accent;
  }

  // Subtítulo
  &__subtitle {
    font-family: $font-mono;
    font-size: 1.125rem;
    text-transform: uppercase;
    letter-spacing: 0.3em;
    margin: 0;

    @media (min-width: $bp-md) {
      font-size: 1.5rem;
    }
  }

  // Scroll indicator — centrado en la parte inferior
  &__scroll-indicator {
    position: absolute;
    bottom: 3rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  // Ornamentos
  &__ornament {
    position: absolute;

    &--tl {
      top: 2rem;
      left: 2rem;
    }

    &--br {
      bottom: 2rem;
      right: 2rem;
    }
  }
}
```

---

### `gallery-section` — Organism

Sección de trabajos con grid responsivo de 3 columnas y cards de tamaño variado.

**Datos (definir en el componente o en un servicio):**
```typescript
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1542327534-59a1fe8daf73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'SUPREME CULTURE',
    category: 'FASHION',
    size: 'xlarge',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1585843736857-bd7438e55c67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'SNEAKER OBSESSION',
    category: 'FOOTWEAR',
    size: 'medium',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1551556069-fc1286052053?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'STREET ESSENCE',
    category: 'LIFESTYLE',
    size: 'large',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1451522977452-041601b22181?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'URBAN SILHOUETTE',
    category: 'ARCHITECTURE',
    size: 'small',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1590330297626-d7aff25a0431?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'CONCRETE DREAMS',
    category: 'EDITORIAL',
    size: 'large',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1771446489790-0c57c77d3fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    title: 'COLORWAY',
    category: 'DETAIL',
    size: 'medium',
  },
];
```

**Template HTML:**
```html
<!-- gallery-section.component.html -->
<section id="work" class="gallery-section">
  <div class="gallery-section__container">

    <!-- Cabecera con borde inferior -->
    <div class="gallery-section__header">
      <h2 class="gallery-section__title">
        SELECTED
        <br />
        <span class="gallery-section__title-accent">WORKS</span>
      </h2>
    </div>

    <!-- Grid de cards -->
    <div class="gallery-section__grid">
      @for (item of galleryItems; track item.id; let i = $index) {
        <app-gallery-card
          [item]="item"
          [style.animation-delay]="(i * 0.1) + 's'"
          class="gallery-section__card-wrapper"
        />
      }
    </div>

  </div>
</section>
```

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;
@use '../../../../../styles/animations' as *;
@use '../../../../../styles/mixins' as *;

.gallery-section {
  position: relative;
  min-height: 100vh;
  background-color: $color-bg;
  z-index: $z-content;
  @include section-padding;

  &__container {
    @include max-container(1800px);
  }

  &__header {
    margin-bottom: 6rem;
    border-bottom: $border-width solid $color-accent;
    padding-bottom: 3rem;
  }

  &__title {
    font-family: $font-display;
    font-size: 8vw;
    line-height: 1;
    letter-spacing: -0.05em;
    text-transform: uppercase;
    margin: 0;

    @media (min-width: $bp-md) {
      font-size: 12vw;
    }
  }

  &__title-accent {
    color: $color-accent;
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;

    @media (min-width: $bp-md) {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  &__card-wrapper {
    animation: slideUp 0.6s ease-out both;
  }
}
```

---

### `about-section` — Organism

Sección de presentación con fondo negro. Layout de 2 columnas: texto a la izquierda, expertise cards a la derecha.

**Template HTML:**
```html
<!-- about-section.component.html -->
<section id="about" class="about-section">
  <div class="about-section__container">
    <div class="about-section__grid">

      <!-- Columna izquierda: texto -->
      <div class="about-section__left">
        <h2 class="about-section__title">
          ABOUT
          <br />
          <span class="about-section__title-accent">STUDIO</span>
        </h2>

        <div class="about-section__body">
          <p class="about-section__text">
            WE ARE A CREATIVE COLLECTIVE PUSHING THE BOUNDARIES OF DIGITAL DESIGN.
            OUR WORK LIVES AT THE INTERSECTION OF BRUTALISM, STREET CULTURE,
            AND EXPERIMENTAL WEB EXPERIENCES.
          </p>
          <p class="about-section__text">
            DRIVEN BY RAW ENERGY, BOLD AESTHETICS, AND UNCONVENTIONAL THINKING,
            WE CREATE HIGH-IMPACT VISUAL EXPERIENCES THAT CHALLENGE THE STATUS QUO.
          </p>
        </div>
      </div>

      <!-- Columna derecha: expertise cards -->
      <div class="about-section__right">
        <app-expertise-card
          label="EXPERTISE"
          title="DESIGN"
          description="BRAND IDENTITY / WEB DESIGN / UI/UX / MOTION GRAPHICS"
        />
        <app-expertise-card
          label="EXPERTISE"
          title="DEVELOPMENT"
          description="FRONTEND / CREATIVE CODING / EXPERIMENTAL INTERACTIONS"
        />
        <app-expertise-card
          label="EXPERTISE"
          title="STRATEGY"
          description="CREATIVE DIRECTION / BRAND POSITIONING / DIGITAL EXPERIENCES"
        />
      </div>

    </div>
  </div>
</section>
```

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;
@use '../../../../../styles/mixins' as *;

.about-section {
  position: relative;
  min-height: 100vh;
  background-color: $color-primary;
  color: $color-bg;
  border-top: $border-width solid $color-cyan;
  border-bottom: $border-width solid $color-cyan;
  z-index: $z-content;
  @include section-padding;

  &__container {
    @include max-container(1400px);
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 6rem;

    @media (min-width: $bp-lg) {
      grid-template-columns: 1fr 1fr;
    }
  }

  &__title {
    font-family: $font-display;
    font-size: 10vw;
    line-height: 1;
    letter-spacing: -0.05em;
    text-transform: uppercase;
    margin: 0 0 3rem;

    @media (min-width: $bp-md) {
      font-size: 8vw;
    }

    @media (min-width: $bp-lg) {
      font-size: 6vw;
    }
  }

  &__title-accent {
    color: $color-accent;
  }

  &__body {
    border-left: $border-width solid $color-cyan;
    padding-left: 2rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  &__text {
    font-family: $font-mono;
    font-size: 1.125rem;
    line-height: 1.7;
    text-transform: uppercase;
    margin: 0;
  }

  &__right {
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }
}
```

---

### `contact-section` — Organism

Sección de contacto con borde rojo grueso exterior, título jumbo y grid de 2 columnas con info de contacto.

**Template HTML:**
```html
<!-- contact-section.component.html -->
<section id="contact" class="contact-section">
  <div class="contact-section__container">
    <div class="contact-section__card">

      <!-- Título jumbo -->
      <h2 class="contact-section__title">
        LET'S
        <br />
        <span class="contact-section__title-accent">TALK</span>
      </h2>

      <!-- Grid de 2 columnas -->
      <div class="contact-section__grid">

        <!-- Columna izquierda: email y teléfono -->
        <div class="contact-section__column">
          <app-contact-info-item
            labelText="EMAIL"
            linkText="HELLO@STUDIO.COM"
            href="mailto:hello@studio.com"
          />
          <app-contact-info-item
            labelText="PHONE"
            linkText="+1 234 567 890"
            href="tel:+1234567890"
          />
        </div>

        <!-- Columna derecha: redes sociales -->
        <div class="contact-section__column">
          <div class="contact-section__social">
            <app-section-label text="SOCIAL" />
            <div class="contact-section__social-links">
              <a href="#" class="contact-section__social-link magnetic">INSTAGRAM →</a>
              <a href="#" class="contact-section__social-link magnetic">TWITTER →</a>
              <a href="#" class="contact-section__social-link magnetic">BEHANCE →</a>
            </div>
          </div>
        </div>

      </div>

      <!-- Footer con copyright y bloques decorativos -->
      <div class="contact-section__footer">
        <p class="contact-section__copyright">
          © 2026 CREATIVE STUDIO. ALL RIGHTS RESERVED.
        </p>
        <app-color-accent-block />
      </div>

    </div>
  </div>
</section>
```

**SCSS:**
```scss
@use '../../../../../styles/variables' as *;
@use '../../../../../styles/mixins' as *;

.contact-section {
  position: relative;
  min-height: 100vh;
  background-color: $color-bg;
  display: flex;
  align-items: center;
  z-index: $z-content;
  @include section-padding;

  &__container {
    @include max-container(1800px);
    width: 100%;
  }

  // Tarjeta exterior con borde rojo
  &__card {
    border: $border-width solid $color-accent;
    padding: 3rem;

    @media (min-width: $bp-md) {
      padding: 6rem;
    }
  }

  &__title {
    font-family: $font-display;
    font-size: 10vw;
    line-height: 1;
    letter-spacing: -0.05em;
    text-transform: uppercase;
    margin: 0 0 3rem;

    @media (min-width: $bp-md) {
      font-size: 12vw;
    }
  }

  &__title-accent {
    color: $color-accent;
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 4rem;
    margin-top: 4rem;

    @media (min-width: $bp-md) {
      grid-template-columns: 1fr 1fr;
    }
  }

  &__column {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  &__social {
    border-left: $border-width solid $color-cyan;
    padding-left: 2rem;
  }

  &__social-links {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-top: 1rem;
  }

  &__social-link {
    font-family: $font-display;
    font-size: 1.5rem;
    text-transform: uppercase;
    text-decoration: none;
    color: $color-primary;
    display: block;
    transition: color $transition-base;

    &:hover {
      color: $color-accent;
    }
  }

  &__footer {
    margin-top: 6rem;
    padding-top: 3rem;
    border-top: $border-width solid $color-cyan;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    align-items: flex-start;

    @media (min-width: $bp-md) {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }
  }

  &__copyright {
    font-family: $font-mono;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    margin: 0;
  }
}
```

---

## 9. Templates y Pages

### `portfolio-template` — Template

Wrapper general que combina el background fijo, cursor y la navegación con el contenido de la página.

**Template HTML:**
```html
<!-- portfolio-template.component.html -->
<div class="portfolio-template">
  <app-animated-background />
  <app-magnetic-cursor />
  <app-floating-nav />
  <ng-content />
</div>
```

**SCSS:**
```scss
.portfolio-template {
  min-height: 100vh;
  background-color: #ffffff;
  cursor: none;
  position: relative;
}
```

---

### `home-page` — Page

Página de inicio que instancia todas las secciones dentro del template.

**Template HTML:**
```html
<!-- home-page.component.html -->
<app-portfolio-template>
  <app-hero-section />
  <app-gallery-section />
  <app-about-section />
  <app-contact-section />
</app-portfolio-template>
```

**Routing en `app.routes.ts`:**
```typescript
export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
  },
];
```

---

## 10. Animaciones y Keyframes

Todos los `@keyframes` se declaran en `src/styles/_animations.scss` y se importan con `@use` donde se necesiten.

### Keyframes

```scss
// slideIn — fade-in con movimiento hacia arriba sutil
@keyframes slideIn {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0);    }
}

// slideUp — usado en cards del gallery con ligera rotación inicial
@keyframes slideUp {
  from { opacity: 0; transform: translateY(60px) rotate(-2deg); }
  to   { opacity: 1; transform: translateY(0)    rotate(0deg);  }
}

// pulse — blobs del background y corner accents de gallery cards
@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50%       { opacity: 1; }
}
```

### Aplicación de `slideUp` en Gallery Cards

Cada `app-gallery-card` en el grid recibe un `animation-delay` incremental de `0.1s` por índice:

```html
@for (item of galleryItems; track item.id; let i = $index) {
  <app-gallery-card
    [item]="item"
    [style.animation-delay]="(i * 0.1) + 's'"
  />
}
```

Y en el SCSS del `gallery-card`:
```scss
:host {
  animation: slideUp 0.6s ease-out both;
}
```

### Parallax en HeroSection

El parallax del Hero es puramente basado en JavaScript: se escucha `window:scroll` con `@HostListener`, se actualiza `scrollY`, y se aplica:

```typescript
get parallaxTransform(): string {
  return `translateY(${this.scrollY * 0.5}px)`;
}
```

Esto crea el efecto de que el texto "flota" más lento que el scroll del usuario.

---

## 11. Interacciones JavaScript/TypeScript

### Cursor Magnético

- **Tracking**: `document.addEventListener('mousemove', ...)` para actualizar `cursorX` y `cursorY`.
- **Estado hover**: Detecta si el elemento target o su ancestro más cercano tiene la clase `.magnetic`.
- **Transiciones**: El dot rojo crece de `32x32px` a `64x64px` con `transition: 150ms ease`.
- **mix-blend-mode**: `difference` → el dot invierte los colores del elemento debajo de él.

### Clase `.magnetic`

Todos los elementos interactivos tienen la clase CSS `.magnetic`. Esta clase produce:
1. `transition: transform 300ms cubic-bezier(0.23, 1, 0.32, 1)`
2. En hover: `transform: scale(1.05)`

Elementos que llevan `.magnetic`:
- Botón hamburguesa de la nav
- Todos los `<a>` de la nav fullscreen
- Gallery cards
- Expertise cards
- Links de contacto (email, teléfono, redes sociales)

### Navegación Fullscreen

- Toggle: cambia `isOpen: boolean`.
- Panel: `transform: translateX(100%)` → `translateX(0)` con `transition: 500ms ease`.
- Al hacer click en cualquier nav-link, se llama a `close()`.
- El `z-index` del toggle (`50`) está sobre el panel (`40`).

---

## 12. Servicios Angular requeridos

Para una mejor arquitectura, se pueden extraer las siguientes responsabilidades a servicios:

### `CursorService`

Gestiona el estado global del cursor:

```typescript
@Injectable({ providedIn: 'root' })
export class CursorService {
  private positionSubject = new BehaviorSubject({ x: 0, y: 0 });
  private hoveringSubject = new BehaviorSubject(false);

  position$ = this.positionSubject.asObservable();
  hovering$ = this.hoveringSubject.asObservable();

  updatePosition(x: number, y: number): void {
    this.positionSubject.next({ x, y });
  }

  setHovering(state: boolean): void {
    this.hoveringSubject.next(state);
  }
}
```

El `MagneticCursorComponent` inyecta este servicio y expone las posiciones.

---

## 13. Módulos y dependencias Angular

### `angular.json` — Estilos globales

```json
"styles": [
  "src/styles/styles.scss"
],
```

### `src/styles/styles.scss` — Entry point SCSS

```scss
@use './variables';
@use './mixins';
@use './animations';
@use './typography';
@use './base';
```

### Dependencias npm necesarias

Solo se necesitan dependencias básicas de Angular. **No se requieren librerías externas** a diferencia del proyecto React (no se necesita Radix UI, shadcn, etc.):

```bash
# Iconos (opcional, para el botón hamburguesa)
npm install @angular/material
# o usar SVGs inline / biblioteca lightweight de iconos
```

### `tsconfig.json` — Paths alias (opcional)

```json
{
  "compilerOptions": {
    "paths": {
      "@atoms/*":     ["src/app/shared/components/atoms/*"],
      "@molecules/*": ["src/app/shared/components/molecules/*"],
      "@organisms/*": ["src/app/shared/components/organisms/*"],
      "@styles/*":    ["src/styles/*"]
    }
  }
}
```

---

## 14. Checklist de implementación

Seguir este orden para una implementación sin bloqueos:

### Fase 1 — Base

- [ ] Configurar `styles.scss` con todos los parciales SCSS
- [ ] Agregar fuentes de Google Fonts en `index.html`
- [ ] Verificar que `cursor: none` sea global
- [ ] Verificar que `::selection` use `#FF0033`
- [ ] Verificar `scroll-behavior: smooth` en `html`

### Fase 2 — Atoms

- [ ] `decorative-square` con las 4 variantes y 3 tamaños
- [ ] `section-label` con 3 variantes de color
- [ ] `scroll-indicator` (línea + texto rotado)
- [ ] `color-accent-block` (3 cuadros decorativos)

### Fase 3 — Molecules

- [ ] `gallery-card` con los 4 tamaños BEM y lógica de hover
- [ ] `expertise-card` con hover a cian
- [ ] `contact-info-item` con borde cian izquierdo
- [ ] `nav-link` en tamaño jumbo

### Fase 4 — Organisms

- [ ] `animated-background` con 3 blobs y pulse
- [ ] `magnetic-cursor` (dot + ring, blend-mode, hover state)
- [ ] `floating-nav` con panel fullscreen slide
- [ ] `hero-section` con parallax y ornamentos
- [ ] `gallery-section` con grid variable y slideUp staggered
- [ ] `about-section` layout 2 columnas en negro
- [ ] `contact-section` con borde exterior rojo

### Fase 5 — Composición

- [ ] `portfolio-template` wrapeando todo
- [ ] `home-page` con las 4 secciones en orden
- [ ] Configurar routing

### Fase 6 — QA Visual

- [ ] Verificar cursor personalizado funciona en todos los navegadores
- [ ] Verificar que la clase `.magnetic` aplica scale en todos los elementos interactivos
- [ ] Comprobar parallax del hero en scroll
- [ ] Verificar transición de nav fullscreen (slide desde derecha)
- [ ] Verificar hover states de gallery cards (escala imagen + overlay + texto)
- [ ] Comprobar animaciones `slideUp` con delay escalonado en la galería
- [ ] Verificar `border: 8px solid` en todos los bordes decorativos (no confundir con `border: 4px`)
- [ ] Verificar `border-radius: 0` en todos los elementos
- [ ] Confirmar que `#FF0033` es el único color de acento rojo (no usar `red` o variaciones)
- [ ] Confirmar que `#00FFFF` es el único color cian (no usar `cyan` o variaciones)
- [ ] Verificar max-width: `1800px` en gallery y contact, `1400px` en about

---

## Resumen de medidas críticas

| Elemento                        | Valor exacto                                |
|---------------------------------|---------------------------------------------|
| Borde decorativo principal      | `8px solid`                                 |
| Borde footer / divisores        | `4px solid`                                 |
| Border-radius                   | `0` (sin redondeos)                         |
| Cursor dot default              | `32x32px`                                   |
| Cursor dot hover                | `64x64px`                                   |
| Cursor ring                     | `48x48px`, `border: 2px`                    |
| Botón hamburguesa               | `80x80px`                                   |
| Ornamento esquina Hero TL       | `64x64px` solid accent                      |
| Ornamento esquina Hero BR       | `96x96px` outline cyan (border 8px)         |
| Blobs de background             | `384x384px`, `blur: 80px`, `opacity: 0.05`  |
| Gallery card shadow hover       | `20px 20px 0 0 #FF0033`                     |
| Accent bar en gallery card info | `8x64px` solid accent                       |
| Parallax factor                 | `scrollY * 0.5`                             |
| Nav transition                  | `500ms ease`                                |
| Hero title font-size            | `12vw` → `15vw` (md)                        |
| Gallery heading font-size       | `8vw` → `12vw` (md)                         |
| About heading font-size         | `10vw` → `8vw` (md) → `6vw` (lg)           |
| Contact heading font-size       | `10vw` → `12vw` (md)                        |
| Nav links font-size             | `8vw`                                       |
| Section padding Y               | `8rem` (py-32)                              |
| Section padding X desktop       | `4rem` (px-16)                              |
| Section padding X mobile        | `2rem` (px-8)                               |
| Max container gallery/contact   | `1800px`                                    |
| Max container about             | `1400px`                                    |
