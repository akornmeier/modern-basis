import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵprojection,
  ɵɵprojectionDef
} from "./chunk-FS3RKVPK.js";
import "./chunk-WDMUDEB6.js";

// ../../packages/angular/dist/fesm2022/modern-basis-angular.mjs
var _c0 = ["*"];
var ButtonComponent = class _ButtonComponent {
  variant = "primary";
  size = "md";
  disabled = false;
  loading = false;
  type = "button";
  ariaLabel;
  buttonClick = new EventEmitter();
  buttonFocus = new EventEmitter();
  buttonBlur = new EventEmitter();
  onClick(event) {
    if (!this.disabled && !this.loading) {
      this.buttonClick.emit(event);
    }
  }
  onFocus(event) {
    this.buttonFocus.emit(event);
  }
  onBlur(event) {
    this.buttonBlur.emit(event);
  }
  static ɵfac = function ButtonComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ButtonComponent)();
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _ButtonComponent,
    selectors: [["mb-button"]],
    inputs: {
      variant: "variant",
      size: "size",
      disabled: "disabled",
      loading: "loading",
      type: "type",
      ariaLabel: "ariaLabel"
    },
    outputs: {
      buttonClick: "buttonClick",
      buttonFocus: "buttonFocus",
      buttonBlur: "buttonBlur"
    },
    ngContentSelectors: _c0,
    decls: 2,
    vars: 6,
    consts: [[3, "click", "focus", "blur"]],
    template: function ButtonComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef();
        ɵɵdomElementStart(0, "modern-button", 0);
        ɵɵdomListener("click", function ButtonComponent_Template_modern_button_click_0_listener($event) {
          return ctx.onClick($event);
        })("focus", function ButtonComponent_Template_modern_button_focus_0_listener($event) {
          return ctx.onFocus($event);
        })("blur", function ButtonComponent_Template_modern_button_blur_0_listener($event) {
          return ctx.onBlur($event);
        });
        ɵɵprojection(1);
        ɵɵdomElementEnd();
      }
      if (rf & 2) {
        ɵɵattribute("variant", ctx.variant)("size", ctx.size)("disabled", ctx.disabled ? "" : null)("loading", ctx.loading ? "" : null)("type", ctx.type)("aria-label", ctx.ariaLabel);
      }
    },
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ButtonComponent, [{
    type: Component,
    args: [{
      selector: "mb-button",
      standalone: true,
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      template: `
    <modern-button
      [attr.variant]="variant"
      [attr.size]="size"
      [attr.disabled]="disabled ? '' : null"
      [attr.loading]="loading ? '' : null"
      [attr.type]="type"
      [attr.aria-label]="ariaLabel"
      (click)="onClick($event)"
      (focus)="onFocus($event)"
      (blur)="onBlur($event)">
      <ng-content></ng-content>
    </modern-button>
  `
    }]
  }], null, {
    variant: [{
      type: Input
    }],
    size: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    loading: [{
      type: Input
    }],
    type: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input
    }],
    buttonClick: [{
      type: Output
    }],
    buttonFocus: [{
      type: Output
    }],
    buttonBlur: [{
      type: Output
    }]
  });
})();
export {
  ButtonComponent
};
//# sourceMappingURL=@modern-basis_angular.js.map
