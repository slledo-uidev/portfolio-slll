import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  NgClass,
  Output,
  ViewEncapsulation,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresolveWindow,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-62VSODSW.js";

// src/app/components/organisms/animated-background/animated-background.ts
var AnimatedBackgroundComponent = class _AnimatedBackgroundComponent {
  static \u0275fac = function AnimatedBackgroundComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnimatedBackgroundComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AnimatedBackgroundComponent, selectors: [["app-animated-background"]], decls: 4, vars: 0, consts: [[1, "animated-background"], [1, "animated-background__blob", "animated-background__blob--tl"], [1, "animated-background__blob", "animated-background__blob--br"], [1, "animated-background__blob", "animated-background__blob--center"]], template: function AnimatedBackgroundComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275domElement(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275domElementEnd();
    }
  }, styles: ["\n@keyframes _ngcontent-%COMP%_slideIn {\n  from {\n    opacity: 0;\n    transform: translateY(40px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(60px) rotate(-2deg);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) rotate(0deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    opacity: 0.5;\n  }\n  50% {\n    opacity: 1;\n  }\n}\n.animated-background[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  z-index: 0;\n  overflow: hidden;\n}\n.animated-background__blob[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 384px;\n  height: 384px;\n  border-radius: 50%;\n  filter: blur(80px);\n  animation: _ngcontent-%COMP%_pulse 3s ease-in-out infinite;\n}\n.animated-background__blob--tl[_ngcontent-%COMP%] {\n  top: 0;\n  left: 0;\n  background-color: #FF0033;\n  opacity: 0.05;\n  animation-delay: 0s;\n}\n.animated-background__blob--br[_ngcontent-%COMP%] {\n  bottom: 0;\n  right: 0;\n  background-color: #00FFFF;\n  opacity: 0.05;\n  animation-delay: 1s;\n}\n.animated-background__blob--center[_ngcontent-%COMP%] {\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  background-color: #FF0033;\n  opacity: 0.03;\n  animation-delay: 2s;\n}\n/*# sourceMappingURL=animated-background.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnimatedBackgroundComponent, [{
    type: Component,
    args: [{ selector: "app-animated-background", standalone: true, imports: [], template: '<div class="animated-background">\n  <div class="animated-background__blob animated-background__blob--tl"></div>\n  <div class="animated-background__blob animated-background__blob--br"></div>\n  <div class="animated-background__blob animated-background__blob--center"></div>\n</div>\n', styles: ["/* src/app/components/organisms/animated-background/animated-background.scss */\n@keyframes slideIn {\n  from {\n    opacity: 0;\n    transform: translateY(40px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(60px) rotate(-2deg);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) rotate(0deg);\n  }\n}\n@keyframes pulse {\n  0%, 100% {\n    opacity: 0.5;\n  }\n  50% {\n    opacity: 1;\n  }\n}\n.animated-background {\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  z-index: 0;\n  overflow: hidden;\n}\n.animated-background__blob {\n  position: absolute;\n  width: 384px;\n  height: 384px;\n  border-radius: 50%;\n  filter: blur(80px);\n  animation: pulse 3s ease-in-out infinite;\n}\n.animated-background__blob--tl {\n  top: 0;\n  left: 0;\n  background-color: #FF0033;\n  opacity: 0.05;\n  animation-delay: 0s;\n}\n.animated-background__blob--br {\n  bottom: 0;\n  right: 0;\n  background-color: #00FFFF;\n  opacity: 0.05;\n  animation-delay: 1s;\n}\n.animated-background__blob--center {\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  background-color: #FF0033;\n  opacity: 0.03;\n  animation-delay: 2s;\n}\n/*# sourceMappingURL=animated-background.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AnimatedBackgroundComponent, { className: "AnimatedBackgroundComponent", filePath: "src/app/components/organisms/animated-background/animated-background.ts", lineNumber: 10 });
})();

// src/app/components/organisms/magnetic-cursor/magnetic-cursor.ts
var _c0 = (a0) => ({ "magnetic-cursor__dot--expanded": a0 });
var MagneticCursorComponent = class _MagneticCursorComponent {
  cursorX = 0;
  cursorY = 0;
  isHovering = false;
  onMouseMove = (e) => {
    this.cursorX = e.clientX;
    this.cursorY = e.clientY;
  };
  onMouseEnterMagnetic = (e) => {
    const target = e.target;
    if (target.classList.contains("magnetic") || target.closest(".magnetic")) {
      this.isHovering = true;
    }
  };
  onMouseLeaveMagnetic = () => {
    this.isHovering = false;
  };
  ngOnInit() {
    document.addEventListener("mousemove", this.onMouseMove);
    this.attachMagneticListeners();
  }
  ngOnDestroy() {
    document.removeEventListener("mousemove", this.onMouseMove);
    this.detachMagneticListeners();
  }
  attachMagneticListeners() {
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mouseenter", this.onMouseEnterMagnetic);
      el.addEventListener("mouseleave", this.onMouseLeaveMagnetic);
    });
  }
  detachMagneticListeners() {
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.removeEventListener("mouseenter", this.onMouseEnterMagnetic);
      el.removeEventListener("mouseleave", this.onMouseLeaveMagnetic);
    });
  }
  static \u0275fac = function MagneticCursorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MagneticCursorComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MagneticCursorComponent, selectors: [["app-magnetic-cursor"]], decls: 2, vars: 11, consts: [[1, "magnetic-cursor__dot", 3, "ngClass"], [1, "magnetic-cursor__ring"]], template: function MagneticCursorComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "div", 0)(1, "div", 1);
    }
    if (rf & 2) {
      \u0275\u0275styleProp("left", ctx.cursorX, "px")("top", ctx.cursorY, "px");
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(9, _c0, ctx.isHovering));
      \u0275\u0275advance();
      \u0275\u0275styleProp("left", ctx.cursorX, "px")("top", ctx.cursorY, "px");
    }
  }, dependencies: [NgClass], styles: ["/* src/app/components/organisms/magnetic-cursor/magnetic-cursor.scss */\n.magnetic-cursor__dot {\n  pointer-events: none;\n  position: fixed;\n  z-index: 9999;\n  mix-blend-mode: difference;\n  background-color: #FF0033;\n  width: 32px;\n  height: 32px;\n  transform: translate(-50%, -50%);\n  transition: width 150ms ease, height 150ms ease;\n}\n.magnetic-cursor__dot--expanded {\n  width: 64px;\n  height: 64px;\n}\n.magnetic-cursor__ring {\n  pointer-events: none;\n  position: fixed;\n  z-index: 9998;\n  width: 48px;\n  height: 48px;\n  border: 2px solid #FF0033;\n  transform: translate(-50%, -50%);\n  transition: width 300ms ease, height 300ms ease;\n}\n/*# sourceMappingURL=magnetic-cursor.css.map */\n"], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MagneticCursorComponent, [{
    type: Component,
    args: [{ selector: "app-magnetic-cursor", standalone: true, imports: [NgClass], encapsulation: ViewEncapsulation.None, template: `<!-- Dot (cuadrado rojo) -->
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
`, styles: ["/* src/app/components/organisms/magnetic-cursor/magnetic-cursor.scss */\n.magnetic-cursor__dot {\n  pointer-events: none;\n  position: fixed;\n  z-index: 9999;\n  mix-blend-mode: difference;\n  background-color: #FF0033;\n  width: 32px;\n  height: 32px;\n  transform: translate(-50%, -50%);\n  transition: width 150ms ease, height 150ms ease;\n}\n.magnetic-cursor__dot--expanded {\n  width: 64px;\n  height: 64px;\n}\n.magnetic-cursor__ring {\n  pointer-events: none;\n  position: fixed;\n  z-index: 9998;\n  width: 48px;\n  height: 48px;\n  border: 2px solid #FF0033;\n  transform: translate(-50%, -50%);\n  transition: width 300ms ease, height 300ms ease;\n}\n/*# sourceMappingURL=magnetic-cursor.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MagneticCursorComponent, { className: "MagneticCursorComponent", filePath: "src/app/components/organisms/magnetic-cursor/magnetic-cursor.ts", lineNumber: 12 });
})();

// src/app/components/molecules/nav-link/nav-link.ts
var NavLinkComponent = class _NavLinkComponent {
  href = "";
  label = "";
  clicked = new EventEmitter();
  static \u0275fac = function NavLinkComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NavLinkComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NavLinkComponent, selectors: [["app-nav-link"]], inputs: { href: "href", label: "label" }, outputs: { clicked: "clicked" }, decls: 2, vars: 2, consts: [[1, "nav-link", "magnetic", 3, "click", "href"]], template: function NavLinkComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "a", 0);
      \u0275\u0275domListener("click", function NavLinkComponent_Template_a_click_0_listener() {
        return ctx.clicked.emit();
      });
      \u0275\u0275text(1);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275domProperty("href", ctx.href, \u0275\u0275sanitizeUrl);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.label, "\n");
    }
  }, styles: ['\n.nav-link[_ngcontent-%COMP%] {\n  font-family: "Black Ops One", cursive;\n  font-size: 8vw;\n  text-transform: uppercase;\n  letter-spacing: -0.05em;\n  text-decoration: none;\n  color: #000000;\n  transition: color 300ms ease;\n  display: block;\n}\n.nav-link[_ngcontent-%COMP%]:hover {\n  color: #FF0033;\n}\n/*# sourceMappingURL=nav-link.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavLinkComponent, [{
    type: Component,
    args: [{ selector: "app-nav-link", standalone: true, imports: [], template: '<a\n  class="nav-link magnetic"\n  [href]="href"\n  (click)="clicked.emit()"\n>\n  {{ label }}\n</a>\n', styles: ['/* src/app/components/molecules/nav-link/nav-link.scss */\n.nav-link {\n  font-family: "Black Ops One", cursive;\n  font-size: 8vw;\n  text-transform: uppercase;\n  letter-spacing: -0.05em;\n  text-decoration: none;\n  color: #000000;\n  transition: color 300ms ease;\n  display: block;\n}\n.nav-link:hover {\n  color: #FF0033;\n}\n/*# sourceMappingURL=nav-link.css.map */\n'] }]
  }], null, { href: [{
    type: Input
  }], label: [{
    type: Input
  }], clicked: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NavLinkComponent, { className: "NavLinkComponent", filePath: "src/app/components/molecules/nav-link/nav-link.ts", lineNumber: 10 });
})();

