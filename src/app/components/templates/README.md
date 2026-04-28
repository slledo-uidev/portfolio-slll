# Templates

Estructuras de layout que usan `<ng-content>` para componer páginas.
No contienen lógica de negocio ni llaman a servicios.

**Ejemplos:** layout con sidebar, layout de dos columnas, layout de página completa.

```
components/templates/
└── default-layout/
    ├── default-layout.ts
    ├── default-layout.html
    └── default-layout.scss
```

```html
<!-- Uso típico -->
<app-default-layout>
  <ng-content select="[slot=main]" />
  <ng-content select="[slot=aside]" />
</app-default-layout>
```
