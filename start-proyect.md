# 🛠 ESPECIFICACIONES TÉCNICAS: PORTFOLIO DESIGNER TOP

Este documento es la referencia obligatoria para Copilot. Todo el código generado debe adherirse a estas reglas para garantizar un resultado de nivel "Awwwards".

## 1. ARQUITECTURA DE COMPONENTES (ATOMIC DESIGN)
Copilot debe organizar los componentes en `src/app/components/` bajo esta jerarquía:

- **Atoms:** Componentes básicos (botones, inputs, iconos, etiquetas).
- **Molecules:** Combinación de átomos (tarjeta de proyecto simple, ítem de menú).
- **Organisms:** Secciones complejas (Header, Footer, Bento Grid de proyectos).
- **Templates:** Estructuras de layout con `<ng-content>`.
- **Pages:** Componentes de ruta que consumen servicios.

## 2. ESTILADO ESTRÍCTO (SCSS + BEM)
No se permiten estilos en línea ni selectores genéricos.
- **Metodología:** BEM (Block Element Modifier).
- **Nomenclatura:** `.bloque__elemento--modificador`.
- **Anidamiento:** Usar el selector `&` de Sass para mantener la jerarquía BEM.
- **Variables:** Consultar siempre `_variables.scss` para colores y espaciados.

Ejemplo esperado:
```scss
.project-card {
  &__image { ... }
  &__title { ... }
  &--featured { ... }
}