// src/app/components/organisms/floating-nav/floating-nav.ts
var _c02 = (a0) => ({ "floating-nav__toggle--open": a0 });
var _c1 = (a0) => ({ "floating-nav__panel--open": a0 });
function FloatingNavComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2715 ");
  }
}
function FloatingNavComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \u2630 ");
  }
}
var FloatingNavComponent = class _FloatingNavComponent {
  isOpen = false;
  toggle() {
    this.isOpen = !this.isOpen;
  }
  close() {
    this.isOpen = false;
  }
  static \u0275fac = function FloatingNavComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FloatingNavComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FloatingNavComponent, selectors: [["app-floating-nav"]], decls: 12, vars: 9, consts: [[1, "floating-nav__toggle", "magnetic", 3, "click", "ngClass"], [1, "floating-nav__toggle-icon"], [1, "floating-nav__panel", 3, "ngClass"], [1, "floating-nav__links"], ["href", "#work", "label", "WORK", 3, "clicked"], ["href", "#about", "label", "ABOUT", 3, "clicked"], ["href", "#contact", "label", "CONTACT", 3, "clicked"], [1, "floating-nav__footer"], [1, "floating-nav__footer-text"]], template: function FloatingNavComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "button", 0);
      \u0275\u0275listener("click", function FloatingNavComponent_Template_button_click_0_listener() {
        return ctx.toggle();
      });
      \u0275\u0275elementStart(1, "span", 1);
      \u0275\u0275conditionalCreate(2, FloatingNavComponent_Conditional_2_Template, 1, 0)(3, FloatingNavComponent_Conditional_3_Template, 1, 0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(4, "nav", 2)(5, "div", 3)(6, "app-nav-link", 4);
      \u0275\u0275listener("clicked", function FloatingNavComponent_Template_app_nav_link_clicked_6_listener() {
        return ctx.close();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "app-nav-link", 5);
      \u0275\u0275listener("clicked", function FloatingNavComponent_Template_app_nav_link_clicked_7_listener() {
        return ctx.close();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "app-nav-link", 6);
      \u0275\u0275listener("clicked", function FloatingNavComponent_Template_app_nav_link_clicked_8_listener() {
        return ctx.close();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 7)(10, "p", 8);
      \u0275\u0275text(11, "Portfolio 2026");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(5, _c02, ctx.isOpen));
      \u0275\u0275attribute("aria-label", ctx.isOpen ? "Cerrar men\xFA" : "Abrir men\xFA");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.isOpen ? 2 : 3);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(7, _c1, ctx.isOpen));
      \u0275\u0275attribute("aria-hidden", !ctx.isOpen);
    }
  }, dependencies: [NgClass, NavLinkComponent], styles: ['\n.floating-nav__toggle[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 2rem;\n  right: 2rem;\n  z-index: 50;\n  width: 80px;\n  height: 80px;\n  background-color: #000000;\n  color: #ffffff;\n  border: 4px solid #FF0033;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background-color 300ms ease, color 300ms ease;\n}\n.floating-nav__toggle[_ngcontent-%COMP%]:hover, \n.floating-nav__toggle--open[_ngcontent-%COMP%] {\n  background-color: #FF0033;\n  color: #ffffff;\n}\n.floating-nav__toggle-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  line-height: 1;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.floating-nav__panel[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 40;\n  background-color: #ffffff;\n  border: 8px solid #FF0033;\n  transform: translateX(100%);\n  transition: transform 500ms ease;\n}\n.floating-nav__panel--open[_ngcontent-%COMP%] {\n  transform: translateX(0);\n}\n.floating-nav__links[_ngcontent-%COMP%] {\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3rem;\n}\n.floating-nav__footer[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 2rem;\n  left: 2rem;\n  right: 2rem;\n  border-top: 4px solid #FF0033;\n  padding-top: 1rem;\n}\n.floating-nav__footer-text[_ngcontent-%COMP%] {\n  font-family: "Roboto Mono", monospace;\n  text-transform: uppercase;\n  letter-spacing: 0.2em;\n  margin: 0;\n}\n/*# sourceMappingURL=floating-nav.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FloatingNavComponent, [{
    type: Component,
    args: [{ selector: "app-floating-nav", standalone: true, imports: [NgClass, NavLinkComponent], template: `<!-- Bot\xF3n hamburguesa -->
<button
  class="floating-nav__toggle magnetic"
  [ngClass]="{ 'floating-nav__toggle--open': isOpen }"
  (click)="toggle()"
  [attr.aria-label]="isOpen ? 'Cerrar men\xFA' : 'Abrir men\xFA'"
>
  <span class="floating-nav__toggle-icon">
    @if (isOpen) { \u2715 } @else { \u2630 }
  </span>
</button>

<!-- Panel fullscreen -->
<nav
  class="floating-nav__panel"
  [ngClass]="{ 'floating-nav__panel--open': isOpen }"
  [attr.aria-hidden]="!isOpen"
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
`, styles: ['/* src/app/components/organisms/floating-nav/floating-nav.scss */\n.floating-nav__toggle {\n  position: fixed;\n  top: 2rem;\n  right: 2rem;\n  z-index: 50;\n  width: 80px;\n  height: 80px;\n  background-color: #000000;\n  color: #ffffff;\n  border: 4px solid #FF0033;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background-color 300ms ease, color 300ms ease;\n}\n.floating-nav__toggle:hover,\n.floating-nav__toggle--open {\n  background-color: #FF0033;\n  color: #ffffff;\n}\n.floating-nav__toggle-icon {\n  font-size: 2.5rem;\n  line-height: 1;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.floating-nav__panel {\n  position: fixed;\n  inset: 0;\n  z-index: 40;\n  background-color: #ffffff;\n  border: 8px solid #FF0033;\n  transform: translateX(100%);\n  transition: transform 500ms ease;\n}\n.floating-nav__panel--open {\n  transform: translateX(0);\n}\n.floating-nav__links {\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3rem;\n}\n.floating-nav__footer {\n  position: absolute;\n  bottom: 2rem;\n  left: 2rem;\n  right: 2rem;\n  border-top: 4px solid #FF0033;\n  padding-top: 1rem;\n}\n.floating-nav__footer-text {\n  font-family: "Roboto Mono", monospace;\n  text-transform: uppercase;\n  letter-spacing: 0.2em;\n  margin: 0;\n}\n/*# sourceMappingURL=floating-nav.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FloatingNavComponent, { className: "FloatingNavComponent", filePath: "src/app/components/organisms/floating-nav/floating-nav.ts", lineNumber: 12 });
})();

// src/app/components/templates/portfolio-template/portfolio-template.ts
var _c03 = ["*"];
var PortfolioTemplateComponent = class _PortfolioTemplateComponent {
  static \u0275fac = function PortfolioTemplateComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PortfolioTemplateComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PortfolioTemplateComponent, selectors: [["app-portfolio-template"]], ngContentSelectors: _c03, decls: 5, vars: 0, consts: [[1, "portfolio-template"]], template: function PortfolioTemplateComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275projectionDef();
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-animated-background")(2, "app-magnetic-cursor")(3, "app-floating-nav");
      \u0275\u0275projection(4);
      \u0275\u0275elementEnd();
    }
  }, dependencies: [AnimatedBackgroundComponent, MagneticCursorComponent, FloatingNavComponent], styles: ["\n.portfolio-template[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background-color: #ffffff;\n  position: relative;\n}\n/*# sourceMappingURL=portfolio-template.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PortfolioTemplateComponent, [{
    type: Component,
    args: [{ selector: "app-portfolio-template", standalone: true, imports: [AnimatedBackgroundComponent, MagneticCursorComponent, FloatingNavComponent], template: '<div class="portfolio-template">\n  <app-animated-background />\n  <app-magnetic-cursor />\n  <app-floating-nav />\n  <ng-content />\n</div>\n', styles: ["/* src/app/components/templates/portfolio-template/portfolio-template.scss */\n.portfolio-template {\n  min-height: 100vh;\n  background-color: #ffffff;\n  position: relative;\n}\n/*# sourceMappingURL=portfolio-template.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PortfolioTemplateComponent, { className: "PortfolioTemplateComponent", filePath: "src/app/components/templates/portfolio-template/portfolio-template.ts", lineNumber: 13 });
})();

// src/app/components/atoms/scroll-indicator/scroll-indicator.ts
var ScrollIndicatorComponent = class _ScrollIndicatorComponent {
  static \u0275fac = function ScrollIndicatorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ScrollIndicatorComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScrollIndicatorComponent, selectors: [["app-scroll-indicator"]], decls: 4, vars: 0, consts: [[1, "scroll-indicator"], [1, "scroll-indicator__line"], [1, "scroll-indicator__text"]], template: function ScrollIndicatorComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275domElement(1, "div", 1);
      \u0275\u0275domElementStart(2, "p", 2);
      \u0275\u0275text(3, "SCROLL");
      \u0275\u0275domElementEnd()();
    }
  }, styles: ['\n.scroll-indicator[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.scroll-indicator__line[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 96px;\n  background-color: #000000;\n}\n.scroll-indicator__text[_ngcontent-%COMP%] {\n  font-family: "Roboto Mono", monospace;\n  font-size: 0.75rem;\n  text-transform: uppercase;\n  letter-spacing: 0.3em;\n  transform: rotate(90deg);\n  transform-origin: center;\n  margin: 0;\n}\n/*# sourceMappingURL=scroll-indicator.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScrollIndicatorComponent, [{
    type: Component,
    args: [{ selector: "app-scroll-indicator", standalone: true, imports: [], template: '<div class="scroll-indicator">\n  <div class="scroll-indicator__line"></div>\n  <p class="scroll-indicator__text">SCROLL</p>\n</div>\n', styles: ['/* src/app/components/atoms/scroll-indicator/scroll-indicator.scss */\n.scroll-indicator {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.scroll-indicator__line {\n  width: 1px;\n  height: 96px;\n  background-color: #000000;\n}\n.scroll-indicator__text {\n  font-family: "Roboto Mono", monospace;\n  font-size: 0.75rem;\n  text-transform: uppercase;\n  letter-spacing: 0.3em;\n  transform: rotate(90deg);\n  transform-origin: center;\n  margin: 0;\n}\n/*# sourceMappingURL=scroll-indicator.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScrollIndicatorComponent, { className: "ScrollIndicatorComponent", filePath: "src/app/components/atoms/scroll-indicator/scroll-indicator.ts", lineNumber: 10 });
})();

// src/app/components/atoms/decorative-square/decorative-square.ts
var _c04 = (a0, a1) => [a0, a1];
var DecorativeSquareComponent = class _DecorativeSquareComponent {
  variant = "solid-accent";
  size = "sm";
  static \u0275fac = function DecorativeSquareComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DecorativeSquareComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DecorativeSquareComponent, selectors: [["app-decorative-square"]], inputs: { variant: "variant", size: "size" }, decls: 1, vars: 4, consts: [[1, "decorative-square", 3, "ngClass"]], template: function DecorativeSquareComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(1, _c04, "decorative-square--" + ctx.variant, "decorative-square--" + ctx.size));
    }
  }, dependencies: [NgClass], styles: ["\n.decorative-square[_ngcontent-%COMP%] {\n  display: block;\n  flex-shrink: 0;\n}\n.decorative-square--sm[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n}\n.decorative-square--md[_ngcontent-%COMP%] {\n  width: 96px;\n  height: 96px;\n}\n.decorative-square--lg[_ngcontent-%COMP%] {\n  width: 128px;\n  height: 128px;\n}\n.decorative-square--solid-accent[_ngcontent-%COMP%] {\n  background-color: #FF0033;\n}\n.decorative-square--solid-cyan[_ngcontent-%COMP%] {\n  background-color: #00FFFF;\n}\n.decorative-square--solid-black[_ngcontent-%COMP%] {\n  background-color: #000000;\n}\n.decorative-square--outline-cyan[_ngcontent-%COMP%] {\n  background-color: transparent;\n  border: 8px solid #00FFFF;\n}\n/*# sourceMappingURL=decorative-square.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DecorativeSquareComponent, [{
    type: Component,
    args: [{ selector: "app-decorative-square", standalone: true, imports: [NgClass], template: `<div
  class="decorative-square"
  [ngClass]="[
    'decorative-square--' + variant,
    'decorative-square--' + size
  ]"
></div>
`, styles: ["/* src/app/components/atoms/decorative-square/decorative-square.scss */\n.decorative-square {\n  display: block;\n  flex-shrink: 0;\n}\n.decorative-square--sm {\n  width: 64px;\n  height: 64px;\n}\n.decorative-square--md {\n  width: 96px;\n  height: 96px;\n}\n.decorative-square--lg {\n  width: 128px;\n  height: 128px;\n}\n.decorative-square--solid-accent {\n  background-color: #FF0033;\n}\n.decorative-square--solid-cyan {\n  background-color: #00FFFF;\n}\n.decorative-square--solid-black {\n  background-color: #000000;\n}\n.decorative-square--outline-cyan {\n  background-color: transparent;\n  border: 8px solid #00FFFF;\n}\n/*# sourceMappingURL=decorative-square.css.map */\n"] }]
  }], null, { variant: [{
    type: Input
  }], size: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DecorativeSquareComponent, { className: "DecorativeSquareComponent", filePath: "src/app/components/atoms/decorative-square/decorative-square.ts", lineNumber: 11 });
})();

// src/app/components/organisms/hero-section/hero-section.ts
var HeroSectionComponent = class _HeroSectionComponent {
  scrollY = 0;
  onScroll() {
    this.scrollY = window.scrollY;
  }
  get parallaxTransform() {
    return `translateY(${this.scrollY * 0.5}px)`;
  }
  static \u0275fac = function HeroSectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeroSectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeroSectionComponent, selectors: [["app-hero-section"]], hostBindings: function HeroSectionComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("scroll", function HeroSectionComponent_scroll_HostBindingHandler() {
        return ctx.onScroll();
      }, \u0275\u0275resolveWindow);
    }
  }, decls: 15, vars: 2, consts: [[1, "hero-section"], [1, "hero-section__content"], [1, "hero-section__title"], [1, "hero-section__title-accent"], [1, "hero-section__subtitle"], [1, "hero-section__scroll-indicator"], [1, "hero-section__ornament", "hero-section__ornament--tl"], ["variant", "solid-accent", "size", "sm"], [1, "hero-section__ornament", "hero-section__ornament--br"], ["variant", "outline-cyan", "size", "md"]], template: function HeroSectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
      \u0275\u0275text(3, " CREATIVE ");
      \u0275\u0275element(4, "br");
      \u0275\u0275elementStart(5, "span", 3);
      \u0275\u0275text(6, "STUDIO");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "p", 4);
      \u0275\u0275text(8, " EXPERIMENTAL DESIGN \xD7 URBAN AESTHETICS ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 5);
      \u0275\u0275element(10, "app-scroll-indicator");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 6);
      \u0275\u0275element(12, "app-decorative-square", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 8);
      \u0275\u0275element(14, "app-decorative-square", 9);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275styleProp("transform", ctx.parallaxTransform);
    }
  }, dependencies: [ScrollIndicatorComponent, DecorativeSquareComponent], styles: ['\n.hero-section[_ngcontent-%COMP%] {\n  position: relative;\n  height: 100vh;\n  background-color: #ffffff;\n  border-bottom: 8px solid #FF0033;\n  overflow: hidden;\n  z-index: 10;\n}\n.hero-section__content[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 2rem;\n}\n.hero-section__title[_ngcontent-%COMP%] {\n  font-family: "Black Ops One", cursive;\n  font-size: 12vw;\n  line-height: 0.85;\n  letter-spacing: -0.05em;\n  text-transform: uppercase;\n  margin: 0 0 2rem;\n  color: #000000;\n}\n@media (min-width: 768px) {\n  .hero-section__title[_ngcontent-%COMP%] {\n    font-size: 15vw;\n  }\n}\n.hero-section__title-accent[_ngcontent-%COMP%] {\n  color: #FF0033;\n}\n.hero-section__subtitle[_ngcontent-%COMP%] {\n  font-family: "Roboto Mono", monospace;\n  font-size: 1.125rem;\n  text-transform: uppercase;\n  letter-spacing: 0.3em;\n  margin: 0;\n  color: #000000;\n}\n@media (min-width: 768px) {\n  .hero-section__subtitle[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n}\n.hero-section__scroll-indicator[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 3rem;\n  left: 50%;\n  transform: translateX(-50%);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.hero-section__ornament[_ngcontent-%COMP%] {\n  position: absolute;\n}\n.hero-section__ornament--tl[_ngcontent-%COMP%] {\n  top: 2rem;\n  left: 2rem;\n}\n.hero-section__ornament--br[_ngcontent-%COMP%] {\n  bottom: 2rem;\n  right: 2rem;\n}\n/*# sourceMappingURL=hero-section.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeroSectionComponent, [{
    type: Component,
    args: [{ selector: "app-hero-section", standalone: true, imports: [ScrollIndicatorComponent, DecorativeSquareComponent], template: '<section class="hero-section">\n  <!-- Contenido central con parallax -->\n  <div class="hero-section__content" [style.transform]="parallaxTransform">\n    <h1 class="hero-section__title">\n      CREATIVE\n      <br />\n      <span class="hero-section__title-accent">STUDIO</span>\n    </h1>\n    <p class="hero-section__subtitle">\n      EXPERIMENTAL DESIGN \xD7 URBAN AESTHETICS\n    </p>\n  </div>\n\n  <!-- Scroll indicator -->\n  <div class="hero-section__scroll-indicator">\n    <app-scroll-indicator />\n  </div>\n\n  <!-- Ornamentos esquinas -->\n  <div class="hero-section__ornament hero-section__ornament--tl">\n    <app-decorative-square variant="solid-accent" size="sm" />\n  </div>\n  <div class="hero-section__ornament hero-section__ornament--br">\n    <app-decorative-square variant="outline-cyan" size="md" />\n  </div>\n</section>\n', styles: ['/* src/app/components/organisms/hero-section/hero-section.scss */\n.hero-section {\n  position: relative;\n  height: 100vh;\n  background-color: #ffffff;\n  border-bottom: 8px solid #FF0033;\n  overflow: hidden;\n  z-index: 10;\n}\n.hero-section__content {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 2rem;\n}\n.hero-section__title {\n  font-family: "Black Ops One", cursive;\n  font-size: 12vw;\n  line-height: 0.85;\n  letter-spacing: -0.05em;\n  text-transform: uppercase;\n  margin: 0 0 2rem;\n  color: #000000;\n}\n@media (min-width: 768px) {\n  .hero-section__title {\n    font-size: 15vw;\n  }\n}\n.hero-section__title-accent {\n  color: #FF0033;\n}\n.hero-section__subtitle {\n  font-family: "Roboto Mono", monospace;\n  font-size: 1.125rem;\n  text-transform: uppercase;\n  letter-spacing: 0.3em;\n  margin: 0;\n  color: #000000;\n}\n@media (min-width: 768px) {\n  .hero-section__subtitle {\n    font-size: 1.5rem;\n  }\n}\n.hero-section__scroll-indicator {\n  position: absolute;\n  bottom: 3rem;\n  left: 50%;\n  transform: translateX(-50%);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.hero-section__ornament {\n  position: absolute;\n}\n.hero-section__ornament--tl {\n  top: 2rem;\n  left: 2rem;\n}\n.hero-section__ornament--br {\n  bottom: 2rem;\n  right: 2rem;\n}\n/*# sourceMappingURL=hero-section.css.map */\n'] }]
  }], null, { onScroll: [{
    type: HostListener,
    args: ["window:scroll"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeroSectionComponent, { className: "HeroSectionComponent", filePath: "src/app/components/organisms/hero-section/hero-section.ts", lineNumber: 12 });
})();

// src/app/components/atoms/section-label/section-label.ts
var SectionLabelComponent = class _SectionLabelComponent {
  text = "";
  color = "default";
  static \u0275fac = function SectionLabelComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SectionLabelComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SectionLabelComponent, selectors: [["app-section-label"]], inputs: { text: "text", color: "color" }, decls: 2, vars: 2, consts: [[1, "section-label", 3, "ngClass"]], template: function SectionLabelComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p", 0);
      \u0275\u0275text(1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("ngClass", "section-label--" + ctx.color);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.text, "\n");
    }
  }, dependencies: [NgClass], styles: ['\n.section-label[_ngcontent-%COMP%] {\n  font-family: "Roboto Mono", monospace;\n  font-size: 0.75rem;\n  text-transform: uppercase;\n  letter-spacing: 0.3em;\n  margin: 0;\n}\n.section-label--default[_ngcontent-%COMP%] {\n  color: #000000;\n}\n.section-label--cyan[_ngcontent-%COMP%] {\n  color: #00FFFF;\n}\n.section-label--white[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n/*# sourceMappingURL=section-label.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SectionLabelComponent, [{
    type: Component,
    args: [{ selector: "app-section-label", standalone: true, imports: [NgClass], template: `<p class="section-label" [ngClass]="'section-label--' + color">
  {{ text }}
</p>
`, styles: ['/* src/app/components/atoms/section-label/section-label.scss */\n.section-label {\n  font-family: "Roboto Mono", monospace;\n  font-size: 0.75rem;\n  text-transform: uppercase;\n  letter-spacing: 0.3em;\n  margin: 0;\n}\n.section-label--default {\n  color: #000000;\n}\n.section-label--cyan {\n  color: #00FFFF;\n}\n.section-label--white {\n  color: #ffffff;\n}\n/*# sourceMappingURL=section-label.css.map */\n'] }]
  }], null, { text: [{
    type: Input
  }], color: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SectionLabelComponent, { className: "SectionLabelComponent", filePath: "src/app/components/atoms/section-label/section-label.ts", lineNumber: 11 });
})();

// src/app/components/molecules/gallery-card/gallery-card.ts
var _c05 = (a0) => ({ "gallery-card__image--hovered": a0 });
var _c12 = (a0) => ({ "gallery-card__overlay--visible": a0 });
var _c2 = (a0) => ({ "gallery-card__content--visible": a0 });
function GalleryCardComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 12)(1, "div", 13);
  }
}
var GalleryCardComponent = class _GalleryCardComponent {
  item;
  isHovered = false;
  onHover(state) {
    this.isHovered = state;
  }
  static \u0275fac = function GalleryCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GalleryCardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GalleryCardComponent, selectors: [["app-gallery-card"]], inputs: { item: "item" }, decls: 16, vars: 15, consts: [[1, "gallery-card", "magnetic", 3, "mouseenter", "mouseleave", "ngClass"], [1, "gallery-card__image", 3, "ngClass", "src", "alt"], [1, "gallery-card__overlay", 3, "ngClass"], [1, "gallery-card__content", 3, "ngClass"], [1, "gallery-card__meta"], [1, "gallery-card__accent-bar"], [1, "gallery-card__info"], ["color", "cyan", 3, "text"], [1, "gallery-card__title"], [1, "gallery-card__footer"], [1, "gallery-card__cta"], [1, "gallery-card__arrow"], [1, "gallery-card__corner", "gallery-card__corner--tr"], [1, "gallery-card__corner", "gallery-card__corner--bl"]], template: function GalleryCardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275listener("mouseenter", function GalleryCardComponent_Template_div_mouseenter_0_listener() {
        return ctx.onHover(true);
      })("mouseleave", function GalleryCardComponent_Template_div_mouseleave_0_listener() {
        return ctx.onHover(false);
      });
      \u0275\u0275element(1, "img", 1)(2, "div", 2);
      \u0275\u0275elementStart(3, "div", 3)(4, "div", 4);
      \u0275\u0275element(5, "div", 5);
      \u0275\u0275elementStart(6, "div", 6);
      \u0275\u0275element(7, "app-section-label", 7);
      \u0275\u0275elementStart(8, "h3", 8);
      \u0275\u0275text(9);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "div", 9)(11, "p", 10);
      \u0275\u0275text(12, "VIEW PROJECT");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 11);
      \u0275\u0275text(14, "\u2192");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(15, GalleryCardComponent_Conditional_15_Template, 2, 0);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("ngClass", "gallery-card--" + ctx.item.size);
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(9, _c05, ctx.isHovered))("src", ctx.item.image, \u0275\u0275sanitizeUrl)("alt", ctx.item.title);
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(11, _c12, ctx.isHovered));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(13, _c2, ctx.isHovered));
      \u0275\u0275advance(4);
      \u0275\u0275property("text", ctx.item.category);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.item.title);
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.isHovered ? 15 : -1);
    }
  }, dependencies: [NgClass, SectionLabelComponent], styles: ['\n@keyframes _ngcontent-%COMP%_slideIn {\n  from {\n    opacity: 0;\n    transform: translateY(40px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(60px) rotate(-2deg);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) rotate(0deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    opacity: 0.5;\n  }\n  50% {\n    opacity: 1;\n  }\n}\n[_nghost-%COMP%] {\n  animation: _ngcontent-%COMP%_slideUp 0.6s ease-out both;\n}\n.gallery-card[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  border: 8px solid #000000;\n  background-color: #000000;\n  transition: box-shadow 500ms ease;\n}\n.gallery-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 20px 20px 0 0 #FF0033;\n}\n.gallery-card--xlarge[_ngcontent-%COMP%] {\n  aspect-ratio: 1;\n}\n@media (min-width: 768px) {\n  .gallery-card--xlarge[_ngcontent-%COMP%] {\n    grid-column: span 2;\n    grid-row: span 2;\n  }\n}\n.gallery-card--large[_ngcontent-%COMP%] {\n  aspect-ratio: 16/9;\n}\n@media (min-width: 768px) {\n  .gallery-card--large[_ngcontent-%COMP%] {\n    grid-column: span 2;\n  }\n}\n.gallery-card--medium[_ngcontent-%COMP%] {\n  aspect-ratio: 4/5;\n}\n.gallery-card--small[_ngcontent-%COMP%] {\n  aspect-ratio: 1;\n}\n.gallery-card__image[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 500ms ease, filter 500ms ease;\n  display: block;\n}\n.gallery-card__image--hovered[_ngcontent-%COMP%] {\n  transform: scale(1.1);\n  filter: blur(4px);\n}\n.gallery-card__overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      135deg,\n      #FF0033,\n      transparent,\n      #00FFFF);\n  mix-blend-mode: multiply;\n  opacity: 0;\n  transition: opacity 500ms ease;\n}\n.gallery-card__overlay--visible[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.gallery-card__content[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n  padding: 2rem;\n  transition: opacity 500ms ease, transform 500ms ease;\n  opacity: 0;\n  transform: translateY(2rem);\n}\n.gallery-card__content--visible[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: translateY(0);\n}\n.gallery-card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.gallery-card__accent-bar[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 64px;\n  background-color: #FF0033;\n  flex-shrink: 0;\n}\n.gallery-card__info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.gallery-card__title[_ngcontent-%COMP%] {\n  font-family: "Black Ops One", cursive;\n  font-size: clamp(1.5rem, 3vw, 2.5rem);\n  text-transform: uppercase;\n  letter-spacing: -0.02em;\n  color: #ffffff;\n  margin: 0;\n  line-height: 1;\n}\n.gallery-card__footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-top: 4px solid #FF0033;\n  padding-top: 1rem;\n}\n.gallery-card__cta[_ngcontent-%COMP%] {\n  font-family: "Roboto Mono", monospace;\n  font-size: 0.75rem;\n  text-transform: uppercase;\n  letter-spacing: 0.2em;\n  color: #ffffff;\n  margin: 0;\n}\n.gallery-card__arrow[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #ffffff;\n  font-size: 1.5rem;\n}\n.gallery-card__corner[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 64px;\n  height: 64px;\n  animation: _ngcontent-%COMP%_pulse 1s ease-in-out infinite;\n}\n.gallery-card__corner--tr[_ngcontent-%COMP%] {\n  top: 0;\n  right: 0;\n  background-color: #FF0033;\n}\n.gallery-card__corner--bl[_ngcontent-%COMP%] {\n  bottom: 0;\n  left: 0;\n  background-color: #00FFFF;\n  animation-delay: 0.2s;\n}\n/*# sourceMappingURL=gallery-card.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GalleryCardComponent, [{
    type: Component,
    args: [{ selector: "app-gallery-card", standalone: true, imports: [NgClass, SectionLabelComponent], template: `<div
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
      <div class="gallery-card__arrow">\u2192</div>
    </div>
  </div>

  <!-- Destellos de esquina (hover) -->
  @if (isHovered) {
    <div class="gallery-card__corner gallery-card__corner--tr"></div>
    <div class="gallery-card__corner gallery-card__corner--bl"></div>
  }
</div>
`, styles: ['/* src/app/components/molecules/gallery-card/gallery-card.scss */\n@keyframes slideIn {\n  from {\n    opacity: 0;\n    transform: translateY(40px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(60px) rotate(-2deg);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) rotate(0deg);\n  }\n}\n@keyframes pulse {\n  0%, 100% {\n    opacity: 0.5;\n  }\n  50% {\n    opacity: 1;\n  }\n}\n:host {\n  animation: slideUp 0.6s ease-out both;\n}\n.gallery-card {\n  position: relative;\n  overflow: hidden;\n  border: 8px solid #000000;\n  background-color: #000000;\n  transition: box-shadow 500ms ease;\n}\n.gallery-card:hover {\n  box-shadow: 20px 20px 0 0 #FF0033;\n}\n.gallery-card--xlarge {\n  aspect-ratio: 1;\n}\n@media (min-width: 768px) {\n  .gallery-card--xlarge {\n    grid-column: span 2;\n    grid-row: span 2;\n  }\n}\n.gallery-card--large {\n  aspect-ratio: 16/9;\n}\n@media (min-width: 768px) {\n  .gallery-card--large {\n    grid-column: span 2;\n  }\n}\n.gallery-card--medium {\n  aspect-ratio: 4/5;\n}\n.gallery-card--small {\n  aspect-ratio: 1;\n}\n.gallery-card__image {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 500ms ease, filter 500ms ease;\n  display: block;\n}\n.gallery-card__image--hovered {\n  transform: scale(1.1);\n  filter: blur(4px);\n}\n.gallery-card__overlay {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      135deg,\n      #FF0033,\n      transparent,\n      #00FFFF);\n  mix-blend-mode: multiply;\n  opacity: 0;\n  transition: opacity 500ms ease;\n}\n.gallery-card__overlay--visible {\n  opacity: 0.6;\n}\n.gallery-card__content {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n  padding: 2rem;\n  transition: opacity 500ms ease, transform 500ms ease;\n  opacity: 0;\n  transform: translateY(2rem);\n}\n.gallery-card__content--visible {\n  opacity: 1;\n  transform: translateY(0);\n}\n.gallery-card__meta {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.gallery-card__accent-bar {\n  width: 8px;\n  height: 64px;\n  background-color: #FF0033;\n  flex-shrink: 0;\n}\n.gallery-card__info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.gallery-card__title {\n  font-family: "Black Ops One", cursive;\n  font-size: clamp(1.5rem, 3vw, 2.5rem);\n  text-transform: uppercase;\n  letter-spacing: -0.02em;\n  color: #ffffff;\n  margin: 0;\n  line-height: 1;\n}\n.gallery-card__footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-top: 4px solid #FF0033;\n  padding-top: 1rem;\n}\n.gallery-card__cta {\n  font-family: "Roboto Mono", monospace;\n  font-size: 0.75rem;\n  text-transform: uppercase;\n  letter-spacing: 0.2em;\n  color: #ffffff;\n  margin: 0;\n}\n.gallery-card__arrow {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #ffffff;\n  font-size: 1.5rem;\n}\n.gallery-card__corner {\n  position: absolute;\n  width: 64px;\n  height: 64px;\n  animation: pulse 1s ease-in-out infinite;\n}\n.gallery-card__corner--tr {\n  top: 0;\n  right: 0;\n  background-color: #FF0033;\n}\n.gallery-card__corner--bl {\n  bottom: 0;\n  left: 0;\n  background-color: #00FFFF;\n  animation-delay: 0.2s;\n}\n/*# sourceMappingURL=gallery-card.css.map */\n'] }]
  }], null, { item: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GalleryCardComponent, { className: "GalleryCardComponent", filePath: "src/app/components/molecules/gallery-card/gallery-card.ts", lineNumber: 20 });
})();

// src/app/components/organisms/gallery-section/gallery-section.ts
var _forTrack0 = ($index, $item) => $item.id;
function GallerySectionComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-gallery-card", 7);
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const \u0275$index_17_r2 = ctx.$index;
    \u0275\u0275styleProp("animation-delay", \u0275$index_17_r2 * 0.1 + "s");
    \u0275\u0275property("item", item_r1);
  }
}
var GALLERY_ITEMS = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1542327534-59a1fe8daf73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    title: "SUPREME CULTURE",
    category: "FASHION",
    size: "xlarge"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1585843736857-bd7438e55c67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    title: "SNEAKER OBSESSION",
    category: "FOOTWEAR",
    size: "medium"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1551556069-fc1286052053?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    title: "STREET ESSENCE",
    category: "LIFESTYLE",
    size: "large"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1451522977452-041601b22181?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    title: "URBAN SILHOUETTE",
    category: "ARCHITECTURE",
    size: "small"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1590330297626-d7aff25a0431?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    title: "CONCRETE DREAMS",
    category: "EDITORIAL",
    size: "large"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1771446489790-0c57c77d3fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    title: "COLORWAY",
    category: "DETAIL",
    size: "medium"
  }
];
var GallerySectionComponent = class _GallerySectionComponent {
  galleryItems = GALLERY_ITEMS;
  static \u0275fac = function GallerySectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GallerySectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GallerySectionComponent, selectors: [["app-gallery-section"]], decls: 11, vars: 0, consts: [["id", "work", 1, "gallery-section"], [1, "gallery-section__container"], [1, "gallery-section__header"], [1, "gallery-section__title"], [1, "gallery-section__title-accent"], [1, "gallery-section__grid"], [3, "item", "animation-delay"], [3, "item"]], template: function GallerySectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h2", 3);
      \u0275\u0275text(4, " SELECTED ");
      \u0275\u0275element(5, "br");
      \u0275\u0275elementStart(6, "span", 4);
      \u0275\u0275text(7, "WORKS");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(8, "div", 5);
      \u0275\u0275repeaterCreate(9, GallerySectionComponent_For_10_Template, 1, 3, "app-gallery-card", 6, _forTrack0);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275repeater(ctx.galleryItems);
    }
  }, dependencies: [GalleryCardComponent], styles: ['\n.gallery-section[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 100vh;\n  background-color: #ffffff;\n  z-index: 10;\n  padding: 8rem 2rem;\n}\n@media (min-width: 768px) {\n  .gallery-section[_ngcontent-%COMP%] {\n    padding: 8rem 4rem;\n  }\n}\n.gallery-section__container[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.gallery-section__header[_ngcontent-%COMP%] {\n  margin-bottom: 6rem;\n  border-bottom: 8px solid #FF0033;\n  padding-bottom: 3rem;\n}\n.gallery-section__title[_ngcontent-%COMP%] {\n  font-family: "Black Ops One", cursive;\n  font-size: 8vw;\n  line-height: 1;\n  letter-spacing: -0.05em;\n  text-transform: uppercase;\n  margin: 0;\n  color: #000000;\n}\n@media (min-width: 768px) {\n  .gallery-section__title[_ngcontent-%COMP%] {\n    font-size: 12vw;\n  }\n}\n.gallery-section__title-accent[_ngcontent-%COMP%] {\n  color: #FF0033;\n}\n.gallery-section__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 2rem;\n}\n@media (min-width: 768px) {\n  .gallery-section__grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n/*# sourceMappingURL=gallery-section.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GallerySectionComponent, [{
    type: Component,
    args: [{ selector: "app-gallery-section", standalone: true, imports: [GalleryCardComponent], template: `<section id="work" class="gallery-section">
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
        />
      }
    </div>

  </div>
</section>
`, styles: ['/* src/app/components/organisms/gallery-section/gallery-section.scss */\n.gallery-section {\n  position: relative;\n  min-height: 100vh;\n  background-color: #ffffff;\n  z-index: 10;\n  padding: 8rem 2rem;\n}\n@media (min-width: 768px) {\n  .gallery-section {\n    padding: 8rem 4rem;\n  }\n}\n.gallery-section__container {\n  max-width: 1800px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.gallery-section__header {\n  margin-bottom: 6rem;\n  border-bottom: 8px solid #FF0033;\n  padding-bottom: 3rem;\n}\n.gallery-section__title {\n  font-family: "Black Ops One", cursive;\n  font-size: 8vw;\n  line-height: 1;\n  letter-spacing: -0.05em;\n  text-transform: uppercase;\n  margin: 0;\n  color: #000000;\n}\n@media (min-width: 768px) {\n  .gallery-section__title {\n    font-size: 12vw;\n  }\n}\n.gallery-section__title-accent {\n  color: #FF0033;\n}\n.gallery-section__grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 2rem;\n}\n@media (min-width: 768px) {\n  .gallery-section__grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n/*# sourceMappingURL=gallery-section.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GallerySectionComponent, { className: "GallerySectionComponent", filePath: "src/app/components/organisms/gallery-section/gallery-section.ts", lineNumber: 56 });
})();

// src/app/components/molecules/expertise-card/expertise-card.ts
var ExpertiseCardComponent = class _ExpertiseCardComponent {
  label = "";
  title = "";
  description = "";
  static \u0275fac = function ExpertiseCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ExpertiseCardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExpertiseCardComponent, selectors: [["app-expertise-card"]], inputs: { label: "label", title: "title", description: "description" }, decls: 6, vars: 3, consts: [[1, "expertise-card", "magnetic"], ["color", "white", 3, "text"], [1, "expertise-card__title"], [1, "expertise-card__description"]], template: function ExpertiseCardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-section-label", 1);
      \u0275\u0275elementStart(2, "h3", 2);
      \u0275\u0275text(3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 3);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("text", ctx.label);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.title);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.description);
    }
  }, dependencies: [SectionLabelComponent], styles: ['\n.expertise-card[_ngcontent-%COMP%] {\n  border: 8px solid #ffffff;\n  padding: 3rem;\n  transition:\n    background-color 300ms ease,\n    border-color 300ms ease,\n    color 300ms ease;\n}\n.expertise-card[_ngcontent-%COMP%]:hover {\n  background-color: #00FFFF;\n  border-color: #00FFFF;\n  color: #000000;\n}\n.expertise-card[_ngcontent-%COMP%]:hover   .expertise-card__title[_ngcontent-%COMP%], \n.expertise-card[_ngcontent-%COMP%]:hover   .expertise-card__description[_ngcontent-%COMP%] {\n  color: #000000;\n}\n.expertise-card[_ngcontent-%COMP%]:hover     .section-label {\n  color: #000000;\n}\n.expertise-card__title[_ngcontent-%COMP%] {\n  font-family: "Black Ops One", cursive;\n  font-size: 2.25rem;\n  text-transform: uppercase;\n  letter-spacing: -0.02em;\n  color: #ffffff;\n  margin: 1.5rem 0;\n  line-height: 1;\n  transition: color 300ms ease;\n}\n.expertise-card__description[_ngcontent-%COMP%] {\n  font-family: "Roboto Mono", monospace;\n  text-transform: uppercase;\n  color: #ffffff;\n  margin: 0;\n  transition: color 300ms ease;\n}\n/*# sourceMappingURL=expertise-card.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpertiseCardComponent, [{
    type: Component,
    args: [{ selector: "app-expertise-card", standalone: true, imports: [SectionLabelComponent], template: '<div class="expertise-card magnetic">\n  <app-section-label [text]="label" color="white" />\n  <h3 class="expertise-card__title">{{ title }}</h3>\n  <p class="expertise-card__description">{{ description }}</p>\n</div>\n', styles: ['/* src/app/components/molecules/expertise-card/expertise-card.scss */\n.expertise-card {\n  border: 8px solid #ffffff;\n  padding: 3rem;\n  transition:\n    background-color 300ms ease,\n    border-color 300ms ease,\n    color 300ms ease;\n}\n.expertise-card:hover {\n  background-color: #00FFFF;\n  border-color: #00FFFF;\n  color: #000000;\n}\n.expertise-card:hover .expertise-card__title,\n.expertise-card:hover .expertise-card__description {\n  color: #000000;\n}\n.expertise-card:hover ::ng-deep .section-label {\n  color: #000000;\n}\n.expertise-card__title {\n  font-family: "Black Ops One", cursive;\n  font-size: 2.25rem;\n  text-transform: uppercase;\n  letter-spacing: -0.02em;\n  color: #ffffff;\n  margin: 1.5rem 0;\n  line-height: 1;\n  transition: color 300ms ease;\n}\n.expertise-card__description {\n  font-family: "Roboto Mono", monospace;\n  text-transform: uppercase;\n  color: #ffffff;\n  margin: 0;\n  transition: color 300ms ease;\n}\n/*# sourceMappingURL=expertise-card.css.map */\n'] }]
  }], null, { label: [{
    type: Input
  }], title: [{
    type: Input
  }], description: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExpertiseCardComponent, { className: "ExpertiseCardComponent", filePath: "src/app/components/molecules/expertise-card/expertise-card.ts", lineNumber: 11 });
})();

// src/app/components/organisms/about-section/about-section.ts
var AboutSectionComponent = class _AboutSectionComponent {
  static \u0275fac = function AboutSectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AboutSectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AboutSectionComponent, selectors: [["app-about-section"]], decls: 18, vars: 0, consts: [["id", "about", 1, "about-section"], [1, "about-section__container"], [1, "about-section__grid"], [1, "about-section__left"], [1, "about-section__title"], [1, "about-section__title-accent"], [1, "about-section__body"], [1, "about-section__text"], [1, "about-section__right"], ["label", "EXPERTISE", "title", "DESIGN", "description", "BRAND IDENTITY / WEB DESIGN / UI/UX / MOTION GRAPHICS"], ["label", "EXPERTISE", "title", "DEVELOPMENT", "description", "FRONTEND / CREATIVE CODING / EXPERIMENTAL INTERACTIONS"], ["label", "EXPERTISE", "title", "STRATEGY", "description", "CREATIVE DIRECTION / BRAND POSITIONING / DIGITAL EXPERIENCES"]], template: function AboutSectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h2", 4);
      \u0275\u0275text(5, " ABOUT ");
      \u0275\u0275element(6, "br");
      \u0275\u0275elementStart(7, "span", 5);
      \u0275\u0275text(8, "STUDIO");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "p", 7);
      \u0275\u0275text(11, " WE ARE A CREATIVE COLLECTIVE PUSHING THE BOUNDARIES OF DIGITAL DESIGN. OUR WORK LIVES AT THE INTERSECTION OF BRUTALISM, STREET CULTURE, AND EXPERIMENTAL WEB EXPERIENCES. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "p", 7);
      \u0275\u0275text(13, " DRIVEN BY RAW ENERGY, BOLD AESTHETICS, AND UNCONVENTIONAL THINKING, WE CREATE HIGH-IMPACT VISUAL EXPERIENCES THAT CHALLENGE THE STATUS QUO. ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "div", 8);
      \u0275\u0275element(15, "app-expertise-card", 9)(16, "app-expertise-card", 10)(17, "app-expertise-card", 11);
      \u0275\u0275elementEnd()()()();
    }
  }, dependencies: [ExpertiseCardComponent], styles: ['\n.about-section[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 100vh;\n  background-color: #000000;\n  color: #ffffff;\n  border-top: 8px solid #00FFFF;\n  border-bottom: 8px solid #00FFFF;\n  z-index: 10;\n  padding: 8rem 2rem;\n}\n@media (min-width: 768px) {\n  .about-section[_ngcontent-%COMP%] {\n    padding: 8rem 4rem;\n  }\n}\n.about-section__container[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.about-section__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 6rem;\n}\n@media (min-width: 1024px) {\n  .about-section__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n.about-section__title[_ngcontent-%COMP%] {\n  font-family: "Black Ops One", cursive;\n  font-size: 10vw;\n  line-height: 1;\n  letter-spacing: -0.05em;\n  text-transform: uppercase;\n  margin: 0 0 3rem;\n  color: #ffffff;\n}\n@media (min-width: 768px) {\n  .about-section__title[_ngcontent-%COMP%] {\n    font-size: 8vw;\n  }\n}\n@media (min-width: 1024px) {\n  .about-section__title[_ngcontent-%COMP%] {\n    font-size: 6vw;\n  }\n}\n.about-section__title-accent[_ngcontent-%COMP%] {\n  color: #FF0033;\n}\n.about-section__body[_ngcontent-%COMP%] {\n  border-left: 8px solid #00FFFF;\n  padding-left: 2rem;\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n}\n.about-section__text[_ngcontent-%COMP%] {\n  font-family: "Roboto Mono", monospace;\n  font-size: 1.125rem;\n  line-height: 1.7;\n  text-transform: uppercase;\n  margin: 0;\n  color: #ffffff;\n}\n.about-section__right[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3rem;\n}\n/*# sourceMappingURL=about-section.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AboutSectionComponent, [{
    type: Component,
    args: [{ selector: "app-about-section", standalone: true, imports: [ExpertiseCardComponent], template: '<section id="about" class="about-section">\n  <div class="about-section__container">\n    <div class="about-section__grid">\n\n      <!-- Columna izquierda: texto -->\n      <div class="about-section__left">\n        <h2 class="about-section__title">\n          ABOUT\n          <br />\n          <span class="about-section__title-accent">STUDIO</span>\n        </h2>\n\n        <div class="about-section__body">\n          <p class="about-section__text">\n            WE ARE A CREATIVE COLLECTIVE PUSHING THE BOUNDARIES OF DIGITAL DESIGN.\n            OUR WORK LIVES AT THE INTERSECTION OF BRUTALISM, STREET CULTURE,\n            AND EXPERIMENTAL WEB EXPERIENCES.\n          </p>\n          <p class="about-section__text">\n            DRIVEN BY RAW ENERGY, BOLD AESTHETICS, AND UNCONVENTIONAL THINKING,\n            WE CREATE HIGH-IMPACT VISUAL EXPERIENCES THAT CHALLENGE THE STATUS QUO.\n          </p>\n        </div>\n      </div>\n\n      <!-- Columna derecha: expertise cards -->\n      <div class="about-section__right">\n        <app-expertise-card\n          label="EXPERTISE"\n          title="DESIGN"\n          description="BRAND IDENTITY / WEB DESIGN / UI/UX / MOTION GRAPHICS"\n        />\n        <app-expertise-card\n          label="EXPERTISE"\n          title="DEVELOPMENT"\n          description="FRONTEND / CREATIVE CODING / EXPERIMENTAL INTERACTIONS"\n        />\n        <app-expertise-card\n          label="EXPERTISE"\n          title="STRATEGY"\n          description="CREATIVE DIRECTION / BRAND POSITIONING / DIGITAL EXPERIENCES"\n        />\n      </div>\n\n    </div>\n  </div>\n</section>\n', styles: ['/* src/app/components/organisms/about-section/about-section.scss */\n.about-section {\n  position: relative;\n  min-height: 100vh;\n  background-color: #000000;\n  color: #ffffff;\n  border-top: 8px solid #00FFFF;\n  border-bottom: 8px solid #00FFFF;\n  z-index: 10;\n  padding: 8rem 2rem;\n}\n@media (min-width: 768px) {\n  .about-section {\n    padding: 8rem 4rem;\n  }\n}\n.about-section__container {\n  max-width: 1400px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.about-section__grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 6rem;\n}\n@media (min-width: 1024px) {\n  .about-section__grid {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n.about-section__title {\n  font-family: "Black Ops One", cursive;\n  font-size: 10vw;\n  line-height: 1;\n  letter-spacing: -0.05em;\n  text-transform: uppercase;\n  margin: 0 0 3rem;\n  color: #ffffff;\n}\n@media (min-width: 768px) {\n  .about-section__title {\n    font-size: 8vw;\n  }\n}\n@media (min-width: 1024px) {\n  .about-section__title {\n    font-size: 6vw;\n  }\n}\n.about-section__title-accent {\n  color: #FF0033;\n}\n.about-section__body {\n  border-left: 8px solid #00FFFF;\n  padding-left: 2rem;\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n}\n.about-section__text {\n  font-family: "Roboto Mono", monospace;\n  font-size: 1.125rem;\n  line-height: 1.7;\n  text-transform: uppercase;\n  margin: 0;\n  color: #ffffff;\n}\n.about-section__right {\n  display: flex;\n  flex-direction: column;\n  gap: 3rem;\n}\n/*# sourceMappingURL=about-section.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AboutSectionComponent, { className: "AboutSectionComponent", filePath: "src/app/components/organisms/about-section/about-section.ts", lineNumber: 11 });
})();

// src/app/components/molecules/contact-info-item/contact-info-item.ts
var ContactInfoItemComponent = class _ContactInfoItemComponent {
  labelText = "";
  linkText = "";
  href = "";
  static \u0275fac = function ContactInfoItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ContactInfoItemComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContactInfoItemComponent, selectors: [["app-contact-info-item"]], inputs: { labelText: "labelText", linkText: "linkText", href: "href" }, decls: 4, vars: 3, consts: [[1, "contact-info-item"], [3, "text"], [1, "contact-info-item__link", "magnetic", 3, "href"]], template: function ContactInfoItemComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-section-label", 1);
      \u0275\u0275elementStart(2, "a", 2);
      \u0275\u0275text(3);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("text", ctx.labelText);
      \u0275\u0275advance();
      \u0275\u0275property("href", ctx.href, \u0275\u0275sanitizeUrl);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.linkText, " ");
    }
  }, dependencies: [SectionLabelComponent], styles: ['\n.contact-info-item[_ngcontent-%COMP%] {\n  border-left: 8px solid #00FFFF;\n  padding-left: 2rem;\n}\n.contact-info-item__link[_ngcontent-%COMP%] {\n  display: block;\n  font-family: "Black Ops One", cursive;\n  font-size: clamp(1.5rem, 3vw, 2.25rem);\n  text-transform: uppercase;\n  text-decoration: none;\n  color: #000000;\n  margin-top: 0.5rem;\n  transition: color 300ms ease;\n}\n.contact-info-item__link[_ngcontent-%COMP%]:hover {\n  color: #FF0033;\n}\n/*# sourceMappingURL=contact-info-item.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContactInfoItemComponent, [{
    type: Component,
    args: [{ selector: "app-contact-info-item", standalone: true, imports: [SectionLabelComponent], template: '<div class="contact-info-item">\n  <app-section-label [text]="labelText" />\n  <a\n    class="contact-info-item__link magnetic"\n    [href]="href"\n  >\n    {{ linkText }}\n  </a>\n</div>\n', styles: ['/* src/app/components/molecules/contact-info-item/contact-info-item.scss */\n.contact-info-item {\n  border-left: 8px solid #00FFFF;\n  padding-left: 2rem;\n}\n.contact-info-item__link {\n  display: block;\n  font-family: "Black Ops One", cursive;\n  font-size: clamp(1.5rem, 3vw, 2.25rem);\n  text-transform: uppercase;\n  text-decoration: none;\n  color: #000000;\n  margin-top: 0.5rem;\n  transition: color 300ms ease;\n}\n.contact-info-item__link:hover {\n  color: #FF0033;\n}\n/*# sourceMappingURL=contact-info-item.css.map */\n'] }]
  }], null, { labelText: [{
    type: Input
  }], linkText: [{
    type: Input
  }], href: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContactInfoItemComponent, { className: "ContactInfoItemComponent", filePath: "src/app/components/molecules/contact-info-item/contact-info-item.ts", lineNumber: 11 });
})();

// src/app/components/atoms/color-accent-block/color-accent-block.ts
var ColorAccentBlockComponent = class _ColorAccentBlockComponent {
  static \u0275fac = function ColorAccentBlockComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ColorAccentBlockComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ColorAccentBlockComponent, selectors: [["app-color-accent-block"]], decls: 4, vars: 0, consts: [[1, "color-accent-block"], [1, "color-accent-block__item", "color-accent-block__item--black"], [1, "color-accent-block__item", "color-accent-block__item--accent"], [1, "color-accent-block__item", "color-accent-block__item--cyan"]], template: function ColorAccentBlockComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275domElement(1, "span", 1)(2, "span", 2)(3, "span", 3);
      \u0275\u0275domElementEnd();
    }
  }, styles: ["\n.color-accent-block[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2rem;\n}\n.color-accent-block__item[_ngcontent-%COMP%] {\n  display: block;\n  width: 64px;\n  height: 64px;\n}\n.color-accent-block__item--black[_ngcontent-%COMP%] {\n  background-color: #000000;\n}\n.color-accent-block__item--accent[_ngcontent-%COMP%] {\n  background-color: #FF0033;\n}\n.color-accent-block__item--cyan[_ngcontent-%COMP%] {\n  background-color: #00FFFF;\n}\n/*# sourceMappingURL=color-accent-block.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ColorAccentBlockComponent, [{
    type: Component,
    args: [{ selector: "app-color-accent-block", standalone: true, imports: [], template: '<div class="color-accent-block">\n  <span class="color-accent-block__item color-accent-block__item--black"></span>\n  <span class="color-accent-block__item color-accent-block__item--accent"></span>\n  <span class="color-accent-block__item color-accent-block__item--cyan"></span>\n</div>\n', styles: ["/* src/app/components/atoms/color-accent-block/color-accent-block.scss */\n.color-accent-block {\n  display: flex;\n  gap: 2rem;\n}\n.color-accent-block__item {\n  display: block;\n  width: 64px;\n  height: 64px;\n}\n.color-accent-block__item--black {\n  background-color: #000000;\n}\n.color-accent-block__item--accent {\n  background-color: #FF0033;\n}\n.color-accent-block__item--cyan {\n  background-color: #00FFFF;\n}\n/*# sourceMappingURL=color-accent-block.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ColorAccentBlockComponent, { className: "ColorAccentBlockComponent", filePath: "src/app/components/atoms/color-accent-block/color-accent-block.ts", lineNumber: 10 });
})();

// src/app/components/organisms/contact-section/contact-section.ts
var ContactSectionComponent = class _ContactSectionComponent {
  static \u0275fac = function ContactSectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ContactSectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContactSectionComponent, selectors: [["app-contact-section"]], decls: 26, vars: 0, consts: [["id", "contact", 1, "contact-section"], [1, "contact-section__container"], [1, "contact-section__card"], [1, "contact-section__title"], [1, "contact-section__title-accent"], [1, "contact-section__grid"], [1, "contact-section__column"], ["labelText", "EMAIL", "linkText", "HELLO@STUDIO.COM", "href", "mailto:hello@studio.com"], ["labelText", "PHONE", "linkText", "+1 234 567 890", "href", "tel:+1234567890"], [1, "contact-section__social"], ["text", "SOCIAL"], [1, "contact-section__social-links"], ["href", "#", 1, "contact-section__social-link", "magnetic"], [1, "contact-section__footer"], [1, "contact-section__copyright"]], template: function ContactSectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h2", 3);
      \u0275\u0275text(4, " LET'S ");
      \u0275\u0275element(5, "br");
      \u0275\u0275elementStart(6, "span", 4);
      \u0275\u0275text(7, "TALK");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 5)(9, "div", 6);
      \u0275\u0275element(10, "app-contact-info-item", 7)(11, "app-contact-info-item", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 6)(13, "div", 9);
      \u0275\u0275element(14, "app-section-label", 10);
      \u0275\u0275elementStart(15, "div", 11)(16, "a", 12);
      \u0275\u0275text(17, "INSTAGRAM \u2192");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "a", 12);
      \u0275\u0275text(19, "TWITTER \u2192");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "a", 12);
      \u0275\u0275text(21, "BEHANCE \u2192");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(22, "div", 13)(23, "p", 14);
      \u0275\u0275text(24, " \xA9 2026 CREATIVE STUDIO. ALL RIGHTS RESERVED. ");
      \u0275\u0275elementEnd();
      \u0275\u0275element(25, "app-color-accent-block");
      \u0275\u0275elementEnd()()()();
    }
  }, dependencies: [ContactInfoItemComponent, SectionLabelComponent, ColorAccentBlockComponent], styles: ['\n.contact-section[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 100vh;\n  background-color: #ffffff;\n  display: flex;\n  align-items: center;\n  z-index: 10;\n  padding: 8rem 2rem;\n}\n@media (min-width: 768px) {\n  .contact-section[_ngcontent-%COMP%] {\n    padding: 8rem 4rem;\n  }\n}\n.contact-section__container[_ngcontent-%COMP%] {\n  max-width: 1800px;\n  margin-left: auto;\n  margin-right: auto;\n  width: 100%;\n}\n.contact-section__card[_ngcontent-%COMP%] {\n  border: 8px solid #FF0033;\n  padding: 3rem;\n}\n@media (min-width: 768px) {\n  .contact-section__card[_ngcontent-%COMP%] {\n    padding: 6rem;\n  }\n}\n.contact-section__title[_ngcontent-%COMP%] {\n  font-family: "Black Ops One", cursive;\n  font-size: 10vw;\n  line-height: 1;\n  letter-spacing: -0.05em;\n  text-transform: uppercase;\n  margin: 0 0 3rem;\n  color: #000000;\n}\n@media (min-width: 768px) {\n  .contact-section__title[_ngcontent-%COMP%] {\n    font-size: 12vw;\n  }\n}\n.contact-section__title-accent[_ngcontent-%COMP%] {\n  color: #FF0033;\n}\n.contact-section__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 4rem;\n  margin-top: 4rem;\n}\n@media (min-width: 768px) {\n  .contact-section__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n.contact-section__column[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n}\n.contact-section__social[_ngcontent-%COMP%] {\n  border-left: 8px solid #00FFFF;\n  padding-left: 2rem;\n}\n.contact-section__social-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  margin-top: 1rem;\n}\n.contact-section__social-link[_ngcontent-%COMP%] {\n  font-family: "Black Ops One", cursive;\n  font-size: 1.5rem;\n  text-transform: uppercase;\n  text-decoration: none;\n  color: #000000;\n  display: block;\n  transition: color 300ms ease;\n}\n.contact-section__social-link[_ngcontent-%COMP%]:hover {\n  color: #FF0033;\n}\n.contact-section__footer[_ngcontent-%COMP%] {\n  margin-top: 6rem;\n  padding-top: 3rem;\n  border-top: 8px solid #00FFFF;\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n  align-items: flex-start;\n}\n@media (min-width: 768px) {\n  .contact-section__footer[_ngcontent-%COMP%] {\n    flex-direction: row;\n    justify-content: space-between;\n    align-items: center;\n  }\n}\n.contact-section__copyright[_ngcontent-%COMP%] {\n  font-family: "Roboto Mono", monospace;\n  text-transform: uppercase;\n  letter-spacing: 0.2em;\n  margin: 0;\n  color: #000000;\n}\n/*# sourceMappingURL=contact-section.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContactSectionComponent, [{
    type: Component,
    args: [{ selector: "app-contact-section", standalone: true, imports: [ContactInfoItemComponent, SectionLabelComponent, ColorAccentBlockComponent], template: `<section id="contact" class="contact-section">
  <div class="contact-section__container">
    <div class="contact-section__card">

      <!-- T\xEDtulo jumbo -->
      <h2 class="contact-section__title">
        LET'S
        <br />
        <span class="contact-section__title-accent">TALK</span>
      </h2>

      <!-- Grid de 2 columnas -->
      <div class="contact-section__grid">

        <!-- Columna izquierda: email y tel\xE9fono -->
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
              <a href="#" class="contact-section__social-link magnetic">INSTAGRAM \u2192</a>
              <a href="#" class="contact-section__social-link magnetic">TWITTER \u2192</a>
              <a href="#" class="contact-section__social-link magnetic">BEHANCE \u2192</a>
            </div>
          </div>
        </div>

      </div>

      <!-- Footer con copyright y bloques decorativos -->
      <div class="contact-section__footer">
        <p class="contact-section__copyright">
          \xA9 2026 CREATIVE STUDIO. ALL RIGHTS RESERVED.
        </p>
        <app-color-accent-block />
      </div>

    </div>
  </div>
</section>
`, styles: ['/* src/app/components/organisms/contact-section/contact-section.scss */\n.contact-section {\n  position: relative;\n  min-height: 100vh;\n  background-color: #ffffff;\n  display: flex;\n  align-items: center;\n  z-index: 10;\n  padding: 8rem 2rem;\n}\n@media (min-width: 768px) {\n  .contact-section {\n    padding: 8rem 4rem;\n  }\n}\n.contact-section__container {\n  max-width: 1800px;\n  margin-left: auto;\n  margin-right: auto;\n  width: 100%;\n}\n.contact-section__card {\n  border: 8px solid #FF0033;\n  padding: 3rem;\n}\n@media (min-width: 768px) {\n  .contact-section__card {\n    padding: 6rem;\n  }\n}\n.contact-section__title {\n  font-family: "Black Ops One", cursive;\n  font-size: 10vw;\n  line-height: 1;\n  letter-spacing: -0.05em;\n  text-transform: uppercase;\n  margin: 0 0 3rem;\n  color: #000000;\n}\n@media (min-width: 768px) {\n  .contact-section__title {\n    font-size: 12vw;\n  }\n}\n.contact-section__title-accent {\n  color: #FF0033;\n}\n.contact-section__grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 4rem;\n  margin-top: 4rem;\n}\n@media (min-width: 768px) {\n  .contact-section__grid {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n.contact-section__column {\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n}\n.contact-section__social {\n  border-left: 8px solid #00FFFF;\n  padding-left: 2rem;\n}\n.contact-section__social-links {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  margin-top: 1rem;\n}\n.contact-section__social-link {\n  font-family: "Black Ops One", cursive;\n  font-size: 1.5rem;\n  text-transform: uppercase;\n  text-decoration: none;\n  color: #000000;\n  display: block;\n  transition: color 300ms ease;\n}\n.contact-section__social-link:hover {\n  color: #FF0033;\n}\n.contact-section__footer {\n  margin-top: 6rem;\n  padding-top: 3rem;\n  border-top: 8px solid #00FFFF;\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n  align-items: flex-start;\n}\n@media (min-width: 768px) {\n  .contact-section__footer {\n    flex-direction: row;\n    justify-content: space-between;\n    align-items: center;\n  }\n}\n.contact-section__copyright {\n  font-family: "Roboto Mono", monospace;\n  text-transform: uppercase;\n  letter-spacing: 0.2em;\n  margin: 0;\n  color: #000000;\n}\n/*# sourceMappingURL=contact-section.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContactSectionComponent, { className: "ContactSectionComponent", filePath: "src/app/components/organisms/contact-section/contact-section.ts", lineNumber: 13 });
})();

// src/app/pages/home/home.ts
var HomePage = class _HomePage {
  static \u0275fac = function HomePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HomePage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomePage, selectors: [["app-home"]], decls: 5, vars: 0, template: function HomePage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "app-portfolio-template");
      \u0275\u0275element(1, "app-hero-section")(2, "app-gallery-section")(3, "app-about-section")(4, "app-contact-section");
      \u0275\u0275elementEnd();
    }
  }, dependencies: [
    PortfolioTemplateComponent,
    HeroSectionComponent,
    GallerySectionComponent,
    AboutSectionComponent,
    ContactSectionComponent
  ], styles: ["\n/*# sourceMappingURL=home.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePage, [{
    type: Component,
    args: [{ selector: "app-home", standalone: true, imports: [
      PortfolioTemplateComponent,
      HeroSectionComponent,
      GallerySectionComponent,
      AboutSectionComponent,
      ContactSectionComponent
    ], template: "<app-portfolio-template>\n  <app-hero-section />\n  <app-gallery-section />\n  <app-about-section />\n  <app-contact-section />\n</app-portfolio-template>\n", styles: ["/* src/app/pages/home/home.scss */\n/*# sourceMappingURL=home.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomePage, { className: "HomePage", filePath: "src/app/pages/home/home.ts", lineNumber: 21 });
})();
export {
  HomePage
};
//# sourceMappingURL=chunk-6LPZHHUD.js.map
