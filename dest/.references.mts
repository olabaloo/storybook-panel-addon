import * as _lit_react from '@lit/react';


// ../../node_modules/@lit/context/lib/context-request-event.js
var s = class extends Event {
  constructor(s4, t2, e3, o) {
    super("context-request", { bubbles: true, composed: true }), this.context = s4, this.contextTarget = t2, this.callback = e3, this.subscribe = o ?? false;
  }
};

// ../../node_modules/@lit/context/lib/create-context.js
function n(n2) {
  return n2;
}

// ../../node_modules/@lit/context/lib/controllers/context-consumer.js
var s2 = class {
  constructor(t2, s4, i2, h) {
    if (this.subscribe = false, this.provided = false, this.value = void 0, this.t = (t3, s5) => {
      this.unsubscribe && (this.unsubscribe !== s5 && (this.provided = false, this.unsubscribe()), this.subscribe || this.unsubscribe()), this.value = t3, this.host.requestUpdate(), this.provided && !this.subscribe || (this.provided = true, this.callback && this.callback(t3, s5)), this.unsubscribe = s5;
    }, this.host = t2, void 0 !== s4.context) {
      const t3 = s4;
      this.context = t3.context, this.callback = t3.callback, this.subscribe = t3.subscribe ?? false;
    } else this.context = s4, this.callback = i2, this.subscribe = h ?? false;
    this.host.addController(this);
  }
  hostConnected() {
    this.dispatchRequest();
  }
  hostDisconnected() {
    this.unsubscribe && (this.unsubscribe(), this.unsubscribe = void 0);
  }
  dispatchRequest() {
    this.host.dispatchEvent(new s(this.context, this.host, this.t, this.subscribe));
  }
};

// ../../node_modules/@lit/context/lib/value-notifier.js
var s3 = class {
  get value() {
    return this.o;
  }
  set value(s4) {
    this.setValue(s4);
  }
  setValue(s4, t2 = false) {
    const i2 = t2 || !Object.is(s4, this.o);
    this.o = s4, i2 && this.updateObservers();
  }
  constructor(s4) {
    this.subscriptions = /* @__PURE__ */ new Map(), this.updateObservers = () => {
      for (const [s5, { disposer: t2 }] of this.subscriptions) s5(this.o, t2);
    }, void 0 !== s4 && (this.value = s4);
  }
  addCallback(s4, t2, i2) {
    if (!i2) return void s4(this.value);
    this.subscriptions.has(s4) || this.subscriptions.set(s4, { disposer: () => {
      this.subscriptions.delete(s4);
    }, consumerHost: t2 });
    const { disposer: h } = this.subscriptions.get(s4);
    s4(this.value, h);
  }
  clearCallbacks() {
    this.subscriptions.clear();
  }
};

// ../../node_modules/@lit/context/lib/controllers/context-provider.js
var e = class extends Event {
  constructor(t2, s4) {
    super("context-provider", { bubbles: true, composed: true }), this.context = t2, this.contextTarget = s4;
  }
};
var i = class extends s3 {
  constructor(s4, e3, i2) {
    super(void 0 !== e3.context ? e3.initialValue : i2), this.onContextRequest = (t2) => {
      if (t2.context !== this.context) return;
      const s5 = t2.contextTarget ?? t2.composedPath()[0];
      s5 !== this.host && (t2.stopPropagation(), this.addCallback(t2.callback, s5, t2.subscribe));
    }, this.onProviderRequest = (s5) => {
      if (s5.context !== this.context) return;
      if ((s5.contextTarget ?? s5.composedPath()[0]) === this.host) return;
      const e4 = /* @__PURE__ */ new Set();
      for (const [s6, { consumerHost: i3 }] of this.subscriptions) e4.has(s6) || (e4.add(s6), i3.dispatchEvent(new s(this.context, i3, s6, true)));
      s5.stopPropagation();
    }, this.host = s4, void 0 !== e3.context ? this.context = e3.context : this.context = e3, this.attachListeners(), this.host.addController?.(this);
  }
  attachListeners() {
    this.host.addEventListener("context-request", this.onContextRequest), this.host.addEventListener("context-provider", this.onProviderRequest);
  }
  hostConnected() {
    this.host.dispatchEvent(new e(this.context, this.host));
  }
};

// ../../node_modules/@lit/context/lib/decorators/provide.js
function e2({ context: e3 }) {
  return (n2, i2) => {
    const r = /* @__PURE__ */ new WeakMap();
    if ("object" == typeof i2) return { get() {
      return n2.get.call(this);
    }, set(t2) {
      return r.get(this).setValue(t2), n2.set.call(this, t2);
    }, init(n3) {
      return r.set(this, new i(this, { context: e3, initialValue: n3 })), n3;
    } };
    {
      n2.constructor.addInitializer(((n3) => {
        r.set(n3, new i(n3, { context: e3 }));
      }));
      const o = Object.getOwnPropertyDescriptor(n2, i2);
      let s4;
      if (void 0 === o) {
        const t2 = /* @__PURE__ */ new WeakMap();
        s4 = { get() {
          return t2.get(this);
        }, set(e4) {
          r.get(this).setValue(e4), t2.set(this, e4);
        }, configurable: true, enumerable: true };
      } else {
        const t2 = o.set;
        s4 = { ...o, set(e4) {
          r.get(this).setValue(e4), t2?.call(this, e4);
        } };
      }
      return void Object.defineProperty(n2, i2, s4);
    }
  };
}

// ../../node_modules/@lit/context/lib/decorators/consume.js
function c({ context: c2, subscribe: e3 }) {
  return (o, n2) => {
    "object" == typeof n2 ? n2.addInitializer((function() {
      new s2(this, { context: c2, callback: (t2) => {
        o.set.call(this, t2);
      }, subscribe: e3 });
    })) : o.constructor.addInitializer(((o2) => {
      new s2(o2, { context: c2, callback: (t2) => {
        o2[n2] = t2;
      }, subscribe: e3 });
    }));
  };
}

// src/base/utilities/customElementDecorator.ts
var customElement = (tagName) => (classOrTarget, context3) => {
  runDecorator({
    tagName,
    classOrTarget,
    context: context3
  });
};
var runDecorator = async (decoratorArgs) => {
  const config = await getConfig();
  if (!config.autoRegisterWebComponents) return;
  register(decoratorArgs);
};
var register = ({ tagName, classOrTarget, context: context3 }) => {
  const existing = customElements.get(tagName);
  if (existing) {
    console.warn(
      `The element ${tagName} is already defined. You may need to reload to see changes.`
    );
  } else {
    if (context3 !== void 0) {
      context3.addInitializer(() => {
        customElements.define(tagName, classOrTarget);
      });
    } else {
      customElements.define(tagName, classOrTarget);
    }
  }
};

// src/theme-context-provider/ThemeContext.ts
var themes = [
  { id: "kobber-theme-default", tokens: tokensDefault },
  { id: "kobber-theme-dark", tokens: tokensDark }
];
var themeContext = n("kobber-theme");

var ThemeContext$1 = class extends LitElement {
  constructor() {
    super(...arguments);
    this.themeId = "kobber-theme-default";
    this.theme = themes.find((theme) => theme.id === this.themeId) || themes[0];
  }
  connectedCallback() {
    this.setTheme(this.themeId);
  }
  attributeChangedCallback(name, _old, value) {
    if (name === "theme-id") {
      this.setTheme(value);
    }
  }
  setTheme(themeId) {
    this.themeId = themeId;
    this.theme = themes.find((theme) => theme.id === themeId) || themes[0];
    if (themeId === "kobber-theme-dark") {
      this.classList.remove("kobber-theme-default");
      this.classList.add("kobber-theme-dark");
    } else {
      this.classList.remove("kobber-theme-dark");
      this.classList.add("kobber-theme-default");
    }
  }
  render() {
    return html`<slot />`;
  }
};
__decorateClass([
  property({ type: String, attribute: "theme-id", reflect: true })
], ThemeContext$1.prototype, "themeId", 2);
__decorateClass([
  e2({ context: themeContext }),
  property({ attribute: false })
], ThemeContext$1.prototype, "theme", 2);
ThemeContext$1 = __decorateClass([
  customElement("kobber-theme-context")
], ThemeContext$1);

// src/list/ListItem$1.ts
import { html as html2 } from "lit";
import { property as property2 } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";

// src/base/kobber-element.ts
import * as defaultTokens from "@gyldendal/kobber-base/themes/default/tokens.js";
import { LitElement as LitElement2 } from "lit";
var KobberElement = class extends LitElement2 {
  constructor() {
    super(...arguments);
    this.tokens = () => this.theme?.tokens ? this.theme?.tokens : defaultTokens;
  }
};
__decorateClass([
  c({ context: themeContext, subscribe: true })
], KobberElement.prototype, "theme", 2);

// src/base/styles/component.styles.ts
import { css } from "lit";
var component_styles_default = css`
  :host {
    box-sizing: border-box;
    /* "display: block" should not be used globally because of inline components like text link and highlight */
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  :host-context(:focus),
  :host-context(:focus-visible) {
    outline: none;
  }

  [hidden] {
    display: none !important;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`;

// src/list/ListItem$1.core.ts
var listItemName = "kobber-list-item";
var listItemClassNames = (...classNames) => classNames?.join(" ");

// src/list/ListItem$1.styles.ts
import { component, universal } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css2, unsafeCSS } from "lit";
var createListItemStyles = () => {
  const listItem = component["menu-item"];
  return css2`
    .${unsafeCSS(listItemClassNames(listItemName))} {
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      gap: var(${unsafeCSS(listItem.gap)});
      padding-block: var(${unsafeCSS(listItem.padding.block)});
      padding-inline: var(${unsafeCSS(listItem.padding.inline)});
      border-radius: var(${unsafeCSS(listItem.border.radius)});
      color: var(${unsafeCSS(universal["text-label"].text.color.brand["tone-a"])});
      font-size: var(${unsafeCSS(universal["text-label"].text.size.large)});

      &:focus-visible,
      &.focus {
        outline: none;
        box-shadow: 0 0 0 var(${unsafeCSS(universal.focus.border.width)})
          var(${unsafeCSS(universal.focus.border.color)});
      }

      &[aria-disabled="true"],
      &.disabled {
        pointer-events: none;
        opacity: 0.7;
      }

      &:hover,
      &.hover {
        background-color: var(${unsafeCSS(listItem.background.color.hover)});
      }

      .text {
        align-self: center;
      }

      &[data-active="true"],
      &.active {
        .text {
          box-shadow: 0 var(${unsafeCSS(listItem["text-container"].border.width.active)}) 0 0
            var(${unsafeCSS(listItem["text-container"].border.color.active)});
        }
      }

      --icon-width: 1rem;
      --icon-height: 1rem;

      svg {
        display: inline;
        width: var(--icon-width);
        height: var(--icon-height);
      }
    }
  `;
};
var listItemStyles = createListItemStyles();

// src/list/ListItem$1.ts
var ListItem$1 = class extends KobberElement {
  render() {
    const role = this.role ?? (this.parentElement?.getAttribute("role")?.includes("menu") ? "menuitem" : null);
    return html2`
      <div
        class="${[listItemClassNames(listItemName), this.className].join(" ")}"
        role=${ifDefined(role)}
        data-active=${ifDefined(this.active)}
        aria-disabled=${this.disabled ?? false}
        .inert=${this.disabled ?? false}
      >
        <span class="text">
          <slot></slot>
        </span>
        <slot name="icon"></slot>
      </div>
    `;
  }
};
ListItem$1.styles = [component_styles_default, listItemStyles];
__decorateClass([
  property2({ type: Boolean, reflect: true })
], ListItem$1.prototype, "active", 2);
__decorateClass([
  property2({ type: Boolean, reflect: true })
], ListItem$1.prototype, "disabled", 2);
ListItem$1 = __decorateClass([
  customElement(listItemName)
], ListItem$1);

// src/list/List$1.ts
import { html as html3 } from "lit";
import { property as property3 } from "lit/decorators.js";
import { ifDefined as ifDefined2 } from "lit/directives/if-defined.js";

// src/list/List$1.core.ts
var listName = "kobber-list";

// src/list/List$1.styles.ts
import { component as component2 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css3, unsafeCSS as unsafeCSS2 } from "lit";
var createListStyles = () => {
  return css3`
    .${unsafeCSS2(listName)} {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      list-style-type: none;
      gap: var(${unsafeCSS2(component2.list.gap.ordered.medium)});
      width: 100%;

      &[aria-orientation="horizontal"] {
        flex-direction: row;
      }
    }
  `;
};
var listStyles = createListStyles();

// src/list/List$1.ts
var List$1 = class extends KobberElement {
  // perhaps we need to set role on the host to let list items inherit roles
  render() {
    return html3`
      <div
        class="${listName}"
        role="${this.role ?? "menubar"}"
        aria-orientation="${ifDefined2(this.orientation)}"
        tabindex="-1"
      >
        <slot></slot>
      </div>
    `;
  }
};
List$1.styles = [component_styles_default, listStyles];
__decorateClass([
  property3()
], List$1.prototype, "orientation", 2);
List$1 = __decorateClass([
  customElement(listName)
], List$1);

// src/Accordion$1/Accordion$1.ts
import { html as html4, LitElement as LitElement3 } from "lit";
import { property as property4, query } from "lit/decorators.js";
import { init as initIcons } from "@gyldendal/kobber-icons/init";

// src/Accordion$1/Accordion$1.core.ts
var Accordion$1Name = "kobber-Accordion$1";
var Accordion$1ClassNames = (...classNames) => classNames?.join(" ");

// src/Accordion$1/Accordion$1.styles.ts
import { component as component3 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css4, unsafeCSS as unsafeCSS3 } from "lit";
var Accordion$1Styles = css4`
  .${unsafeCSS3(Accordion$1ClassNames("kobber-Accordion$1"))} {
    border-radius: var(${unsafeCSS3(component3["menu-item"].border.radius)});

    .${unsafeCSS3(Accordion$1ClassNames("Accordion$1-content"))} {
      overflow: hidden;
      transition: max-height 0.2s ease-out;
      max-height: 9000px;

      &[aria-hidden="true"] {
        max-height: 0;
      }
    }
  }
`;

// src/Accordion$1/Accordion$1.ts
import "@gyldendal/kobber-icons/web-components";
initIcons();
var Accordion$1 = class extends LitElement3 {
  constructor() {
    super(...arguments);
    this.expanded = false;
    this.headingLevel = 2;
  }
  toggle() {
    this.expanded = !this.expanded;
    this.contentElement.toggleAttribute("inert", !this.expanded);
  }
  handleKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      this.toggle();
    }
  }
  render() {
    const dateNowAsElementId = (/* @__PURE__ */ new Date()).toISOString();
    return html4`
      <div class="${Accordion$1ClassNames(Accordion$1Name)}" tabindex="-1">
        <div role="heading" aria-level="${this.headingLevel}">
          <kobber-list-item
            role="button"
            aria-expanded="${this.expanded}"
            aria-controls="content-${dateNowAsElementId}"
            tabindex="0"
            @keypress="${this.handleKeyDown}"
            @click="${this.toggle}"
            >${this.title}
            ${this.expanded ? html4`<kobber-chevron_up slot="icon"></kobber-chevron_up>` : html4`<kobber-chevron_down slot="icon"></kobber-chevron_down>`}</kobber-list-item
          >
        </div>

        <div
          id="content-${dateNowAsElementId}"
          class="${Accordion$1ClassNames("Accordion$1-content")}"
          aria-hidden="${!this.expanded}"
        >
          <slot></slot>
        </div>
      </div>
    `;
  }
};
Accordion$1.styles = [component_styles_default, Accordion$1Styles];
__decorateClass([
  property4({ type: Boolean })
], Accordion$1.prototype, "expanded", 2);
__decorateClass([
  property4({ type: Number })
], Accordion$1.prototype, "headingLevel", 2);
__decorateClass([
  query(".Accordion$1-content")
], Accordion$1.prototype, "contentElement", 2);
Accordion$1 = __decorateClass([
  customElement(Accordion$1Name)
], Accordion$1);

// src/aspect-ratio/AspectRatio$1.ts
import { css as css5, html as html5 } from "lit";
import { property as property6 } from "lit/decorators.js";

// src/base/utilities/responsiveCssValue.ts
var responsiveValueConverter = {
  fromAttribute: (value) => {
    return value.trim().startsWith("{") ? JSON.parse(value) : value;
  }
};
var isResponsiveCssValue = (value) => typeof value === "object";
var isResponsiveCssObjectValue = (value) => isResponsiveCssValue(value) && typeof value !== "string";
var isResponsiveCssStringValue = (value) => typeof value === "string";
var mapResponsiveCssValue = (value, callback) => {
  if (isResponsiveCssObjectValue(value)) {
    const updated = {};
    for (const query5 in value) {
      const cssValue = value[query5];
      if (cssValue) {
        updated[query5] = callback(cssValue);
      }
    }
    return updated;
  }
  if (isResponsiveCssStringValue(value)) {
    return callback(value);
  }
};

// src/base/utilities/StyledLitElement.ts
import { LitElement as LitElement4 } from "lit";
import { property as property5 } from "lit/decorators.js";
var _StyledLitElement = class _StyledLitElement extends LitElement4 {
  getStyles(overrides) {
    const get = (name) => overrides?.[name] ?? this[name];
    const ignore = ["constructor", "getStyles"];
    const array = Object.getOwnPropertyNames(_StyledLitElement.prototype).filter((name) => !ignore.includes(name)).filter((name) => get(name) !== void 0);
    const object = {};
    array.forEach((name) => {
      object[name] = get(name);
    });
    return object;
  }
};
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "accent-color" })
], _StyledLitElement.prototype, "accentColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "align-content" })
], _StyledLitElement.prototype, "alignContent", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "align-items" })
], _StyledLitElement.prototype, "alignItems", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "align-self" })
], _StyledLitElement.prototype, "alignSelf", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "alignment-baseline" })
], _StyledLitElement.prototype, "alignmentBaseline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "all" })
], _StyledLitElement.prototype, "all", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "animation" })
], _StyledLitElement.prototype, "animation", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "animation-composition" })
], _StyledLitElement.prototype, "animationComposition", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "animation-delay" })
], _StyledLitElement.prototype, "animationDelay", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "animation-direction" })
], _StyledLitElement.prototype, "animationDirection", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "animation-duration" })
], _StyledLitElement.prototype, "animationDuration", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "animation-fill-mode" })
], _StyledLitElement.prototype, "animationFillMode", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "animation-iteration-count" })
], _StyledLitElement.prototype, "animationIterationCount", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "animation-name" })
], _StyledLitElement.prototype, "animationName", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "animation-play-state" })
], _StyledLitElement.prototype, "animationPlayState", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "animation-timing-function" })
], _StyledLitElement.prototype, "animationTimingFunction", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "appearance" })
], _StyledLitElement.prototype, "appearance", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "aspect-ratio" })
], _StyledLitElement.prototype, "AspectRatio$1", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "backdrop-filter" })
], _StyledLitElement.prototype, "backdropFilter", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "backface-visibility" })
], _StyledLitElement.prototype, "backfaceVisibility", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background" })
], _StyledLitElement.prototype, "background", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-attachment" })
], _StyledLitElement.prototype, "backgroundAttachment", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-blend-mode" })
], _StyledLitElement.prototype, "backgroundBlendMode", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-clip" })
], _StyledLitElement.prototype, "backgroundClip", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-color" })
], _StyledLitElement.prototype, "backgroundColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-image" })
], _StyledLitElement.prototype, "backgroundImage", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-origin" })
], _StyledLitElement.prototype, "backgroundOrigin", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-position" })
], _StyledLitElement.prototype, "backgroundPosition", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-position-x" })
], _StyledLitElement.prototype, "backgroundPositionX", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-position-y" })
], _StyledLitElement.prototype, "backgroundPositionY", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-repeat" })
], _StyledLitElement.prototype, "backgroundRepeat", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "background-size" })
], _StyledLitElement.prototype, "backgroundSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "baseline-shift" })
], _StyledLitElement.prototype, "baselineShift", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "baseline-source" })
], _StyledLitElement.prototype, "baselineSource", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "block-size" })
], _StyledLitElement.prototype, "blockSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border" })
], _StyledLitElement.prototype, "border", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block" })
], _StyledLitElement.prototype, "borderBlock", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-color" })
], _StyledLitElement.prototype, "borderBlockColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-end" })
], _StyledLitElement.prototype, "borderBlockEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-end-color" })
], _StyledLitElement.prototype, "borderBlockEndColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-end-style" })
], _StyledLitElement.prototype, "borderBlockEndStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-end-width" })
], _StyledLitElement.prototype, "borderBlockEndWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-start" })
], _StyledLitElement.prototype, "borderBlockStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-start-color" })
], _StyledLitElement.prototype, "borderBlockStartColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-start-style" })
], _StyledLitElement.prototype, "borderBlockStartStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-start-width" })
], _StyledLitElement.prototype, "borderBlockStartWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-style" })
], _StyledLitElement.prototype, "borderBlockStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-block-width" })
], _StyledLitElement.prototype, "borderBlockWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-bottom" })
], _StyledLitElement.prototype, "borderBottom", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-bottom-color" })
], _StyledLitElement.prototype, "borderBottomColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-bottom-left-radius" })
], _StyledLitElement.prototype, "borderBottomLeftRadius", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-bottom-right-radius" })
], _StyledLitElement.prototype, "borderBottomRightRadius", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-bottom-style" })
], _StyledLitElement.prototype, "borderBottomStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-bottom-width" })
], _StyledLitElement.prototype, "borderBottomWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-collapse" })
], _StyledLitElement.prototype, "borderCollapse", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-color" })
], _StyledLitElement.prototype, "borderColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-end-end-radius" })
], _StyledLitElement.prototype, "borderEndEndRadius", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-end-start-radius" })
], _StyledLitElement.prototype, "borderEndStartRadius", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-image" })
], _StyledLitElement.prototype, "borderImage", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-image-outset" })
], _StyledLitElement.prototype, "borderImageOutset", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-image-repeat" })
], _StyledLitElement.prototype, "borderImageRepeat", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-image-slice" })
], _StyledLitElement.prototype, "borderImageSlice", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-image-source" })
], _StyledLitElement.prototype, "borderImageSource", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-image-width" })
], _StyledLitElement.prototype, "borderImageWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline" })
], _StyledLitElement.prototype, "borderInline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-color" })
], _StyledLitElement.prototype, "borderInlineColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-end" })
], _StyledLitElement.prototype, "borderInlineEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-end-color" })
], _StyledLitElement.prototype, "borderInlineEndColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-end-style" })
], _StyledLitElement.prototype, "borderInlineEndStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-end-width" })
], _StyledLitElement.prototype, "borderInlineEndWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-start" })
], _StyledLitElement.prototype, "borderInlineStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-start-color" })
], _StyledLitElement.prototype, "borderInlineStartColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-start-style" })
], _StyledLitElement.prototype, "borderInlineStartStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-start-width" })
], _StyledLitElement.prototype, "borderInlineStartWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-style" })
], _StyledLitElement.prototype, "borderInlineStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-inline-width" })
], _StyledLitElement.prototype, "borderInlineWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-left" })
], _StyledLitElement.prototype, "borderLeft", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-left-color" })
], _StyledLitElement.prototype, "borderLeftColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-left-style" })
], _StyledLitElement.prototype, "borderLeftStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-left-width" })
], _StyledLitElement.prototype, "borderLeftWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-radius" })
], _StyledLitElement.prototype, "borderRadius", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-right" })
], _StyledLitElement.prototype, "borderRight", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-right-color" })
], _StyledLitElement.prototype, "borderRightColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-right-style" })
], _StyledLitElement.prototype, "borderRightStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-right-width" })
], _StyledLitElement.prototype, "borderRightWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-spacing" })
], _StyledLitElement.prototype, "borderSpacing", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-start-end-radius" })
], _StyledLitElement.prototype, "borderStartEndRadius", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-start-start-radius" })
], _StyledLitElement.prototype, "borderStartStartRadius", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-style" })
], _StyledLitElement.prototype, "borderStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-top" })
], _StyledLitElement.prototype, "borderTop", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-top-color" })
], _StyledLitElement.prototype, "borderTopColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-top-left-radius" })
], _StyledLitElement.prototype, "borderTopLeftRadius", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-top-right-radius" })
], _StyledLitElement.prototype, "borderTopRightRadius", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-top-style" })
], _StyledLitElement.prototype, "borderTopStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-top-width" })
], _StyledLitElement.prototype, "borderTopWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "border-width" })
], _StyledLitElement.prototype, "borderWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "bottom" })
], _StyledLitElement.prototype, "bottom", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "box-shadow" })
], _StyledLitElement.prototype, "boxShadow", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "box-sizing" })
], _StyledLitElement.prototype, "boxSizing", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "break-after" })
], _StyledLitElement.prototype, "breakAfter", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "break-before" })
], _StyledLitElement.prototype, "breakBefore", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "break-inside" })
], _StyledLitElement.prototype, "breakInside", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "caption-side" })
], _StyledLitElement.prototype, "captionSide", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "caret-color" })
], _StyledLitElement.prototype, "caretColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "clear" })
], _StyledLitElement.prototype, "clear", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "clip" })
], _StyledLitElement.prototype, "clip", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "clip-path" })
], _StyledLitElement.prototype, "clipPath", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "clip-rule" })
], _StyledLitElement.prototype, "clipRule", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "color" })
], _StyledLitElement.prototype, "color", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "color-interpolation" })
], _StyledLitElement.prototype, "colorInterpolation", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "color-interpolation-filters" })
], _StyledLitElement.prototype, "colorInterpolationFilters", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "color-scheme" })
], _StyledLitElement.prototype, "colorScheme", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "column-count" })
], _StyledLitElement.prototype, "columnCount", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "column-fill" })
], _StyledLitElement.prototype, "columnFill", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "column-gap" })
], _StyledLitElement.prototype, "columnGap", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "column-rule" })
], _StyledLitElement.prototype, "columnRule", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "column-rule-color" })
], _StyledLitElement.prototype, "columnRuleColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "column-rule-style" })
], _StyledLitElement.prototype, "columnRuleStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "column-rule-width" })
], _StyledLitElement.prototype, "columnRuleWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "column-span" })
], _StyledLitElement.prototype, "columnSpan", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "column-width" })
], _StyledLitElement.prototype, "columnWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "columns" })
], _StyledLitElement.prototype, "columns", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "contain" })
], _StyledLitElement.prototype, "contain", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "contain-intrinsic-block-size" })
], _StyledLitElement.prototype, "containIntrinsicBlockSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "contain-intrinsic-height" })
], _StyledLitElement.prototype, "containIntrinsicHeight", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "contain-intrinsic-inline-size" })
], _StyledLitElement.prototype, "containIntrinsicInlineSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "contain-intrinsic-size" })
], _StyledLitElement.prototype, "containIntrinsicSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "contain-intrinsic-width" })
], _StyledLitElement.prototype, "containIntrinsicWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "container" })
], _StyledLitElement.prototype, "container", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "container-name" })
], _StyledLitElement.prototype, "containerName", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "container-type" })
], _StyledLitElement.prototype, "containerType", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "content" })
], _StyledLitElement.prototype, "content", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "counter-increment" })
], _StyledLitElement.prototype, "counterIncrement", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "counter-reset" })
], _StyledLitElement.prototype, "counterReset", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "counter-set" })
], _StyledLitElement.prototype, "counterSet", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "css-float" })
], _StyledLitElement.prototype, "cssFloat", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "css-text" })
], _StyledLitElement.prototype, "cssText", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "cursor" })
], _StyledLitElement.prototype, "cursor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "cx" })
], _StyledLitElement.prototype, "cx", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "cy" })
], _StyledLitElement.prototype, "cy", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "d" })
], _StyledLitElement.prototype, "d", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "direction" })
], _StyledLitElement.prototype, "direction", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "display" })
], _StyledLitElement.prototype, "display", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "dominant-baseline" })
], _StyledLitElement.prototype, "dominantBaseline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "empty-cells" })
], _StyledLitElement.prototype, "emptyCells", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "fill" })
], _StyledLitElement.prototype, "fill", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "fill-opacity" })
], _StyledLitElement.prototype, "fillOpacity", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "fill-rule" })
], _StyledLitElement.prototype, "fillRule", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "filter" })
], _StyledLitElement.prototype, "filter", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "flex" })
], _StyledLitElement.prototype, "flex", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "flex-basis" })
], _StyledLitElement.prototype, "flexBasis", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "flex-direction" })
], _StyledLitElement.prototype, "flexDirection", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "flex-flow" })
], _StyledLitElement.prototype, "flexFlow", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "flex-grow" })
], _StyledLitElement.prototype, "flexGrow", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "flex-shrink" })
], _StyledLitElement.prototype, "flexShrink", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "flex-wrap" })
], _StyledLitElement.prototype, "flexWrap", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "float" })
], _StyledLitElement.prototype, "float", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "flood-color" })
], _StyledLitElement.prototype, "floodColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "flood-opacity" })
], _StyledLitElement.prototype, "floodOpacity", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font" })
], _StyledLitElement.prototype, "font", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-display" })
], _StyledLitElement.prototype, "fontDisplay", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-family" })
], _StyledLitElement.prototype, "fontFamily", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-feature-settings" })
], _StyledLitElement.prototype, "fontFeatureSettings", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-kerning" })
], _StyledLitElement.prototype, "fontKerning", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-language-override" })
], _StyledLitElement.prototype, "fontLanguageOverride", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-optical-sizing" })
], _StyledLitElement.prototype, "fontOpticalSizing", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-size" })
], _StyledLitElement.prototype, "fontSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-size-adjust" })
], _StyledLitElement.prototype, "fontSizeAdjust", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-stretch" })
], _StyledLitElement.prototype, "fontStretch", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-style" })
], _StyledLitElement.prototype, "fontStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-synthesis" })
], _StyledLitElement.prototype, "fontSynthesis", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-variant" })
], _StyledLitElement.prototype, "fontVariant", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-variant-alternates" })
], _StyledLitElement.prototype, "fontVariantAlternates", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-variant-caps" })
], _StyledLitElement.prototype, "fontVariantCaps", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-variant-east-asian" })
], _StyledLitElement.prototype, "fontVariantEastAsian", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-variant-ligatures" })
], _StyledLitElement.prototype, "fontVariantLigatures", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-variant-numeric" })
], _StyledLitElement.prototype, "fontVariantNumeric", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-variation-settings" })
], _StyledLitElement.prototype, "fontVariationSettings", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "font-weight" })
], _StyledLitElement.prototype, "fontWeight", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "gap" })
], _StyledLitElement.prototype, "gap", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "glyph-orientation-horizontal" })
], _StyledLitElement.prototype, "glyphOrientationHorizontal", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "glyph-orientation-vertical" })
], _StyledLitElement.prototype, "glyphOrientationVertical", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid" })
], _StyledLitElement.prototype, "grid", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-area" })
], _StyledLitElement.prototype, "gridArea", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-auto-columns" })
], _StyledLitElement.prototype, "gridAutoColumns", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-auto-flow" })
], _StyledLitElement.prototype, "gridAutoFlow", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-auto-rows" })
], _StyledLitElement.prototype, "gridAutoRows", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-column" })
], _StyledLitElement.prototype, "gridColumn", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-column-end" })
], _StyledLitElement.prototype, "gridColumnEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-column-gap" })
], _StyledLitElement.prototype, "gridColumnGap", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-column-start" })
], _StyledLitElement.prototype, "gridColumnStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-gap" })
], _StyledLitElement.prototype, "gridGap", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-row" })
], _StyledLitElement.prototype, "gridRow", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-row-end" })
], _StyledLitElement.prototype, "gridRowEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-row-gap" })
], _StyledLitElement.prototype, "gridRowGap", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-row-start" })
], _StyledLitElement.prototype, "gridRowStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-template" })
], _StyledLitElement.prototype, "gridTemplate", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-template-areas" })
], _StyledLitElement.prototype, "gridTemplateAreas", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-template-columns" })
], _StyledLitElement.prototype, "gridTemplateColumns", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "grid-template-rows" })
], _StyledLitElement.prototype, "gridTemplateRows", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "hanging-punctuation" })
], _StyledLitElement.prototype, "hangingPunctuation", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "height" })
], _StyledLitElement.prototype, "height", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "hyphens" })
], _StyledLitElement.prototype, "hyphens", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "image-orientation" })
], _StyledLitElement.prototype, "imageOrientation", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "image-rendering" })
], _StyledLitElement.prototype, "imageRendering", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "inline-size" })
], _StyledLitElement.prototype, "inlineSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "inset" })
], _StyledLitElement.prototype, "inset", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "inset-block" })
], _StyledLitElement.prototype, "insetBlock", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "inset-block-end" })
], _StyledLitElement.prototype, "insetBlockEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "inset-block-start" })
], _StyledLitElement.prototype, "insetBlockStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "inset-inline" })
], _StyledLitElement.prototype, "insetInline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "inset-inline-end" })
], _StyledLitElement.prototype, "insetInlineEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "inset-inline-start" })
], _StyledLitElement.prototype, "insetInlineStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "isolation" })
], _StyledLitElement.prototype, "isolation", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "justify-content" })
], _StyledLitElement.prototype, "justifyContent", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "justify-items" })
], _StyledLitElement.prototype, "justifyItems", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "justify-self" })
], _StyledLitElement.prototype, "justifySelf", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "left" })
], _StyledLitElement.prototype, "left", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "letter-spacing" })
], _StyledLitElement.prototype, "letterSpacing", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "lighting-color" })
], _StyledLitElement.prototype, "lightingColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "line-break" })
], _StyledLitElement.prototype, "lineBreak", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "line-height" })
], _StyledLitElement.prototype, "lineHeight", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "list-style" })
], _StyledLitElement.prototype, "listStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "list-style-image" })
], _StyledLitElement.prototype, "listStyleImage", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "list-style-position" })
], _StyledLitElement.prototype, "listStylePosition", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "list-style-type" })
], _StyledLitElement.prototype, "listStyleType", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin" })
], _StyledLitElement.prototype, "margin", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin-block" })
], _StyledLitElement.prototype, "marginBlock", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin-block-end" })
], _StyledLitElement.prototype, "marginBlockEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin-block-start" })
], _StyledLitElement.prototype, "marginBlockStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin-bottom" })
], _StyledLitElement.prototype, "marginBottom", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin-inline" })
], _StyledLitElement.prototype, "marginInline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin-inline-end" })
], _StyledLitElement.prototype, "marginInlineEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin-inline-start" })
], _StyledLitElement.prototype, "marginInlineStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin-left" })
], _StyledLitElement.prototype, "marginLeft", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin-right" })
], _StyledLitElement.prototype, "marginRight", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "margin-top" })
], _StyledLitElement.prototype, "marginTop", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "marker" })
], _StyledLitElement.prototype, "marker", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "marker-end" })
], _StyledLitElement.prototype, "markerEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "marker-mid" })
], _StyledLitElement.prototype, "markerMid", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "marker-start" })
], _StyledLitElement.prototype, "markerStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "mask" })
], _StyledLitElement.prototype, "mask", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "mask-composite" })
], _StyledLitElement.prototype, "maskComposite", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "mask-image" })
], _StyledLitElement.prototype, "maskImage", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "mask-mode" })
], _StyledLitElement.prototype, "maskMode", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "mask-origin" })
], _StyledLitElement.prototype, "maskOrigin", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "mask-position" })
], _StyledLitElement.prototype, "maskPosition", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "mask-repeat" })
], _StyledLitElement.prototype, "maskRepeat", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "mask-size" })
], _StyledLitElement.prototype, "maskSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "mask-type" })
], _StyledLitElement.prototype, "maskType", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "max-block-size" })
], _StyledLitElement.prototype, "maxBlockSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "max-height" })
], _StyledLitElement.prototype, "maxHeight", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "max-inline-size" })
], _StyledLitElement.prototype, "maxInlineSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "max-width" })
], _StyledLitElement.prototype, "maxWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "min-block-size" })
], _StyledLitElement.prototype, "minBlockSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "min-height" })
], _StyledLitElement.prototype, "minHeight", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "min-inline-size" })
], _StyledLitElement.prototype, "minInlineSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "min-width" })
], _StyledLitElement.prototype, "minWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "mix-blend-mode" })
], _StyledLitElement.prototype, "mixBlendMode", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "object-fit" })
], _StyledLitElement.prototype, "objectFit", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "object-position" })
], _StyledLitElement.prototype, "objectPosition", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset" })
], _StyledLitElement.prototype, "offset", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-anchor" })
], _StyledLitElement.prototype, "offsetAnchor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-block" })
], _StyledLitElement.prototype, "offsetBlock", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-block-end" })
], _StyledLitElement.prototype, "offsetBlockEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-block-start" })
], _StyledLitElement.prototype, "offsetBlockStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-distance" })
], _StyledLitElement.prototype, "offsetDistance", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-inline" })
], _StyledLitElement.prototype, "offsetInline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-inline-end" })
], _StyledLitElement.prototype, "offsetInlineEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-inline-start" })
], _StyledLitElement.prototype, "offsetInlineStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-path" })
], _StyledLitElement.prototype, "offsetPath", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-position" })
], _StyledLitElement.prototype, "offsetPosition", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "offset-rotate" })
], _StyledLitElement.prototype, "offsetRotate", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "opacity" })
], _StyledLitElement.prototype, "opacity", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "order" })
], _StyledLitElement.prototype, "order", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "orphans" })
], _StyledLitElement.prototype, "orphans", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "outline" })
], _StyledLitElement.prototype, "outline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "outline-color" })
], _StyledLitElement.prototype, "outlineColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "outline-offset" })
], _StyledLitElement.prototype, "outlineOffset", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "outline-style" })
], _StyledLitElement.prototype, "outlineStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "outline-width" })
], _StyledLitElement.prototype, "outlineWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overflow" })
], _StyledLitElement.prototype, "overflow", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overflow-anchor" })
], _StyledLitElement.prototype, "overflowAnchor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overflow-block" })
], _StyledLitElement.prototype, "overflowBlock", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overflow-clip-box" })
], _StyledLitElement.prototype, "overflowClipBox", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overflow-inline" })
], _StyledLitElement.prototype, "overflowInline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overflow-wrap" })
], _StyledLitElement.prototype, "overflowWrap", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overflow-x" })
], _StyledLitElement.prototype, "overflowX", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overflow-y" })
], _StyledLitElement.prototype, "overflowY", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overscroll-behavior" })
], _StyledLitElement.prototype, "overscrollBehavior", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overscroll-behavior-block" })
], _StyledLitElement.prototype, "overscrollBehaviorBlock", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overscroll-behavior-inline" })
], _StyledLitElement.prototype, "overscrollBehaviorInline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overscroll-behavior-x" })
], _StyledLitElement.prototype, "overscrollBehaviorX", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "overscroll-behavior-y" })
], _StyledLitElement.prototype, "overscrollBehaviorY", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding" })
], _StyledLitElement.prototype, "padding", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding-block" })
], _StyledLitElement.prototype, "paddingBlock", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding-block-end" })
], _StyledLitElement.prototype, "paddingBlockEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding-block-start" })
], _StyledLitElement.prototype, "paddingBlockStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding-bottom" })
], _StyledLitElement.prototype, "paddingBottom", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding-inline" })
], _StyledLitElement.prototype, "paddingInline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding-inline-end" })
], _StyledLitElement.prototype, "paddingInlineEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding-inline-start" })
], _StyledLitElement.prototype, "paddingInlineStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding-left" })
], _StyledLitElement.prototype, "paddingLeft", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding-right" })
], _StyledLitElement.prototype, "paddingRight", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "padding-top" })
], _StyledLitElement.prototype, "paddingTop", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "page" })
], _StyledLitElement.prototype, "page", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "page-break-after" })
], _StyledLitElement.prototype, "pageBreakAfter", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "page-break-before" })
], _StyledLitElement.prototype, "pageBreakBefore", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "page-break-inside" })
], _StyledLitElement.prototype, "pageBreakInside", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "paint-order" })
], _StyledLitElement.prototype, "paintOrder", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "perspective" })
], _StyledLitElement.prototype, "perspective", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "perspective-origin" })
], _StyledLitElement.prototype, "perspectiveOrigin", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "place-content" })
], _StyledLitElement.prototype, "placeContent", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "place-items" })
], _StyledLitElement.prototype, "placeItems", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "place-self" })
], _StyledLitElement.prototype, "placeSelf", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "pointer-events" })
], _StyledLitElement.prototype, "pointerEvents", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "position" })
], _StyledLitElement.prototype, "position", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "quotes" })
], _StyledLitElement.prototype, "quotes", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "r" })
], _StyledLitElement.prototype, "r", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "resize" })
], _StyledLitElement.prototype, "resize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "right" })
], _StyledLitElement.prototype, "right", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "rotate" })
], _StyledLitElement.prototype, "rotate", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "row-gap" })
], _StyledLitElement.prototype, "rowGap", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "ruby-align" })
], _StyledLitElement.prototype, "rubyAlign", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "ruby-merge" })
], _StyledLitElement.prototype, "rubyMerge", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "ruby-position" })
], _StyledLitElement.prototype, "rubyPosition", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scale" })
], _StyledLitElement.prototype, "scale", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-behavior" })
], _StyledLitElement.prototype, "scrollBehavior", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin" })
], _StyledLitElement.prototype, "scrollMargin", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin-block" })
], _StyledLitElement.prototype, "scrollMarginBlock", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin-block-end" })
], _StyledLitElement.prototype, "scrollMarginBlockEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin-block-start" })
], _StyledLitElement.prototype, "scrollMarginBlockStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin-bottom" })
], _StyledLitElement.prototype, "scrollMarginBottom", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin-inline" })
], _StyledLitElement.prototype, "scrollMarginInline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin-inline-end" })
], _StyledLitElement.prototype, "scrollMarginInlineEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin-inline-start" })
], _StyledLitElement.prototype, "scrollMarginInlineStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin-left" })
], _StyledLitElement.prototype, "scrollMarginLeft", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin-right" })
], _StyledLitElement.prototype, "scrollMarginRight", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-margin-top" })
], _StyledLitElement.prototype, "scrollMarginTop", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding" })
], _StyledLitElement.prototype, "scrollPadding", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding-block" })
], _StyledLitElement.prototype, "scrollPaddingBlock", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding-block-end" })
], _StyledLitElement.prototype, "scrollPaddingBlockEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding-block-start" })
], _StyledLitElement.prototype, "scrollPaddingBlockStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding-bottom" })
], _StyledLitElement.prototype, "scrollPaddingBottom", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding-inline" })
], _StyledLitElement.prototype, "scrollPaddingInline", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding-inline-end" })
], _StyledLitElement.prototype, "scrollPaddingInlineEnd", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding-inline-start" })
], _StyledLitElement.prototype, "scrollPaddingInlineStart", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding-left" })
], _StyledLitElement.prototype, "scrollPaddingLeft", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding-right" })
], _StyledLitElement.prototype, "scrollPaddingRight", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-padding-top" })
], _StyledLitElement.prototype, "scrollPaddingTop", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-snap-align" })
], _StyledLitElement.prototype, "scrollSnapAlign", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-snap-stop" })
], _StyledLitElement.prototype, "scrollSnapStop", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "scroll-snap-type" })
], _StyledLitElement.prototype, "scrollSnapType", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "shape-image-threshold" })
], _StyledLitElement.prototype, "shapeImageThreshold", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "shape-margin" })
], _StyledLitElement.prototype, "shapeMargin", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "shape-outside" })
], _StyledLitElement.prototype, "shapeOutside", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "shape-rendering" })
], _StyledLitElement.prototype, "shapeRendering", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "size" })
], _StyledLitElement.prototype, "size", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "speak" })
], _StyledLitElement.prototype, "speak", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "src" })
], _StyledLitElement.prototype, "src", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "stop-color" })
], _StyledLitElement.prototype, "stopColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "stop-opacity" })
], _StyledLitElement.prototype, "stopOpacity", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "stroke" })
], _StyledLitElement.prototype, "stroke", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "stroke-dasharray" })
], _StyledLitElement.prototype, "strokeDasharray", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "stroke-dashoffset" })
], _StyledLitElement.prototype, "strokeDashoffset", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "stroke-linecap" })
], _StyledLitElement.prototype, "strokeLinecap", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "stroke-linejoin" })
], _StyledLitElement.prototype, "strokeLinejoin", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "stroke-miterlimit" })
], _StyledLitElement.prototype, "strokeMiterlimit", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "stroke-opacity" })
], _StyledLitElement.prototype, "strokeOpacity", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "stroke-width" })
], _StyledLitElement.prototype, "strokeWidth", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "tab-size" })
], _StyledLitElement.prototype, "tabSize", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "table-layout" })
], _StyledLitElement.prototype, "tableLayout", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-align" })
], _StyledLitElement.prototype, "textAlign", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-align-last" })
], _StyledLitElement.prototype, "textAlignLast", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-anchor" })
], _StyledLitElement.prototype, "textAnchor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-combine-upright" })
], _StyledLitElement.prototype, "textCombineUpright", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-decoration" })
], _StyledLitElement.prototype, "textDecoration", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-decoration-color" })
], _StyledLitElement.prototype, "textDecorationColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-decoration-line" })
], _StyledLitElement.prototype, "textDecorationLine", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-decoration-skip" })
], _StyledLitElement.prototype, "textDecorationSkip", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-decoration-skip-ink" })
], _StyledLitElement.prototype, "textDecorationSkipInk", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-decoration-style" })
], _StyledLitElement.prototype, "textDecorationStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-decoration-thickness" })
], _StyledLitElement.prototype, "textDecorationThickness", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-emphasis" })
], _StyledLitElement.prototype, "textEmphasis", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-emphasis-color" })
], _StyledLitElement.prototype, "textEmphasisColor", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-emphasis-position" })
], _StyledLitElement.prototype, "textEmphasisPosition", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-emphasis-style" })
], _StyledLitElement.prototype, "textEmphasisStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-indent" })
], _StyledLitElement.prototype, "textIndent", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-justify" })
], _StyledLitElement.prototype, "textJustify", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-orientation" })
], _StyledLitElement.prototype, "textOrientation", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-overflow" })
], _StyledLitElement.prototype, "textOverflow", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-rendering" })
], _StyledLitElement.prototype, "textRendering", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-shadow" })
], _StyledLitElement.prototype, "textShadow", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-transform" })
], _StyledLitElement.prototype, "textTransform", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-underline-offset" })
], _StyledLitElement.prototype, "textUnderlineOffset", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "text-underline-position" })
], _StyledLitElement.prototype, "textUnderlinePosition", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "top" })
], _StyledLitElement.prototype, "top", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "touch-action" })
], _StyledLitElement.prototype, "touchAction", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "transform" })
], _StyledLitElement.prototype, "transform", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "transform-box" })
], _StyledLitElement.prototype, "transformBox", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "transform-origin" })
], _StyledLitElement.prototype, "transformOrigin", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "transform-style" })
], _StyledLitElement.prototype, "transformStyle", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "transition" })
], _StyledLitElement.prototype, "transition", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "transition-delay" })
], _StyledLitElement.prototype, "transitionDelay", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "transition-duration" })
], _StyledLitElement.prototype, "transitionDuration", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "transition-property" })
], _StyledLitElement.prototype, "transitionProperty", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "transition-timing-function" })
], _StyledLitElement.prototype, "transitionTimingFunction", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "unicode-bidi" })
], _StyledLitElement.prototype, "unicodeBidi", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "user-select" })
], _StyledLitElement.prototype, "userSelect", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "vector-effect" })
], _StyledLitElement.prototype, "vectorEffect", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "vertical-align" })
], _StyledLitElement.prototype, "verticalAlign", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "visibility" })
], _StyledLitElement.prototype, "visibility", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "white-space" })
], _StyledLitElement.prototype, "whiteSpace", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "widows" })
], _StyledLitElement.prototype, "widows", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "width" })
], _StyledLitElement.prototype, "width", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "will-change" })
], _StyledLitElement.prototype, "willChange", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "word-break" })
], _StyledLitElement.prototype, "wordBreak", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "word-spacing" })
], _StyledLitElement.prototype, "wordSpacing", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "word-wrap" })
], _StyledLitElement.prototype, "wordWrap", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "writing-mode" })
], _StyledLitElement.prototype, "writingMode", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "x" })
], _StyledLitElement.prototype, "x", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "y" })
], _StyledLitElement.prototype, "y", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "z-index" })
], _StyledLitElement.prototype, "zIndex", 2);
__decorateClass([
  property5({ converter: responsiveValueConverter, attribute: "zoom" })
], _StyledLitElement.prototype, "zoom", 2);
var StyledLitElement = _StyledLitElement;

// src/base/utilities/stringifyStyleObject.ts
import { compile, serialize, stringify } from "stylis";
var stringifyStyleObject = (selector, styles) => {
  const styleArray = Object.entries(styles);
  const mediaQueries = getMediaQueries(styleArray);
  const css58 = `
    ${renderStringDeclarations(selector, styleArray)}
    ${mediaQueries.map((mediaQuery) => renderMediaQuery(selector, mediaQuery, styleArray)).join("")}
  `;
  const cssString = serialize(compile(css58), stringify);
  return cssString;
};
var renderStringDeclarations = (selector, styleArray) => `
${selector} {
  ${styleArray.filter(([, value]) => isResponsiveCssStringValue(value)).map(([prop, value]) => value ? `${toCssProp(prop)}: ${value}` : void 0).join(";")}
}
`;
var renderMediaQuery = (selector, mediaQuery, styleArray) => {
  const isContainerQuery = mediaQuery.trim().startsWith("@container");
  const prefix = isContainerQuery ? "" : "@media";
  return `
  ${prefix} ${mediaQuery} {
    ${styleArray.map(getDeclarations(mediaQuery)).map((array) => array ? array.join(";") : "").filter(isValidDeclaration).map((declaration) => `${selector}{ ${declaration} }`).join(";")}
  }
  `;
};
var getDeclarations = (mediaQuery) => ([camelCasedCssProp, value]) => {
  const cssProp = toCssProp(camelCasedCssProp);
  if (mediaQuery && isResponsiveCssValue(value)) {
    return Object.entries(value).filter(([nestedMediaQuery]) => nestedMediaQuery === mediaQuery).map(([, cssValue]) => `${cssProp}: ${cssValue}`);
  } else if (value !== void 0 && mediaQuery === void 0) {
    return [`${cssProp}: ${value}`];
  }
};
var isValidDeclaration = (declaration) => declaration !== void 0 && declaration !== "";
var getMediaQueries = (styleArray) => styleArray.reduce((array, [, value]) => {
  if (isResponsiveCssValue(value)) {
    Object.keys(value).filter((f) => !array.includes(f)).forEach((f) => {
      array.push(f);
    });
    return array;
  }
  return array;
}, []);
var toCssProp = (prop) => prop.includes("-") ? prop : prop.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase();

// src/aspect-ratio/AspectRatio$1.ts
var defaultAspectRatio$1 = "16/9";
var AspectRatio$1 = class extends StyledLitElement {
  constructor() {
    super(...arguments);
    this.AspectRatio$1 = defaultAspectRatio$1;
  }
  cssAspectRatio$1ToPadding(ratioValue) {
    const [width, height] = ratioValue.split("/").map((string) => string.trim());
    if (import.meta.env.DEV) {
      if (width === "" || height === "") {
        console.error(
          "Ratio must be in the format of x/y where x and y are valid css values.",
          ratioValue,
          "is not valid."
        );
        return `calc(${defaultAspectRatio$1} * 100%)`;
      }
    }
    return `calc((${height} / ${width}) * 100%)`;
  }
  render() {
    const paddingValues = mapResponsiveCssValue(
      this.AspectRatio$1,
      (ratioValue) => this.cssAspectRatio$1ToPadding(ratioValue)
    );
    const { AspectRatio$1: _, ...styles } = this.getStyles({
      paddingTop: paddingValues
    });
    const hostStyles = stringifyStyleObject(":host", styles);
    return html5`
      <style>
        ${hostStyles}
      </style>
      <div class="absolute">
        <slot />
      </div>
    `;
  }
};
AspectRatio$1.styles = css5`
    :host {
      display: block;
      position: relative;
    }

    .absolute {
      display: grid;
      position: absolute;
      inset: 0;
    }
  `;
__decorateClass([
  property6({ converter: responsiveValueConverter, attribute: "aspect-ratio" })
], AspectRatio$1.prototype, "AspectRatio$1", 2);
AspectRatio$1 = __decorateClass([
  customElement("kobber-aspect-ratio")
], AspectRatio$1);

// src/text/text-label/TextLabel$1.ts
import { LitElement as LitElement5 } from "lit";
import { property as property7 } from "lit/decorators.js";
import { ifDefined as ifDefined3 } from "lit/directives/if-defined.js";
import { html as html6, unsafeStatic } from "lit/static-html.js";

// src/text/text-label/TextLabel$1.core.ts
import { universal as universal2 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";

// src/base/utilities/objectKeys.ts
var objectKeys = (obj) => {
  return Object.keys(obj);
};

// src/text/text-label/TextLabel$1.core.ts
var textLabelTokens = universal2["text-label"].text;
var textLabelName = "kobber-text-label";
var textLabelLevelFallback = "span";
var sanitizeTextLabelLevel = (level) => level && textLabelLevels.includes(level) ? level : textLabelLevelFallback;
var textLabelLevels = ["span", "div", "p"];
var textLabelSizes = objectKeys(textLabelTokens.size);
var textLabelColors = objectKeys(textLabelTokens.color);
var textLabelColorVariants = objectKeys(textLabelTokens.color.brand);

// src/text/text-label/TextLabel$1.styles.ts
import { css as css8, unsafeCSS as unsafeCSS5 } from "lit";

// src/base/styles/reset.styles.ts
import { css as css6 } from "lit";
var resetMargin = () => css6`margin: 0;`;
var resetButton = () => css6`
  appearance: none;
  text-align: inherit;
  -webkit-font-smoothing: inherit;
  -moz-osx-font-smoothing: inherit;
  -webkit-tap-highlight-color: transparent;

  &::-moz-focus-inner {
    border: 0;
    padding: 0;
  }
`;

// src/base/styles/typography.styles.ts
import { universal as universal3 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css7, unsafeCSS as unsafeCSS4 } from "lit";
var typographyMap = {
  size: unsafeCSS4("--typography-font-size"),
  family: unsafeCSS4("--typography-font-family"),
  weight: unsafeCSS4("--typography-font-weight"),
  lineHeight: unsafeCSS4("--typography-line-height"),
  color: unsafeCSS4("--typography-color"),
  highlight: unsafeCSS4("--typography-color-highlight")
};
var setTypographyVariable = (key, variable) => css7`${typographyMap[key]}: var(${unsafeCSS4(variable)});`;
var defaultTypographyStyles = (defaultOverride) => css7`font-size: var(${typographyMap.size});
  font-family: var(${typographyMap.family});
  font-weight: var(${typographyMap.weight});
  line-height: var(${typographyMap.lineHeight});
  color: var(${typographyMap.color});

  ${typographyMap.size}: var(${unsafeCSS4(defaultOverride?.size ?? universal3["text-body"].text.size.medium)});
  ${typographyMap.family}: var(${unsafeCSS4(defaultOverride?.family ?? universal3["text-body"].text.font.brand)});
  ${typographyMap.weight}: var(${unsafeCSS4(defaultOverride?.weight ?? universal3["text-body"].text.weight)});
  ${typographyMap.lineHeight}: var(${unsafeCSS4(defaultOverride?.lineHeight ?? universal3["text-body"].text["line-height"].brand.medium.short)});
  ${typographyMap.color}: var(${unsafeCSS4(defaultOverride?.color ?? universal3["text-body"].text.color.brand["tone-a"])});
  ${typographyMap.highlight}: var(${unsafeCSS4(defaultOverride?.highlight ?? universal3["text-display"].extended.text.color)});

  em,
  ::slotted(em) {
    color: var(${typographyMap.highlight});
    font-style: normal;
  }`;

// src/text/text-label/TextLabel$1.styles.ts
var createTextLabelStyles = () => css8`
.${unsafeCSS5(textLabelName)} {
  ${resetMargin()}
  ${defaultTypographyStyles({
  size: textLabelTokens.size.medium,
  family: textLabelTokens.font,
  lineHeight: textLabelTokens["line-height"],
  weight: textLabelTokens.weight,
  color: textLabelTokens.color.brand["tone-a"]
})}
  ${fontSizeVariants()}
  ${colorVariants()}
}`;
var fontSizeVariants = () => unsafeCSS5(
  textLabelSizes.flatMap(
    (size) => `
&[data-size="${size}"] {
  ${setTypographyVariable("size", textLabelTokens.size[size])};
}`
  ).join("")
);
var colorVariants = () => unsafeCSS5(
  textLabelColors.flatMap(
    (color) => `
&[data-color="${color}"] {
${textLabelColorVariants.flatMap(
      (colorVariant) => `
  &[data-color-variant="${colorVariant}"] {
    ${setTypographyVariable("color", textLabelTokens.color[color][colorVariant])};
  }`
    ).join("")}
}`
  ).join("")
);
var textLabelStyles = createTextLabelStyles();

// src/text/text-label/TextLabel$1.ts
var TextLabel$1 = class extends LitElement5 {
  constructor() {
    super(...arguments);
    this.size = "medium";
    this.color = "brand";
    this.colorVariant = "tone-a";
  }
  render() {
    const tag = sanitizeTextLabelLevel(this.level);
    return html6`
      <${unsafeStatic(tag)}
        class="${textLabelName}"
        data-size="${ifDefined3(this.size)}"
        data-color="${ifDefined3(this.color)}"
        data-color-variant="${ifDefined3(this.colorVariant)}"
      >
        <slot></slot>
      </${unsafeStatic(tag)}>
    `;
  }
};
TextLabel$1.styles = [component_styles_default, textLabelStyles];
__decorateClass([
  property7()
], TextLabel$1.prototype, "level", 2);
__decorateClass([
  property7()
], TextLabel$1.prototype, "size", 2);
__decorateClass([
  property7()
], TextLabel$1.prototype, "color", 2);
__decorateClass([
  property7({ attribute: "color-variant" })
], TextLabel$1.prototype, "colorVariant", 2);
TextLabel$1 = __decorateClass([
  customElement(textLabelName)
], TextLabel$1);

// src/Badge$1/Badge$1.ts
import { html as html7, LitElement as LitElement6 } from "lit";
import { property as property8, state } from "lit/decorators.js";
import { ifDefined as ifDefined4 } from "lit/directives/if-defined.js";

// src/Badge$1/Badge$1.core.ts
import { component as component4 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var badgeTokens = component4.Badge$1;
var badgeName = "kobber-Badge$1";
var badgeClassNames = ({ showStatusCircle = false }) => {
  const conditionalClassNames = [];
  if (showStatusCircle) {
    conditionalClassNames.push("status-circle");
  }
  return [badgeName, ...conditionalClassNames];
};
var badgeColors = objectKeys(badgeTokens.background.color);
var badgeColorVariants = objectKeys(badgeTokens.background.color.brand);
var badgeSizes = objectKeys(badgeTokens.gap);

// src/Badge$1/Badge$1.styles.ts
import { component as component5, universal as universal5 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css10, unsafeCSS as unsafeCSS7 } from "lit";

// src/base/getTypographyStyles.ts
import { universal as universal4 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css9, unsafeCSS as unsafeCSS6 } from "lit";
var getTypographyStyles = (componentName, size = "medium") => {
  const typographyStyles = {
    size: universal4["text-body"].text.size.medium,
    family: universal4["text-body"].text.font.brand,
    weight: universal4["text-body"].text.weight,
    lineHeight: universal4["text-body"].text["line-height"].brand.medium
  };
  switch (componentName) {
    case "text-label":
    case "text-body":
      typographyStyles.size = universal4[componentName].text.size[size];
      break;
    case "text-lead":
      typographyStyles.size = universal4[componentName].text.size;
      break;
    case "text-heading":
    case "text-title":
    case "text-display":
      typographyStyles.size = universal4[componentName].text.size[size === "small" ? "medium" : size];
      break;
  }
  return css9`
    --typography-font-size: var(${unsafeCSS6(typographyStyles.size)});
    --typography-font-family: var(${unsafeCSS6(typographyStyles.family)});
    --typography-font-weight: var(${unsafeCSS6(typographyStyles.weight)});
    --typography-line-height: var(${unsafeCSS6(typographyStyles.lineHeight.long)});
    --typography-font-style: normal;
    --typography-font-stretch: normal;
  `;
};

// src/Badge$1/Badge$1.styles.ts
var Badge$1 = component5.Badge$1;
var createBadgeStyles = () => {
  return css10`
    .${unsafeCSS7("kobber-Badge$1")} {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;

      border-radius: var(${unsafeCSS7(Badge$1.border.radius)});
      background-color: var(--background-color);
      color: var(--color);
      gap: var(--gap);
      padding: var(--padding);
      font-size: var(--typography-font-size);
      font-family: var(--typography-font-family);
      font-weight: var(--typography-font-weight);
      font-style: var(--typography-font-style);
      font-stretch: var(--typography-font-stretch);
      line-height: var(--typography-line-height);

      ${getThemeSizeVariantStyles()}
      ${getSizeDependantStyles()}

      .${unsafeCSS7("status-circle")} {
        background-color: var(--status-circle-color);
        width: var(--status-circle-width);
        height: var(--status-circle-height);
        border-radius: 50%;
        flex-shrink: 0;
      }
    }
  `;
};
var getThemeSizeVariantStyles = () => {
  return css10`
    ${unsafeCSS7(
    badgeColors.flatMap((color) => {
      return badgeSizes.flatMap(
        (size) => badgeColorVariants.flatMap(
          (colorVariant) => `&[data-color-variant="${colorVariant}"][data-color="${color}"][data-size="${size}"] { 
                  ${getThemeVariantStyles(color, colorVariant)}

                  ${color === "brand" ? getStatusCircleStyles("brand", colorVariant, size) : color === "rettsdata" ? getStatusCircleStyles(color, colorVariant, size) : ""}
                }`
        )
      );
    }).join("\n")
  )}
  `;
};
var getThemeVariantStyles = (color, colorVariant) => {
  if (color === "neutral") {
    return css10`
    ${unsafeCSS7(`
      --background-color: var(${unsafeCSS7(Badge$1.background.color.neutral["tone-b"])});
      --color: var(${unsafeCSS7(universal5["text-label"].text.color.neutral["tone-a"])});
      `)}
  `;
  }
  const textColorVariant = colorVariant === "tone-a" ? "tone-b" : "tone-a";
  return css10`
    ${unsafeCSS7(`
      --background-color: var(${unsafeCSS7(Badge$1.background.color[color][colorVariant])});
      --color: var(${unsafeCSS7(universal5["text-label"].text.color[color][textColorVariant])});
      `)}
  `;
};
var getStatusCircleStyles = (color, colorVariant, size) => {
  const circleStyles = component5.Badge$1["status-circle"];
  if (color === "brand" && colorVariant === "tone-a") {
    return css10`
      ${unsafeCSS7(`
        --status-circle-color: var(${unsafeCSS7(circleStyles.background.color.brand["tone-a"])});
        --status-circle-width: var(${unsafeCSS7(circleStyles.size.width[size])});
        --status-circle-height: var(${unsafeCSS7(circleStyles.size.height[size])});
      `)}
    `;
  }
  if (color === "rettsdata" && colorVariant === "tone-b") {
    return css10`
      ${unsafeCSS7(`
        --status-circle-color: var(${unsafeCSS7(circleStyles.background.color.rettsdata["tone-b"])});
        --status-circle-width: var(${unsafeCSS7(circleStyles.size.width[size])});
        --status-circle-height: var(${unsafeCSS7(circleStyles.size.height[size])});
      `)}
    `;
  }
  return css10``;
};
var getSizeDependantStyles = () => {
  return css10`
    ${unsafeCSS7(
    badgeSizes.flatMap(
      (size) => `&[data-size="${size}"] { 
            ${spacingStyles(size)} 
            ${getTypographyStyles("text-label", size)}
        }`
    ).join("\n")
  )}
  `;
};
var spacingStyles = (size) => {
  const containerStyles2 = component5.Badge$1;
  let paddingStyles = "0";
  switch (size) {
    case "medium":
      paddingStyles = `var(${unsafeCSS7(containerStyles2.padding.medium)})`;
      break;
    case "small":
      paddingStyles = `var(${unsafeCSS7(containerStyles2.padding.block.small)})
        var(${unsafeCSS7(containerStyles2.padding.inline.small)})`;
      break;
    default:
      return css10``;
  }
  return css10`
    ${unsafeCSS7(`
      --padding: ${unsafeCSS7(paddingStyles)};
      --gap: var(${unsafeCSS7(containerStyles2.gap[size])});
    `)}
  `;
};
var badgeStyles = createBadgeStyles();

// src/base/utilities/invertColorVariant.ts
var invertColorVariant = (colorVariant) => {
  if (colorVariant === "tone-b") {
    return "tone-a";
  }
  return "tone-b";
};

// src/Badge$1/Badge$1.ts
var Badge$1 = class extends LitElement6 {
  constructor() {
    super(...arguments);
    this.color = "brand";
    this.colorVariant = "tone-a";
    this.size = "medium";
    this._showStatusCircle = false;
  }
  connectedCallback() {
    super.connectedCallback();
    if (this.showStatusCircle) {
      this._showStatusCircle = this.validateStatusCircleColors();
    }
  }
  validateStatusCircleColors() {
    const statusCircleColors = objectKeys(badgeTokens["status-circle"].background.color);
    return statusCircleColors.some((statusCircleColor) => {
      if (badgeColors.includes(statusCircleColor) && this.color === statusCircleColor) {
        return objectKeys(badgeTokens["status-circle"].background.color[statusCircleColor]).includes(this.colorVariant);
      }
      return false;
    });
  }
  render() {
    return html7`<div
      class="${[
      ...badgeClassNames({
        showStatusCircle: this.showStatusCircle
      }),
      this.className
    ].join(" ")}"
      data-color-variant="${ifDefined4(this.colorVariant)}"
      data-color="${ifDefined4(this.color)}"
      data-size="${ifDefined4(this.size)}"
    >
      ${this._showStatusCircle ? html7`<div class="status-circle"></div>` : ""}
      <kobber-text-label
        color=${ifDefined4(this.color)}
        color-variant=${ifDefined4(invertColorVariant(this.colorVariant))}
        size=${ifDefined4(this.size)}
      >
        <slot></slot>
      </kobber-text-label>
    </div>`;
  }
};
Badge$1.styles = [component_styles_default, badgeStyles];
__decorateClass([
  property8({ attribute: "color" })
], Badge$1.prototype, "color", 2);
__decorateClass([
  property8({ attribute: "color-variant" })
], Badge$1.prototype, "colorVariant", 2);
__decorateClass([
  property8()
], Badge$1.prototype, "size", 2);
__decorateClass([
  property8({ type: Boolean, attribute: "show-status-circle" })
], Badge$1.prototype, "showStatusCircle", 2);
__decorateClass([
  state()
], Badge$1.prototype, "_showStatusCircle", 2);
Badge$1 = __decorateClass([
  customElement(badgeName)
], Badge$1);

// src/Badge$1-icon/BadgeIcon$1.ts
import { html as html8, LitElement as LitElement7 } from "lit";
import { property as property9 } from "lit/decorators.js";
import { ifDefined as ifDefined5 } from "lit/directives/if-defined.js";

// src/Badge$1-icon/BadgeIcon$1.core.ts
import { component as component6 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var BadgeIcon$1Tokens = component6["Badge$1-icon"];
var BadgeIcon$1Name = "kobber-Badge$1-icon";
var BadgeIcon$1Colors = objectKeys(BadgeIcon$1Tokens.icon.shape.color);
var BadgeIcon$1ColorVariants = objectKeys(BadgeIcon$1Tokens.icon.shape.color.brand);
var BadgeIcon$1Sizes = objectKeys(BadgeIcon$1Tokens.gap);

// src/Badge$1-icon/BadgeIcon$1.styles.ts
import { component as component7 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css11, unsafeCSS as unsafeCSS8 } from "lit";
var containerStyles = component7["Badge$1-icon"];
var createBadgeIcon$1Styles = () => {
  return css11`
    .${unsafeCSS8(BadgeIcon$1Name)} {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      background-color: transparent;

      gap: var(--gap);
      padding: var(--padding);

      font-size: var(--typography-font-size);
      font-family: var(--typography-font-family);
      font-weight: var(--typography-font-weight);
      font-style: var(--typography-font-style);
      font-stretch: var(--typography-font-stretch);
      line-height: var(--typography-line-height);

      ${getThemeStyles()}
      ${getSizeDependantStyles2()}

      .${unsafeCSS8("icon")} {
        width: var(--icon-width);
        height: var(--icon-height);
        color: var(--icon-color);
      }
    }
  `;
};
var getThemeStyles = () => {
  return css11`
    ${unsafeCSS8(
    BadgeIcon$1Colors.flatMap((color) => {
      return BadgeIcon$1Sizes.flatMap(
        (size) => BadgeIcon$1ColorVariants.flatMap(
          (colorVariant) => `&[data-color-variant="${colorVariant}"][data-color="${color}"][data-size="${size}"] { 
                  --icon-color: var(${unsafeCSS8(containerStyles.icon.shape.color[color][colorVariant])});
                }`
        )
      );
    }).join("\n")
  )}
  `;
};
var getSizeDependantStyles2 = () => {
  return css11`
    ${unsafeCSS8(
    BadgeIcon$1Sizes.flatMap(
      (size) => `&[data-size="${size}"] { 
            ${getTypographyStyles("text-label", size)}
            --padding: var(${unsafeCSS8(containerStyles.padding.block[size])}) 0;
            --gap: var(${unsafeCSS8(containerStyles.gap[size])});
          }`
    ).join("\n")
  )}
  `;
};
var BadgeIcon$1Styles = createBadgeIcon$1Styles();

// src/Badge$1-icon/BadgeIcon$1.ts
var BadgeIcon$1 = class extends LitElement7 {
  constructor() {
    super(...arguments);
    this.color = "brand";
    this.colorVariant = "tone-a";
    this.size = "medium";
  }
  connectedCallback() {
    super.connectedCallback();
  }
  render() {
    return html8` <div
      class="${BadgeIcon$1Name}"
      data-color-variant="${ifDefined5(this.colorVariant)}"
      data-color="${ifDefined5(this.color)}"
      data-size="${ifDefined5(this.size)}"
    >
      <slot name="icon" class="icon"></slot>
      <kobber-text-label
        color=${ifDefined5(this.color)}
        color-variant=${ifDefined5(this.colorVariant)}
        size=${ifDefined5(this.size)}
      >
        <slot></slot>
      </kobber-text-label>
      
    </div>`;
  }
};
BadgeIcon$1.styles = [component_styles_default, BadgeIcon$1Styles];
__decorateClass([
  property9({ attribute: "color" })
], BadgeIcon$1.prototype, "color", 2);
__decorateClass([
  property9({ attribute: "color-variant" })
], BadgeIcon$1.prototype, "colorVariant", 2);
__decorateClass([
  property9()
], BadgeIcon$1.prototype, "size", 2);
BadgeIcon$1 = __decorateClass([
  customElement(BadgeIcon$1Name)
], BadgeIcon$1);

// src/layouts/box-layout/BoxLayout$1.ts
import { css as css12, html as html9, unsafeCSS as unsafeCSS9 } from "lit";
import { property as property10 } from "lit/decorators.js";
var validMaxWidths = ["fixed-page-header", "content"];
var layout = {
  contentMaxWidth: 1344,
  fixedPageHeaderMaxWidth: 1472,
  gap: { "16-32": "clamp(1rem, calc(0.75rem + 1.25vw), 2rem)" }
};
var BoxLayout$1 = class extends StyledLitElement {
  constructor() {
    super(...arguments);
    this._getDefaultStyles = () => css12`
    :host {
      display: grid;
      width: 100%;
      justify-items: center;
      padding: ${unsafeCSS9(layout.gap["16-32"])};
    }

    .box {
      width: 100%;
    }

    .box.max-width-fixed-page-header {
      max-width: ${layout.fixedPageHeaderMaxWidth / 16}rem;
    }

    .box.max-width-content {
      max-width: ${layout.contentMaxWidth / 16}rem;
    }
  `;
    this.maxWidth = "";
    this._getBoxClassName = () => {
      const maxWidth = this.maxWidth;
      if (maxWidth === void 0 || !validMaxWidths.includes(maxWidth)) {
        console.error(`max-width "${this.maxWidth}" is not valid`);
      }
      return `max-width-${maxWidth}`;
    };
    this.render = () => html9`<style>
        ${this._getDefaultStyles()}
        ${stringifyStyleObject(":host", this.getStyles())}
      </style>
      <div class="box ${this._getBoxClassName()}">
        <slot />
      </div>`;
  }
};
__decorateClass([
  property10({ attribute: "max-width" })
], BoxLayout$1.prototype, "maxWidth", 2);
BoxLayout$1 = __decorateClass([
  customElement("kobber-box-layout")
], BoxLayout$1);

// src/button/button-base/ButtonBase$1.ts
import { property as property11 } from "lit/decorators.js";
import { ifDefined as ifDefined6 } from "lit/directives/if-defined.js";
import { html as html10, literal } from "lit/static-html.js";

// src/base/kobber-element-with-icon.ts
import { state as state2 } from "lit/decorators.js";
var KobberElementWithIcon = class extends KobberElement {
  constructor() {
    super(...arguments);
    this._hasIcon = false;
    this._iconOnly = false;
  }
  connectedCallback() {
    super.connectedCallback();
    const hasSlot = Array.from(this.shadowRoot?.host.children ?? []).filter((element) => element.tagName === "SLOT").length > 0;
    const textContent = this.shadowRoot?.host.textContent?.trim();
    const hasOtherContentThanIcon = textContent !== "" || hasSlot;
    this._hasIcon = this.shadowRoot?.host.querySelector("[slot=icon]") !== null;
    this._iconOnly = !hasOtherContentThanIcon && this._hasIcon;
    this._label = this.getAttribute("aria-label");
    this.removeAttribute("aria-label");
    if (this._iconOnly && !this._label) {
      console.warn("aria-label is required for icon only buttons");
    }
  }
};
__decorateClass([
  state2()
], KobberElementWithIcon.prototype, "_hasIcon", 2);
__decorateClass([
  state2()
], KobberElementWithIcon.prototype, "_iconOnly", 2);
__decorateClass([
  state2()
], KobberElementWithIcon.prototype, "_label", 2);

// src/button/default-button/Button$1.core.ts
import { component as component8 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var defaultButtonName = "kobber-button";
var defaultButtonTokens = component8.button;
var defaultButtonColors = objectKeys(defaultButtonTokens.background.color);
var defaultButtonColorVariants = objectKeys(
  defaultButtonTokens.background.color.brand.secondary
);
var defaultButtonColorLevels = [
  ...objectKeys(defaultButtonTokens.background.color.brand),
  ...objectKeys(defaultButtonTokens.border.color.brand)
];

// src/button/button-base/ButtonBase$1.core.ts
var buttonClassNames = ({
  hasIcon = false,
  iconOnly = false,
  iconFirst = false,
  usedInOtherInteractive = false,
  isLink = false
}) => {
  const conditionalClassNames = [];
  if (hasIcon) {
    conditionalClassNames.push("kobber-button--icon");
    if (iconOnly) {
      conditionalClassNames.push("kobber-button--icon-only");
    } else if (iconFirst) {
      conditionalClassNames.push("kobber-button--icon-left");
    }
  }
  if (isLink) {
    conditionalClassNames.push("kobber-button--link");
  }
  if (usedInOtherInteractive) {
    conditionalClassNames.push("kobber-button--used-in-other-interactive");
  }
  return [defaultButtonName, ...conditionalClassNames];
};

// src/button/button-base/ButtonBase$1.styles.ts
import { component as component9, universal as universal6 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css13, unsafeCSS as unsafeCSS10 } from "lit";
var button = component9.button;
var createBaseButtonStyles = () => {
  return css13`
    .${unsafeCSS10("kobber-button")} {
      --icon-color: inherit;
      --background-color: transparent;
      ${resetButton()}
      position: relative;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      max-width: 100%;
      border: 1px solid transparent;
      background-color: var(--background-color);
      gap: var(${unsafeCSS10(button.gap)});
      padding-inline: var(${unsafeCSS10(button.padding.inline)});
      border-radius: var(${unsafeCSS10(button.border.radius)});
      height: var(${unsafeCSS10(button.size.height)});

      &.${unsafeCSS10("kobber-button--used-in-other-interactive")} {
        align-items: start;
        height: auto;
      }

      &[disabled],
      &.disabled {
        opacity: var(${unsafeCSS10(universal6.disabled.container.opacity)});
        cursor: auto;
      }

      &:focus-visible,
      &.focus {
        &:not([aria-disabled="true"]) {
          outline: none;
          box-shadow: 0 0 0 var(${unsafeCSS10(universal6.focus.border.width)})
            var(${unsafeCSS10(universal6.focus.border.color)});
        }
      }

      &.${unsafeCSS10("kobber-button--icon")} {
        --icon-width: var(${unsafeCSS10(button.icon.size)});
        --icon-height: var(${unsafeCSS10(button.icon.size)});
        color: var(--icon-color);

        &.${unsafeCSS10("kobber-button--icon-only")} {
          padding: 0;
          aspect-ratio: 1 / 1;
          min-width: var(
            ${unsafeCSS10(button.size.height)}
          ); /* Implements aspect-ratio, that does not always work in Safari. */
        }
      }

      &.${unsafeCSS10("kobber-button--link")} {
        text-decoration: none;
      }

      &:not(.${unsafeCSS10("kobber-button--icon-only")}) slot:not([name]) {
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
        display: block;
      }
    }
  `;
};
var baseButtonStyles = createBaseButtonStyles();
var buttonColorVariables = (iconColor, backgroundColor, hoverColor) => css13`
  --icon-color: var(${unsafeCSS10(iconColor)});
  ${unsafeCSS10(backgroundColor ? `--background-color: var(${backgroundColor});` : "")}
  ${hoverColor ? hoverEffectBackground(hoverColor) : hoverEffectUnderline()}`;
var hoverEffectBackground = (hoverColor) => css13`
  &:hover,
  &.hover {
    &:not([disabled]) {
      background-image: linear-gradient(0deg, var(${unsafeCSS10(hoverColor)}) 0%, var(${unsafeCSS10(hoverColor)}) 100%);
    }
  }`;
var paddingIconOnly = `${8 / 16}rem`;
var hoverEffectUnderline = () => css13`
  &:active,
  &.active,
  &:hover,
  &.hover {
    &:not([disabled]) {
      &::after {
        content: "";
        position: absolute;
        bottom: var(${unsafeCSS10(button.underline.padding.bottom)});
        bottom: 0.3rem; /* above token is based on using flexbox */
        border-bottom: var(${unsafeCSS10(button.border.width.hover)}) solid;
        right: var(${unsafeCSS10(button.padding.inline)});
        left: var(${unsafeCSS10(button.padding.inline)});
      }

      &.${unsafeCSS10("kobber-button--icon")} {
        &.${unsafeCSS10("kobber-button--icon-only")} {
          &::after {
            right: ${unsafeCSS10(paddingIconOnly)};
            left: ${unsafeCSS10(paddingIconOnly)};
          }
        }
      }
    }
  }`;
var getIconColor = (color, colorVariant, colorLevel) => {
  return universal6["text-label"].text.color[color]?.[isColorVariantException(color, colorLevel) ? colorVariant : invertColorVariant(colorVariant)];
};
var isColorVariantException = (color, colorLevel) => {
  if (colorLevel === "tertiary") {
    return true;
  }
  if (colorLevel === "secondary" && color && ["accent", "nostalgia", "nature", "romance", "thriller", "fantasy", "vacation"].includes(color)) {
    return true;
  }
  return false;
};

// src/button/button-base/ButtonBase$1.ts
var ButtonBase$1 = class extends KobberElementWithIcon {
  constructor() {
    super(...arguments);
    this._internals = this.attachInternals();
    // overridden in parent classes
    this.color = "brand";
    this.colorLevel = "primary";
    this.colorVariant = "tone-a";
    this.type = "button";
    this.disabled = false;
    this.iconFirst = false;
    this.usedInOtherInteractive = false;
    this.href = "";
    this.name = "";
    this.value = "";
  }
  static {
    this.styles = [component_styles_default, baseButtonStyles];
  }
  static {
    this.formAssociated = true;
  }
  /**
   * We usually invert the color variant for the nested TextLabel$1, but there are exceptions to this rule.
   */
  textLabelColorVariant() {
    return isColorVariantException(this.color, this.colorLevel) ? this.colorVariant ?? "tone-a" : invertColorVariant(this.colorVariant);
  }
  isLink() {
    return !!this.href;
  }
  handleClick(ev) {
    if (this.disabled) {
      ev.preventDefault();
      return;
    }
    const form = this._internals.form;
    if (!form) return;
    if (this.type === "submit") {
      form.requestSubmit();
      return;
    }
    if (this.type === "reset") {
      form.reset();
      return;
    }
  }
  render() {
    const isLink = this.isLink();
    const tag = isLink ? literal`a` : literal`button`;
    return html10`
      <${tag}
        class=${[
      ...buttonClassNames({
        hasIcon: this._hasIcon,
        iconOnly: this._iconOnly,
        iconFirst: this.iconFirst,
        usedInOtherInteractive: this.usedInOtherInteractive,
        isLink
      }),
      this.className
    ].join(" ")}
        data-color="${this.color}"
        data-color-level="${this.colorLevel}"
        data-color-variant="${this.colorVariant}"
        type="${this.type}"
        ?disabled=${isLink ? void 0 : this.disabled}
        href=${ifDefined6(isLink && !this.disabled ? this.href : void 0)}
        target=${ifDefined6(isLink ? this.target : void 0)}
        aria-disabled=${this.disabled ? "true" : "false"}
        aria-label=${ifDefined6(this._label)}
        tabindex=${this.disabled || this.usedInOtherInteractive ? "-1" : "0"}
        @click=${this.handleClick}
      >
      ${this.iconFirst ? html10`<slot name="icon"></slot>` : ""}
      ${!this._iconOnly ? html10`<kobber-text-label
          .color=${this.color}
          color-variant=${this.textLabelColorVariant()}
        >
          <slot></slot>
        </kobber-text-label>` : ""}
      ${!this.iconFirst ? html10`<slot name="icon"></slot>` : ""}
      </${tag}>
    `;
  }
};
__decorateClass([
  property11({ reflect: true })
], ButtonBase$1.prototype, "type", 2);
__decorateClass([
  property11({ type: Boolean, reflect: true })
], ButtonBase$1.prototype, "disabled", 2);
__decorateClass([
  property11({ type: Boolean, attribute: "icon-first" })
], ButtonBase$1.prototype, "iconFirst", 2);
__decorateClass([
  property11({ type: Boolean })
], ButtonBase$1.prototype, "usedInOtherInteractive", 2);
__decorateClass([
  property11()
], ButtonBase$1.prototype, "href", 2);
__decorateClass([
  property11()
], ButtonBase$1.prototype, "target", 2);
__decorateClass([
  property11()
], ButtonBase$1.prototype, "name", 2);
__decorateClass([
  property11()
], ButtonBase$1.prototype, "value", 2);

// src/button/default-button/Button$1.ts
import { property as property12 } from "lit/decorators.js";

// src/button/default-button/Button$1.styles.ts
import { css as css14, unsafeCSS as unsafeCSS11 } from "lit";
var createDefaultButtonStyles = () => css14`
.${unsafeCSS11("kobber-button")} {
  ${colorVariants2()}
}`;
var colorVariants2 = () => unsafeCSS11(
  defaultButtonColors.flatMap(
    (color) => defaultButtonColorVariants.flatMap(
      (colorVariant) => defaultButtonColorLevels.flatMap((colorLevel) => {
        const colorSelector = `[data-color="${color}"]`;
        const colorVariantSelector = `[data-color-variant="${colorVariant}"]`;
        const colorLevelSelector = `[data-color-level="${colorLevel}"]`;
        const backgroundColor = (
          // @ts-expect-error
          defaultButtonTokens.background.color[color]?.[colorLevel]?.[colorVariant]
        );
        return `
  &${colorSelector}${colorVariantSelector}${colorLevelSelector} {
   ${buttonColorVariables(getIconColor(color, colorVariant, colorLevel), backgroundColor?.fallback, backgroundColor?.hover)}
  }`;
      })
    )
  ).join("\n")
);
var defaultButtonStyles = createDefaultButtonStyles();

// src/button/default-button/Button$1.ts
var Button$1 = class extends ButtonBase$1 {
  constructor() {
    super(...arguments);
    this.color = "brand";
    this.colorLevel = "primary";
    this.colorVariant = "tone-a";
  }
};
Button$1.styles = [__superGet(Button$1, Button$1, "styles"), defaultButtonStyles];
__decorateClass([
  property12({ attribute: "color" })
], Button$1.prototype, "color", 2);
__decorateClass([
  property12({ attribute: "color-level" })
], Button$1.prototype, "colorLevel", 2);
__decorateClass([
  property12({ attribute: "color-variant" })
], Button$1.prototype, "colorVariant", 2);
Button$1 = __decorateClass([
  customElement(defaultButtonName)
], Button$1);

// src/layouts/card-layout/CardLayout$1.ts
import { ResizeController } from "@lit-labs/observers/resize-controller.js";
import { css as css15, html as html11, unsafeCSS as unsafeCSS12 } from "lit";
import { property as property13 } from "lit/decorators.js";

// src/layouts/card-layout/CardLayout$1.config.ts
var layout2 = {
  contentMaxWidth: 1344,
  gap: {
    "8-16": "clamp(0.5rem, calc(0.38rem + 0.63vw), 1rem)",
    "8-96": "clamp(0.5rem, calc(-0.88rem + 6.88vw), 6rem)"
  }
};
var validMaxColumns = [4, 6];
var maxInnerWidth = layout2.contentMaxWidth + 32;
var outerPadding = layout2.gap["8-16"];
var gap = layout2.gap["8-16"];
var minCardWidth = 208;
var minColumnWidth = `calc(${minCardWidth / 16}rem + ${gap})`;
var ValidAspectRatio$1Height = /* @__PURE__ */ ((ValidAspectRatio$1Height2) => {
  ValidAspectRatio$1Height2["Default"] = "default";
  return ValidAspectRatio$1Height2;
})(ValidAspectRatio$1Height || {});
var getAspectRatio$1HeightValue = (AspectRatio$1Height) => {
  switch (AspectRatio$1Height) {
    case "default" /* Default */:
      return 1.15;
  }
  return Number(AspectRatio$1Height);
};

// src/layouts/card-layout/CardLayout$1.ts
var getGridTemplateColumns = (maxColumns) => {
  return `repeat(
      auto-fill,
      minmax(
        min(
          100%,
          max(
            ${minColumnWidth},
            ${100 / maxColumns}%
          )
        ),
        1fr
      )
    )`;
};
var CardLayout$1 = class extends StyledLitElement {
  constructor() {
    super(...arguments);
    this._resizeController = new ResizeController(this, {
      callback: ([entry]) => entry
    });
    // When CSS container queries are supported everywhere, we can replace this with CSS.
    // Add `container-type: inline-size` to :host
    this._getMaxSpans = () => {
      if (!this._gapMeasurement) return;
      const gapWidth = this._gapMeasurement.getBoundingClientRect()?.width;
      const hostWidth = this._getHostWidth(gapWidth);
      if (hostWidth === void 0) return "";
      if (hostWidth < minCardWidth * 2 + gapWidth * 3) {
        return 1;
      }
      if (hostWidth < minCardWidth * 3 + gapWidth * 4) {
        return 2;
      }
      if (hostWidth < minCardWidth * 4 + gapWidth * 5) {
        return 3;
      }
      if (hostWidth < minCardWidth * 5 + gapWidth * 6) {
        return 4;
      }
      if (hostWidth < minCardWidth * 6 + gapWidth * 7) {
        return 5;
      }
      return 6;
    };
    this._getHostWidth = (gapWidth) => {
      const entry = this._resizeController.value;
      if (entry) {
        if (entry.borderBoxSize?.[0]?.inlineSize) {
          return entry.borderBoxSize[0].inlineSize;
        }
        return entry.contentRect.width + gapWidth;
      }
      return this.getBoundingClientRect()?.width;
    };
    this._maxColumns = 4;
    this._AspectRatio$1Height = "default" /* Default */;
    this.getAspectRatio$1HeightStyles = () => css15`
    ::slotted(kobber-card-layout-column-aspect-ratio) {
      --aspect-ratio-height: ${unsafeCSS12(getAspectRatio$1HeightValue(this.AspectRatio$1Height))};
    }
  `;
    this.render = () => {
      const styles = stringifyStyleObject(":host", this.getStyles());
      return html11`
      <style>
        ${styles}
        ${this.getAspectRatio$1HeightStyles()}
      </style>
      <div class="grid max-columns-${this._maxColumns}" style="--max-span: ${this._getMaxSpans()}">
        <slot />
      </div>
    `;
    };
  }
  connectedCallback() {
    super.connectedCallback();
    this._gapMeasurement = document.createElement("div");
    this._gapMeasurement.className = "gap-measurement";
    this.shadowRoot?.appendChild(this._gapMeasurement);
  }
  set maxColumns(value) {
    const number = typeof value === "number" ? value : parseInt(value);
    if (!validMaxColumns.includes(number)) {
      throw new Error(`Max columns must be ${validMaxColumns.join(" or ")}, received ${value}`);
    }
    this._maxColumns = number;
  }
  get maxColumns() {
    return this._maxColumns;
  }
  set AspectRatio$1Height(value) {
    if (!Object.values(ValidAspectRatio$1Height).includes(value) && Number.isNaN(value)) {
      throw new Error(`Aspect ratio height ${value} is not valid`);
    }
    this._AspectRatio$1Height = value;
  }
  get AspectRatio$1Height() {
    return this._AspectRatio$1Height;
  }
};
CardLayout$1.styles = css15`
    :host {
      box-sizing: border-box;
      display: grid;
      width: 100%;
      min-width: 0;
      justify-items: center;
      padding: ${unsafeCSS12(gap)} ${unsafeCSS12(outerPadding)};
    }

    :host *,
    :host *:before,
    :host *:after {
      box-sizing: inherit;
    }

    .grid {
      display: grid;
      width: 100%;
      min-width: calc(${minCardWidth / 16}rem + (2 * ${unsafeCSS12(gap)}));
      max-width: ${maxInnerWidth / 16}rem;
    }

    .max-columns-4 {
      grid-template-columns: ${unsafeCSS12(getGridTemplateColumns(4))};
    }

    .max-columns-6 {
      grid-template-columns: ${unsafeCSS12(getGridTemplateColumns(6))};
    }

    ::slotted(kobber-card-layout-column-aspect-ratio) {
      grid-column: span min(var(--span), var(--max-span));
      --aspect-ratio-width: min(var(--span), var(--max-span));
    }

    .gap-measurement {
      position: fixed;
      top: 0;
      left: 0;
      width: calc(${unsafeCSS12(gap)} * 2);
      pointer-events: none;
    }
  `;
__decorateClass([
  property13({ type: Number, attribute: "max-columns" })
], CardLayout$1.prototype, "maxColumns", 1);
__decorateClass([
  property13({ attribute: "aspect-ratio-height" })
], CardLayout$1.prototype, "AspectRatio$1Height", 1);
CardLayout$1 = __decorateClass([
  customElement("kobber-card-layout")
], CardLayout$1);

// src/layouts/card-layout/CardLayoutColumnAspectRatio$1$1.ts
import { css as css16, html as html12, LitElement as LitElement8, unsafeCSS as unsafeCSS13 } from "lit";
import { property as property14 } from "lit/decorators.js";
var CardLayoutColumnAspectRatio$1$1 = class extends LitElement8 {
  constructor() {
    super(...arguments);
    this.span = 1;
    this.getSpanCssVariable = () => css16`
    :host {
      --span: ${unsafeCSS13(this.span ? this.span.toString() : "1")};
    }
  `;
    this.render = () => html12`
    <style>
      ${this.getSpanCssVariable()}
    </style>
    <div class="aspect-ratio">
      <div class="aspect-ratio-absolute">
        <slot />
      </div>
    </div>
  `;
  }
};
CardLayoutColumnAspectRatio$1$1.styles = css16`
    :host {
      box-sizing: border-box;
      display: grid;
      min-width: 0;
      min-width: ${unsafeCSS13(minColumnWidth)};
      grid-column: span var(--span);
    }

    :host *,
    :host *:before,
    :host *:after {
      box-sizing: inherit;
    }

    .aspect-ratio {
      position: relative;
      padding-top: calc(var(--aspect-ratio-height) / calc(var(--aspect-ratio-width)) * 100%);
    }

    .aspect-ratio-absolute {
      display: grid;
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      padding: ${unsafeCSS13(gap)};
    }
  `;
__decorateClass([
  property14({ converter: responsiveValueConverter })
], CardLayoutColumnAspectRatio$1$1.prototype, "span", 2);
CardLayoutColumnAspectRatio$1$1 = __decorateClass([
  customElement("kobber-card-layout-column-aspect-ratio")
], CardLayoutColumnAspectRatio$1$1);

// src/carousel/Carousel$1.ts
import { ResizeController as ResizeController2 } from "@lit-labs/observers/resize-controller.js";
import { css as css17, html as html13, LitElement as LitElement9, unsafeCSS as unsafeCSS14 } from "lit";
import { property as property15, queryAssignedElements, state as state3 } from "lit/decorators.js";

// src/carousel/Carousel$1.config.ts
var layout3 = {
  gap: {
    "8-16": "clamp(0.5rem, calc(0.38rem + 0.63vw), 1rem)"
  }
};
var outerPadding2 = layout3.gap["8-16"];
var gap2 = layout3.gap["8-16"];
var minCardWidth2 = 208;

// src/carousel/Carousel$1.context.ts
var defaultContext = {
  previous: () => void 0,
  next: () => void 0,
  previousIsEnabled: true,
  nextIsEnabled: true
};
var context = n(Symbol("kobber-carousel"));

// src/carousel/Carousel$1.ts
var Carousel$1 = class extends LitElement9 {
  constructor() {
    super(...arguments);
    this.ariaRoleDescription = "Karusell";
    this._scrolledToLeft = 0;
    this._widthToScroll = 0;
    this._carouselFullWidth = 0;
    this._numberOfChildren = void 0;
    this._getTooFewItems = () => this._numberOfChildren && this._numberOfChildren < 3;
    this._getItemShrinkValue = () => this._getTooFewItems() ? -1 : 0;
    this._getItemShrinkWidthCalcBase = () => this._getTooFewItems() ? "50%" : "78%";
    this.provider = new i(this, {
      context,
      initialValue: defaultContext
    });
    this._resizeController = new ResizeController2(this, {
      callback: ([entry]) => entry
    });
    this._observeAllItemsForTeaserWidth = () => {
      const elementList = this._elementsContainer?.[0]?.children;
      if (!elementList || elementList.length === 0) {
        return;
      }
      const allItemsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("active");
              entry.target.setAttribute("aria-hidden", "false");
              entry.target.removeAttribute("tabindex");
            } else {
              entry.target.classList.remove("active");
              entry.target.setAttribute("aria-hidden", "true");
              entry.target.setAttribute("tabindex", "-1");
            }
          });
        },
        { root: document, threshold: 0.1 }
        // root: document must be specified for iOS 16.
      );
      for (let i2 = 0; i2 < elementList.length; i2++) {
        const element = elementList[i2];
        if (element) {
          allItemsObserver.observe(element);
        }
      }
    };
    this._observeSingleItemWithCallback = (item, callback) => {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.intersectionRatio === 1) {
              callback();
            }
          });
        },
        { root: document, threshold: 1 }
        // root: document must be specified for iOS 16.
      );
      if (item) {
        io.observe(item);
      }
    };
    this._getHostWidth = () => {
      const entry = this._resizeController.value;
      if (entry) {
        if (entry.borderBoxSize?.[0]?.inlineSize) {
          return entry.borderBoxSize[0].inlineSize;
        }
        return entry.contentRect.width;
      }
      return this.getBoundingClientRect()?.width;
    };
    // When CSS container queries are supported everywhere, we can replace this with CSS.
    // Add `container-type: inline-size` to :host
    this._getMaxSpans = () => {
      const hostWidth = this._getHostWidth();
      const gapWidth = 20;
      if (hostWidth < minCardWidth2 * 2 + gapWidth * 3) {
        return 1;
      }
      if (hostWidth < minCardWidth2 * 3 + gapWidth * 4) {
        return 2;
      }
      if (hostWidth < minCardWidth2 * 4 + gapWidth * 5) {
        return 3;
      }
      if (hostWidth < minCardWidth2 * 5 + gapWidth * 6) {
        return 4;
      }
      if (hostWidth < minCardWidth2 * 6 + gapWidth * 7) {
        return 5;
      }
      return 6;
    };
    this.previous = () => {
      const newScrolledToLeftValue = this._scrolledToLeft - this._widthToScroll;
      const minMovedToLeftValue = 0;
      if (newScrolledToLeftValue < minMovedToLeftValue) {
        this._scrolledToLeft = minMovedToLeftValue;
      } else {
        this._scrolledToLeft = newScrolledToLeftValue;
      }
      this.provider.setValue({
        ...this.provider.value,
        nextIsEnabled: true
      });
    };
    this.next = () => {
      const maxScrolledToLeftValue = this._carouselFullWidth - this._widthToScroll;
      const newScrolledToLeftValue = this._scrolledToLeft + this._widthToScroll;
      if (newScrolledToLeftValue > maxScrolledToLeftValue) {
        this._scrolledToLeft = maxScrolledToLeftValue;
      } else {
        this._scrolledToLeft = newScrolledToLeftValue;
      }
      this.provider.setValue({
        ...this.provider.value,
        previousIsEnabled: true
      });
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this._handleSlotchange = (e3) => {
      const childNodes = e3.target.assignedElements();
      this._numberOfChildren = childNodes[0].children.length;
      const carousel = this.shadowRoot?.querySelector(".carousel");
      this._carouselFullWidth = carousel?.scrollWidth ?? 0;
    };
    this.render = () => {
      return html13`
      <div class="wrapper">
        <div
          class="carousel ${this.provider.value.previousIsEnabled ? "has-previous-items" : ""}  ${this.provider.value.nextIsEnabled ? "has-next-items" : ""}"
          role="group"
          aria-roledescription="${this.ariaRoleDescription}"
          style="
          --horizontal-layout-column-shrink: ${this._getItemShrinkValue()};
          --horizontal-layout-column-width-calc-base: ${this._getItemShrinkWidthCalcBase()};
          --max-span: ${this._getMaxSpans()}; 
          --scrolled-to-left: -${this._scrolledToLeft}px;
        "
        >
          <slot @slotchange=${this._handleSlotchange}></slot>
          ${this._getTooFewItems() ? html13`` : html13`<div class="nav">
                <div class="nav-item">
                  <slot name="previous-button"></slot>
                </div>
                <div class="nav-item">
                  <slot name="next-button"></slot>
                </div>
              </div>`}
        </div>
      </div>
    `;
    };
  }
  connectedCallback() {
    super.connectedCallback();
    this.provider.setValue({
      previous: this.previous,
      next: this.next,
      previousIsEnabled: false,
      nextIsEnabled: true
    });
  }
  firstUpdated() {
    const body = document.querySelector("body");
    const storybookRoot = document.querySelector("#storybook-root");
    if (body) {
      body.style.overflowX = "hidden";
    }
    if (storybookRoot) {
      storybookRoot.style.overflowX = "hidden";
    }
    this._widthToScroll = this._getHostWidth();
    this._observeAllItemsForTeaserWidth();
    this._observeSingleItemWithCallback(this._elementsContainer?.[0]?.children[0], () => {
      this.provider.setValue({
        ...this.provider.value,
        previousIsEnabled: false,
        nextIsEnabled: true
      });
    });
    this._observeSingleItemWithCallback(
      this._elementsContainer?.[0]?.children[this._elementsContainer[0].children.length - 1],
      () => {
        this.provider.setValue({
          ...this.provider.value,
          previousIsEnabled: true,
          nextIsEnabled: false
        });
      }
    );
  }
};
Carousel$1.styles = css17`
    :host {
      box-sizing: border-box;
      display: grid;
      justify-items: center;
    }

    :host *,
    :host *:before,
    :host *:after {
      box-sizing: inherit;
    }

    .wrapper {
      display: grid;
    }

    .carousel {
      display: grid;
      overflow: visible;
      position: relative;
      min-width: calc(${minCardWidth2 / 16}rem + (2 * ${unsafeCSS14(gap2)}));
      max-width: 86rem;
    }

    .carousel.has-previous-items:before {
      position: absolute;
      z-index: 1; /* More than 0 to show, less than 2 to let previous button be clickable. */
      top: 0;
      right: 100%;
      bottom: -1em;
      left: -100%;
      content: "";
    }

    .carousel.has-next-items:after {
      position: absolute;
      z-index: 0; /* More than -1 to show, less than 1 to let previous button be clickable. */
      top: 0;
      right: -100%;
      bottom: 0;
      left: 100%;
      content: "";
    }

    .nav {
      position: absolute;
      z-index: 2;
      width: 100%;
      top: 50%;
      transform: translateY(-50%);
      display: grid;
      grid-template-columns: auto auto;
      justify-content: space-between;
      pointer-events: none;
    }

    .nav-item {
      pointer-events: auto;
    }
  `;
__decorateClass([
  property15({ attribute: "aria-role-description" })
], Carousel$1.prototype, "ariaRoleDescription", 2);
__decorateClass([
  state3()
], Carousel$1.prototype, "_scrolledToLeft", 2);
__decorateClass([
  state3()
], Carousel$1.prototype, "_widthToScroll", 2);
__decorateClass([
  state3()
], Carousel$1.prototype, "_carouselFullWidth", 2);
__decorateClass([
  state3()
], Carousel$1.prototype, "_numberOfChildren", 2);
__decorateClass([
  state3()
], Carousel$1.prototype, "_getTooFewItems", 2);
__decorateClass([
  state3()
], Carousel$1.prototype, "_getItemShrinkValue", 2);
__decorateClass([
  state3()
], Carousel$1.prototype, "_getItemShrinkWidthCalcBase", 2);
__decorateClass([
  queryAssignedElements()
], Carousel$1.prototype, "_elementsContainer", 2);
Carousel$1 = __decorateClass([
  customElement("kobber-carousel")
], Carousel$1);

// src/carousel/CarouselButton$1.ts
import { html as html14 } from "lit";
import "@gyldendal/kobber-icons/web-components";
var CarouselButton$1 = class extends Button$1 {
  constructor() {
    super(...arguments);
    this.context = defaultContext;
    this.render = () => {
      const { className, onClick, children, enabled, ariaLabel } = this._getSettings();
      return html14`
      <kobber-button
        aria-label=${ariaLabel}
        class=${className}
        @click="${(event) => {
        this.onclick?.(event);
        onClick();
      }}"
        ?disabled=${this.disabled || !enabled}
      >
        <slot></slot>
        ${children}
      </kobber-button>
    `;
    };
  }
  _getSettings() {
    const className = this.getAttribute("class");
    const ariaLabel = this.getAttribute("aria-label");
    const hasChildren = this._hasChildren();
    return this.slot === "previous-button" ? {
      className: className ?? "button button--previous",
      onClick: () => this.context.previous(),
      children: hasChildren ? void 0 : html14`<kobber-arrow_left slot="icon" />`,
      enabled: this.context.previousIsEnabled,
      ariaLabel: ariaLabel ?? "Forrige"
    } : {
      className: className ?? "button button--next",
      onClick: () => this.context.next(),
      children: hasChildren ? void 0 : html14`<kobber-arrow_right slot="icon" />`,
      enabled: this.context.nextIsEnabled,
      ariaLabel: ariaLabel ?? "Neste"
    };
  }
  _hasChildren() {
    const assignedNodes = this.shadowRoot?.querySelector("slot")?.assignedNodes();
    return assignedNodes && assignedNodes.length > 0;
  }
};
__decorateClass([
  c({ context, subscribe: true })
], CarouselButton$1.prototype, "context", 2);
CarouselButton$1 = __decorateClass([
  customElement("kobber-carousel-button")
], CarouselButton$1);

// src/checkbox/checkbox-group/CheckboxGroup$1.ts
import { property as property17, query as query2, state as state4 } from "lit/decorators.js";
import { ifDefined as ifDefined7 } from "lit/directives/if-defined.js";
import { html as html15, unsafeStatic as unsafeStatic2 } from "lit/static-html.js";

// src/base/internal/form.ts
var formCollections = /* @__PURE__ */ new WeakMap();
var reportValidityOverloads = /* @__PURE__ */ new WeakMap();
var checkValidityOverloads = /* @__PURE__ */ new WeakMap();
var userInteractedControls = /* @__PURE__ */ new WeakSet();
var interactions = /* @__PURE__ */ new WeakMap();
var FormControlController = class {
  constructor(host, options) {
    this.handleFormData = (event) => {
      const disabled = this.options.disabled(this.host);
      const name = this.options.name(this.host);
      const value = this.options.value(this.host);
      const isButton3 = this.host.tagName.toLowerCase() === "kobber-button";
      if (this.host.isConnected && !disabled && !isButton3 && typeof name === "string" && name.length > 0 && typeof value !== "undefined") {
        if (Array.isArray(value)) {
          value.forEach((val) => {
            event.formData.append(name, val.toString());
          });
        } else {
          event.formData.append(name, value.toString());
        }
      }
    };
    this.handleFormSubmit = (event) => {
      const disabled = this.options.disabled(this.host);
      const reportValidity = this.options.reportValidity;
      if (this.form && !this.form.noValidate) {
        formCollections.get(this.form)?.forEach((control) => {
          this.setUserInteracted(control, true);
        });
      }
      if (this.form && !this.form.noValidate && !disabled && !reportValidity(this.host)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };
    this.handleFormReset = () => {
      this.options.setValue(this.host, this.options.defaultValue(this.host));
      this.setUserInteracted(this.host, false);
      interactions.set(this.host, []);
    };
    this.handleInteraction = (event) => {
      const emittedEvents = interactions.get(this.host) ?? [];
      if (!emittedEvents.includes(event.type)) {
        emittedEvents.push(event.type);
      }
      if (emittedEvents.length === this.options.assumeInteractionOn.length) {
        this.setUserInteracted(this.host, true);
      }
    };
    this.checkFormValidity = () => {
      if (this.form && !this.form.noValidate) {
        const elements = this.form.querySelectorAll("*");
        for (const element of elements) {
          if (typeof element.checkValidity === "function") {
            if (!element.checkValidity()) {
              return false;
            }
          }
        }
      }
      return true;
    };
    this.reportFormValidity = () => {
      if (this.form && !this.form.noValidate) {
        const elements = this.form.querySelectorAll("*");
        for (const element of elements) {
          if (typeof element.reportValidity === "function") {
            if (!element.reportValidity()) {
              return false;
            }
          }
        }
      }
      return true;
    };
    this.host = host;
    this.host.addController(this);
    this.options = {
      form: (input) => {
        const formId = input.form;
        if (formId) {
          const root = input.getRootNode();
          const form = root.querySelector(`#${formId}`);
          if (form) {
            return form;
          }
        }
        return input.closest("form");
      },
      name: (input) => input.name,
      value: (input) => input.value,
      defaultValue: (input) => input.defaultValue,
      disabled: (input) => input.disabled ?? false,
      reportValidity: (input) => typeof input.reportValidity === "function" ? input.reportValidity() : true,
      checkValidity: (input) => typeof input.checkValidity === "function" ? input.checkValidity() : true,
      setValue: (input, value) => {
        input.value = value;
        return value;
      },
      assumeInteractionOn: ["input"],
      ...options
    };
  }
  hostConnected() {
    const form = this.options.form(this.host);
    if (form) {
      this.attachForm(form);
    }
    interactions.set(this.host, []);
    this.options.assumeInteractionOn.forEach((event) => {
      this.host.addEventListener(event, this.handleInteraction);
    });
  }
  hostDisconnected() {
    this.detachForm();
    interactions.delete(this.host);
    this.options.assumeInteractionOn.forEach((event) => {
      this.host.removeEventListener(event, this.handleInteraction);
    });
  }
  hostUpdated() {
    const form = this.options.form(this.host);
    if (!form) {
      this.detachForm();
    }
    if (form && this.form !== form) {
      this.detachForm();
      this.attachForm(form);
    }
    if (this.host.hasUpdated) {
      this.setValidity(this.host.validity.valid);
    }
  }
  attachForm(form) {
    if (form) {
      this.form = form;
      if (formCollections.has(this.form)) {
        formCollections.get(this.form)?.add(this.host);
      } else {
        formCollections.set(this.form, /* @__PURE__ */ new Set([this.host]));
      }
      this.form.addEventListener("formdata", this.handleFormData);
      this.form.addEventListener("submit", this.handleFormSubmit);
      this.form.addEventListener("reset", this.handleFormReset);
      if (!reportValidityOverloads.has(this.form)) {
        reportValidityOverloads.set(this.form, this.form.reportValidity);
        this.form.reportValidity = () => this.reportFormValidity();
      }
      if (!checkValidityOverloads.has(this.form)) {
        checkValidityOverloads.set(this.form, this.form.checkValidity);
        this.form.checkValidity = () => this.checkFormValidity();
      }
    } else {
      this.form = void 0;
    }
  }
  detachForm() {
    if (!this.form) return;
    const formCollection = formCollections.get(this.form);
    if (!formCollection) {
      return;
    }
    formCollection.delete(this.host);
    if (formCollection.size <= 0) {
      this.form.removeEventListener("formdata", this.handleFormData);
      this.form.removeEventListener("submit", this.handleFormSubmit);
      this.form.removeEventListener("reset", this.handleFormReset);
      if (reportValidityOverloads.has(this.form)) {
        this.form.reportValidity = reportValidityOverloads.get(this.form);
        reportValidityOverloads.delete(this.form);
      }
      if (checkValidityOverloads.has(this.form)) {
        this.form.checkValidity = checkValidityOverloads.get(this.form);
        checkValidityOverloads.delete(this.form);
      }
      this.form = void 0;
    }
  }
  setUserInteracted(el, hasInteracted) {
    if (hasInteracted) {
      userInteractedControls.add(el);
    } else {
      userInteractedControls.delete(el);
    }
    el.requestUpdate();
  }
  doAction(type, submitter) {
    if (this.form) {
      const button2 = document.createElement("button");
      button2.type = type;
      button2.style.position = "absolute";
      button2.style.width = "0";
      button2.style.height = "0";
      button2.style.clipPath = "inset(50%)";
      button2.style.overflow = "hidden";
      button2.style.whiteSpace = "nowrap";
      if (submitter) {
        button2.name = submitter.name;
        button2.value = submitter.value;
        ["formaction", "formenctype", "formmethod", "formnovalidate", "formtarget"].forEach(
          (attr) => {
            if (submitter.hasAttribute(attr)) {
              button2.setAttribute(attr, submitter.getAttribute(attr));
            }
          }
        );
      }
      this.form.append(button2);
      button2.click();
      button2.remove();
    }
  }
  /** Returns the associated `<form>` element, if one exists. */
  getForm() {
    return this.form ?? null;
  }
  /** Resets the form, restoring all the control to their default value */
  reset(submitter) {
    this.doAction("reset", submitter);
  }
  /** Submits the form, triggering validation and form data injection. */
  submit(submitter) {
    this.doAction("submit", submitter);
  }
  /**
   * Synchronously sets the form control's validity. Call this when you know the future validity but need to update
   * the host element immediately, i.e. before Lit updates the component in the next update.
   */
  setValidity(isValid) {
    const host = this.host;
    const hasInteracted = Boolean(userInteractedControls.has(host));
    const required = Boolean(host.required);
    host.toggleAttribute("data-required", required);
    host.toggleAttribute("data-optional", !required);
    host.toggleAttribute("data-invalid", !isValid);
    host.toggleAttribute("data-valid", isValid);
    host.toggleAttribute("data-user-invalid", !isValid && hasInteracted);
    host.toggleAttribute("data-user-valid", isValid && hasInteracted);
  }
  /**
   * Updates the form control's validity based on the current value of `host.validity.valid`. Call this when anything
   * that affects constraint validation changes so the component receives the correct validity states.
   */
  updateValidity() {
    const host = this.host;
    this.setValidity(host.validity.valid);
  }
  /**
   * Dispatches a non-bubbling, cancelable custom event of type `sl-invalid`.
   * If the `sl-invalid` event will be cancelled then the original `invalid`
   * event (which may have been passed as argument) will also be cancelled.
   * If no original `invalid` event has been passed then the `sl-invalid`
   * event will be cancelled before being dispatched.
   */
  emitInvalidEvent(originalInvalidEvent) {
    const slInvalidEvent = new CustomEvent("invalid", {
      bubbles: false,
      composed: false,
      cancelable: true,
      detail: {}
    });
    if (!originalInvalidEvent) {
      slInvalidEvent.preventDefault();
    }
    if (!this.host.dispatchEvent(slInvalidEvent)) {
      originalInvalidEvent?.preventDefault();
    }
  }
};
var validValidityState = Object.freeze({
  badInput: false,
  customError: false,
  patternMismatch: false,
  rangeOverflow: false,
  rangeUnderflow: false,
  stepMismatch: false,
  tooLong: false,
  tooShort: false,
  typeMismatch: false,
  valid: true,
  valueMissing: false
});
var valueMissingValidityState = Object.freeze({
  ...validValidityState,
  valid: false,
  valueMissing: true
});
var customErrorValidityState = Object.freeze({
  ...validValidityState,
  valid: false,
  customError: true
});

// src/base/internal/shoelace-element.ts
import { LitElement as LitElement10 } from "lit";
import { property as property16 } from "lit/decorators.js";
var _ShoelaceElement = class _ShoelaceElement extends LitElement10 {
  constructor() {
    super();
    this.dir = "";
    this.lang = "";
    Object.entries(this.constructor.dependencies).forEach(
      ([name, component26]) => {
        this.constructor.define(name, component26);
      }
    );
  }
  emit(name, options) {
    const event = new CustomEvent(name, {
      bubbles: true,
      cancelable: false,
      composed: true,
      detail: {},
      ...options
    });
    this.dispatchEvent(event);
    return event;
  }
  static {
    this.version = "2.14.0";
  }
  static define(name, elementConstructor = _ShoelaceElement, options = {}) {
    const currentlyRegisteredConstructor = customElements.get(name);
    if (!currentlyRegisteredConstructor) {
      customElements.define(
        name,
        class extends elementConstructor {
        },
        options
      );
      return;
    }
    let newVersion = " (unknown version)";
    let existingVersion = newVersion;
    if ("version" in elementConstructor && elementConstructor.version) {
      newVersion = ` v${elementConstructor.version}`;
    }
    if ("version" in currentlyRegisteredConstructor && currentlyRegisteredConstructor.version) {
      existingVersion = ` v${currentlyRegisteredConstructor.version}`;
    }
    if (newVersion && existingVersion && newVersion === existingVersion) {
      return;
    }
    console.warn(
      `Attempted to register <${name}>${newVersion}, but <${name}>${existingVersion} has already been registered.`
    );
  }
  static {
    this.dependencies = {};
  }
};
__decorateClass([
  property16()
], _ShoelaceElement.prototype, "dir", 2);
__decorateClass([
  property16()
], _ShoelaceElement.prototype, "lang", 2);
var ShoelaceElement = _ShoelaceElement;

// src/checkbox/Checkbox.core.ts
import { component as component10 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var checkboxGroupName = "kobber-checkbox-group";
var checkboxWrapperClassName = "wrapper";
var checkboxInputName = "kobber-checkbox-input";
var nativeCheckboxInputClassName = "native-input";
var inputLabelClassName = "label";
var inputControlClassName = "control";
var checkboxTokens = component10._checkbox;
var indicatorTokens = component10._checkbox.indicator;
var checkboxInnerTokens = component10.checkbox;
var checkboxColors = objectKeys(component10._checkbox.indicator.border.color);

// src/checkbox/checkbox-group/CheckboxGroup$1.styles.ts
import { css as css18, unsafeCSS as unsafeCSS15 } from "lit";
var createCheckboxGroupStyles = () => {
  return css18`
    .${unsafeCSS15("kobber-checkbox-group")} {
      display: flex;
      flex-direction: column;
      padding: 0;
      gap: var(${unsafeCSS15(checkboxTokens["container-right"].gap)});
      border: none;
    }
    .default-slot {
      display: flex;
      flex-wrap: wrap;

      
      [data-orientation="${unsafeCSS15("vertical")}"] & {
        flex-direction: column;
        gap: var(${unsafeCSS15(checkboxInnerTokens["input-container"].gap.list)});
        [data-type="hierarchical"] & {
          padding-left: var(${unsafeCSS15(checkboxInnerTokens["inner-input-container"].padding.left)});
        }
      }
      [data-orientation="${unsafeCSS15("horizontal")}"] & {
        gap: var(${unsafeCSS15(checkboxInnerTokens["input-container"].gap.row)});
      }
    }
  `;
};
var checkboxGroupStyles = createCheckboxGroupStyles();

// src/checkbox/checkbox-group/CheckboxGroup$1.ts
var CheckboxGroup$1 = class extends ShoelaceElement {
  constructor() {
    super(...arguments);
    this.inputsCommonName = "";
    this.validationMessage = "";
    this.formControlController = new FormControlController(this);
    this.customValidityMessage = "";
    this.type = "equal";
    this.hierarchicalCheckboxLabel = "";
    this.label = "";
    this.name = "option";
    this.orientation = "vertical";
    this.names = [];
    this.allBoxesAreChecked = false;
    this.hierarchicalCheckboxIsChecked = "unchecked";
    this.someButNotAllBoxesAreChecked = false;
    this.form = "";
    this.required = false;
  }
  /** Gets the validity state object */
  get validity() {
    const isRequiredAndEmpty = this.required && !this.names;
    const hasCustomValidityMessage = this.customValidityMessage !== "";
    if (hasCustomValidityMessage) {
      return customErrorValidityState;
    } else if (isRequiredAndEmpty) {
      return valueMissingValidityState;
    }
    return validValidityState;
  }
  connectedCallback() {
    super.connectedCallback();
  }
  firstUpdated() {
    this.formControlController.updateValidity();
  }
  getAllCheckboxes() {
    return [...this.querySelectorAll(checkboxInputName)];
  }
  /**
   * Populate name/value pairs array?
   */
  async syncCheckboxElements() {
    const checkboxes = this.getAllCheckboxes();
    const numberOfNotDisabledCheckboxes = checkboxes.filter((box) => !box.disabled).length;
    await Promise.all(
      // Sync the checked state and size
      checkboxes.map(async (checkbox) => {
        await checkbox.updateComplete;
        if (checkbox.singleInputName) {
          const index = this.names.indexOf(checkbox.singleInputName);
          if (checkbox.checkedOrIndeterminate === "checked") {
            if (index < 0) {
              this.names.push(checkbox.singleInputName);
            }
          } else if (index > -1) {
            this.names.splice(index, 1);
          }
        }
      })
    );
    if (this.names.length > 0) {
      if (numberOfNotDisabledCheckboxes === this.names.length) {
        this.allBoxesAreChecked = true;
        this.someButNotAllBoxesAreChecked = false;
      } else {
        this.allBoxesAreChecked = false;
        this.someButNotAllBoxesAreChecked = true;
      }
    } else {
      this.allBoxesAreChecked = false;
      this.someButNotAllBoxesAreChecked = false;
    }
  }
  syncCheckboxes() {
    if (customElements.get(checkboxInputName)) {
      this.syncCheckboxElements();
      return;
    }
    if (customElements.get(checkboxInputName)) {
      this.syncCheckboxElements();
    } else {
      customElements.whenDefined(checkboxInputName).then(() => this.syncCheckboxes());
    }
  }
  /** Checks for validity but does not show a validation message. Returns `true` when valid and `false` when invalid. */
  checkValidity() {
    const isRequiredAndEmpty = this.required && !this.names;
    const hasCustomValidityMessage = this.customValidityMessage !== "";
    if (isRequiredAndEmpty || hasCustomValidityMessage) {
      this.formControlController.emitInvalidEvent();
      return false;
    }
    return true;
  }
  /** Gets the associated form, if one exists. */
  getForm() {
    return this.formControlController.getForm();
  }
  /** Checks for validity and shows the browser's validation message if the control is invalid. */
  reportValidity() {
    const isValid = this.validity.valid;
    this.formControlController.setValidity(isValid);
    return isValid;
  }
  /** Sets a custom validation message. Pass an empty string to restore validity. */
  setCustomValidity(message = "") {
    this.customValidityMessage = message;
    this.formControlController.updateValidity();
  }
  async handleHierarchicalCheckboxClick(e3) {
    e3.preventDefault();
    this.hierarchicalCheckboxIsChecked = this.hierarchicalCheckboxIsChecked === "checked" ? "unchecked" : "checked";
    const checkboxes = this.getAllCheckboxes();
    await Promise.all(
      // Sync the checked state and size
      checkboxes.map(async (checkbox) => {
        await checkbox.updateComplete;
        if (!checkbox.disabled) {
          checkbox.checkedOrIndeterminate = this.hierarchicalCheckboxIsChecked === "checked" ? "checked" : "unchecked";
        }
        console.log(`checkbox`);
        console.log(checkbox);
      })
    );
    this.syncCheckboxElements();
  }
  render() {
    const isHierarchical = this.type === "hierarchical";
    const hierarchicalCheckbox = isHierarchical ? html15`<${unsafeStatic2(checkboxInputName)}
        checked=${this.allBoxesAreChecked ? "checked" : this.someButNotAllBoxesAreChecked ? "indeterminate" : "unchecked"} 
        @click=${this.handleHierarchicalCheckboxClick}
        >
          ${this.hierarchicalCheckboxLabel}
        </${unsafeStatic2(checkboxInputName)}>` : "";
    const defaultSlot = html15`
      <slot class="default-slot" @slotchange=${this.syncCheckboxes} @click=${this.syncCheckboxes}></slot>
    `;
    return html15`
      <fieldset
        class="${checkboxGroupName}"
        data-type="${ifDefined7(this.type)}"
      >
        <legend>
          <slot name="label">${this.label}</slot>
        </legend>

        ${hierarchicalCheckbox}
        <div data-orientation="${ifDefined7(this.orientation)}">${defaultSlot}</div>
        
      </fieldset>
    `;
  }
};
CheckboxGroup$1.styles = [component_styles_default, checkboxGroupStyles];
__decorateClass([
  query2("slot:not([name])")
], CheckboxGroup$1.prototype, "defaultSlot", 2);
__decorateClass([
  property17()
], CheckboxGroup$1.prototype, "type", 2);
__decorateClass([
  property17({ attribute: "hierarchical-checkboxbox-label" })
], CheckboxGroup$1.prototype, "hierarchicalCheckboxLabel", 2);
__decorateClass([
  property17()
], CheckboxGroup$1.prototype, "label", 2);
__decorateClass([
  property17({ attribute: "inputs-common-name" })
], CheckboxGroup$1.prototype, "name", 2);
__decorateClass([
  property17()
], CheckboxGroup$1.prototype, "orientation", 2);
__decorateClass([
  state4()
], CheckboxGroup$1.prototype, "names", 2);
__decorateClass([
  state4()
], CheckboxGroup$1.prototype, "allBoxesAreChecked", 2);
__decorateClass([
  state4()
], CheckboxGroup$1.prototype, "hierarchicalCheckboxIsChecked", 2);
__decorateClass([
  state4()
], CheckboxGroup$1.prototype, "someButNotAllBoxesAreChecked", 2);
__decorateClass([
  property17({ reflect: true })
], CheckboxGroup$1.prototype, "form", 2);
__decorateClass([
  property17({ type: Boolean, reflect: true })
], CheckboxGroup$1.prototype, "required", 2);
CheckboxGroup$1 = __decorateClass([
  customElement(checkboxGroupName)
], CheckboxGroup$1);

// src/checkbox/checkbox-input/CheckboxInput$1.ts
import { property as property18, query as query3 } from "lit/decorators.js";
import { ifDefined as ifDefined8 } from "lit/directives/if-defined.js";
import { live } from "lit/directives/live.js";
import { html as html19, unsafeStatic as unsafeStatic3 } from "lit/static-html.js";

// src/base/internal/default-value.ts
import { defaultConverter } from "lit";
var defaultValue = (propertyName = "value") => (proto, key) => {
  const ctor = proto.constructor;
  const attributeChangedCallback = ctor.prototype.attributeChangedCallback;
  ctor.prototype.attributeChangedCallback = function(name, old, value) {
    const options = ctor.getPropertyOptions(propertyName);
    const attributeName = typeof options.attribute === "string" ? options.attribute : propertyName;
    if (name === attributeName) {
      const converter = options.converter || defaultConverter;
      const fromAttribute = typeof converter === "function" ? converter : converter?.fromAttribute ?? defaultConverter.fromAttribute;
      const newValue = fromAttribute?.(value, options.type);
      if (this[propertyName] !== newValue) {
        this[key] = newValue;
      }
    }
    attributeChangedCallback.call(this, name, old, value);
  };
};

// src/base/internal/slot.ts
var HasSlotController = class {
  constructor(host, ...slotNames) {
    this.slotNames = [];
    this.handleSlotChange = (event) => {
      const slot = event.target;
      if (this.slotNames.includes("[default]") && !slot.name || slot.name && this.slotNames.includes(slot.name)) {
        this.host.requestUpdate();
      }
    };
    this.host = host;
    host.addController(this);
    this.slotNames = slotNames;
  }
  hasDefaultSlot() {
    return [...this.host.childNodes].some((node) => {
      if (node.nodeType === node.TEXT_NODE && node.textContent?.trim() !== "") {
        return true;
      }
      if (node.nodeType === node.ELEMENT_NODE) {
        const el = node;
        const tagName = el.tagName.toLowerCase();
        if (tagName === "sl-visually-hidden") {
          return false;
        }
        if (!el.hasAttribute("slot")) {
          return true;
        }
      }
      return false;
    });
  }
  hasNamedSlot(name) {
    return this.host.querySelector(`:scope > [slot="${name}"]`) !== null;
  }
  test(slotName) {
    return slotName === "[default]" ? this.hasDefaultSlot() : this.hasNamedSlot(slotName);
  }
  hostConnected() {
    this.host.shadowRoot?.addEventListener("slotchange", this.handleSlotChange);
  }
  hostDisconnected() {
    this.host.shadowRoot?.removeEventListener("slotchange", this.handleSlotChange);
  }
};

// src/base/internal/watch.ts
function watch(propertyName, options) {
  const resolvedOptions = {
    waitUntilFirstUpdate: false,
    ...options
  };
  return (proto, decoratedFnName) => {
    const { update } = proto;
    const watchedProperties = Array.isArray(propertyName) ? propertyName : [propertyName];
    proto.update = function(changedProps) {
      watchedProperties.forEach((property44) => {
        const key = property44;
        if (changedProps.has(key)) {
          const oldValue = changedProps.get(key);
          const newValue = this[key];
          if (oldValue !== newValue) {
            if (!resolvedOptions.waitUntilFirstUpdate || this.hasUpdated) {
              this[decoratedFnName](oldValue, newValue);
            }
          }
        }
      });
      update.call(this, changedProps);
    };
  };
}

// src/checkbox/checkbox-input/checkboxInput.styles.ts
import { universal as universal7 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css19, unsafeCSS as unsafeCSS16 } from "lit";
var createCheckboxStyles = () => {
  return css19`
    .${unsafeCSS16("wrapper")} {
      --control-outline-color: transparent;
      --icon-width: 1.2em;
      --icon-height: var(--icon-width);
      display: flex;
      flex-direction: column;
      gap: 0 var(${unsafeCSS16(checkboxTokens["container-right"].gap)});
    }

    .${unsafeCSS16("kobber-checkbox-input")} {
      display: flex;
      gap: var(${unsafeCSS16(checkboxTokens.gap)});
      justify-content: start;
      align-items: center;
      cursor: pointer;
      padding: var(${unsafeCSS16(checkboxTokens.padding)});

      ${colorStyles()}
      ${inputStates()}
    }

    .${unsafeCSS16("label")} {
      display: block;

      font-size: var(--typography-font-size);
      font-family: var(--typography-font-family);
      font-weight: var(--typography-font-weight);
      font-style: var(--typography-font-style);
      font-stretch: var(--typography-font-stretch);
      line-height: var(--typography-line-height);

      ${unsafeCSS16(getTypographyStyles("text-label"))}
    }

    .${unsafeCSS16("control")} {
      width: var(${unsafeCSS16(indicatorTokens.size.width)});
      height: var(${unsafeCSS16(indicatorTokens.size.height)});
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: var(${unsafeCSS16(checkboxTokens.outline.border.radius)});
      :host(:not(.disabled[checked="checked"], .disabled[checked="indeterminate"])) &, 
      :host(:not([disabled][checked="checked"], [disabled][checked="indeterminate"])) & {
        border: var(${unsafeCSS16(indicatorTokens.border.width)}) solid var(--control-border-color);
      }
      outline: var(${unsafeCSS16(checkboxTokens.outline.border.width)}) solid var(--control-outline-color);
      color: var(--color);
      flex-shrink: 0;
      background-color: var(--control-background-color);
      transition: var(--transition-time) outline;
    }

    .${unsafeCSS16("control--shape")} {
      display: flex;
      align-items: center;
    }

    .${unsafeCSS16("native-input")} {
      pointer-events: none;
    }
  `;
};
var colorStyles = () => {
  const colors = checkboxColors.flatMap((color) => {
    return css19`
      ${unsafeCSS16(`&[data-color="${color}"]`)} {
        --color: var(${unsafeCSS16(indicatorTokens.shape.color[color])});
        ${statesPerColor(color)}
      }
    `;
  });
  return unsafeCSS16(colors.join("\n"));
};
var statesPerColor = (color) => {
  const outlineColor = checkboxTokens.outline.border.color[color];
  const borderColor = indicatorTokens.border.color[color];
  const bgColor = indicatorTokens.background.color[color];
  return css19`
    --control-border-color: var(
      ${unsafeCSS16(borderColor.idle)}
    ); /* Must be first, to enable being overridden by non-idle styles. */

    :host(.hover) &,
    :host(:hover) & {
      :host(:not(.disabled, [disabled])) & {
        --control-outline-color: var(${unsafeCSS16(outlineColor.hover)});
        --control-border-color: var(${unsafeCSS16(borderColor.hover)});
      }
    }

    :host(.active) &,
    :host(:active) & {
      :host(:not(.disabled, [disabled])) & {
        --control-outline-color: var(${unsafeCSS16(outlineColor.active)});
        --control-border-color: var(${unsafeCSS16(borderColor.active)});
      }
    }

    :host(.focus) &,
    &:has(> input:focus-visible) {
      :host(:not(.disabled, [disabled])) & {
        outline: none;
        box-shadow: 0 0 0 var(${unsafeCSS16(universal7.focus.border.width)})
          var(${unsafeCSS16(universal7.focus.border.color)});
        border-radius: var(${unsafeCSS16(universal7.focus.border.radius.small)});
        --control-border-color: var(${unsafeCSS16(borderColor.focus)});
      }
    }

    :host([checked="checked"]) &, 
    :host([checked="indeterminate"]) & {
      :host(:not(.hover, :hover, .active, :active, .disabled, [disabled])) & {
        --control-background-color: var(${unsafeCSS16(bgColor.idle)});
      }
      :host([disabled]) & {
        --control-background-color: var(${unsafeCSS16(bgColor.disabled)});
      }
    }
  `;
};
var inputStates = () => {
  return css19`
    :host([disabled]) &,
    &.disabled {
      opacity: var(${unsafeCSS16(universal7.disabled.container.opacity)});
      cursor: auto;
    }
  `;
};
var checkboxStyles = createCheckboxStyles();

// src/checkbox/checkbox-input/CheckboxInput$1.ts
import { HTMLElement } from "@lit-labs/ssr-dom-shim";

// src/base/internal/icons/form-checked/index.ts
import { LitElement as LitElement11 } from "lit";
import { html as html16 } from "lit/static-html.js";

// src/base/internal/icons/form-checked/index.styles.ts
import { css as css20 } from "lit";
var createIconStyles = () => {
  return css20`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
    }
    svg {
      display: block;
      width: var(--icon-width, 1em);
      height: var(--icon-height, 1em);
    }
  `;
};
var _formCheckedIconStyles = createIconStyles();

// src/base/internal/icons/form-checked/index.ts
var iconFormCheckedName = "icon-form_checked";
var IconFormChecked = class extends LitElement11 {
  render() {
    return html16` <svg viewBox="0 0 20 20" role="presentation">
      <path
        d="M9.14153 15.3415C8.89822 15.3422 8.65719 15.2946 8.4324 15.2015C8.20762 15.1084 8.00355 14.9716 7.83203 14.799L4.51603 11.4825C4.34678 11.3061 4.21409 11.0979 4.12562 10.87C4.03715 10.6421 3.99464 10.3989 4.00054 10.1545C4.00644 9.91013 4.06064 9.6693 4.16001 9.44592C4.25938 9.22255 4.40196 9.02104 4.57953 8.853C4.92372 8.5262 5.38042 8.34431 5.85503 8.345C6.33153 8.345 6.78403 8.525 7.13003 8.852L8.03553 9.75725L8.94103 10.6625L12.6315 5.742C12.8053 5.5119 13.0299 5.32516 13.2879 5.19643C13.5459 5.06769 13.8302 5.00046 14.1185 5C14.522 5 14.906 5.128 15.229 5.37C15.4245 5.51558 15.5892 5.6985 15.7135 5.90818C15.8377 6.11786 15.9192 6.35012 15.953 6.5915C15.9884 6.83274 15.9755 7.07859 15.915 7.3148C15.8546 7.55101 15.7479 7.77287 15.601 7.9675L10.6275 14.6C10.454 14.83 10.2295 15.0167 9.97165 15.1453C9.71382 15.274 9.42968 15.3411 9.14153 15.3415Z"
        fill="currentColor"
      ></path>
    </svg>`;
  }
};
IconFormChecked.styles = [_formCheckedIconStyles];
IconFormChecked = __decorateClass([
  customElement(iconFormCheckedName)
], IconFormChecked);

// src/base/internal/icons/form-indeterminate/index.ts
import { LitElement as LitElement12 } from "lit";
import { html as html17 } from "lit/static-html.js";

// src/base/internal/icons/form-indeterminate/index.styles.ts
import { css as css21 } from "lit";
var createIconStyles2 = () => {
  return css21`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
    }
    svg {
      display: block;
      width: var(--icon-width, 1em);
      height: var(--icon-height, 1em);
    }
  `;
};
var _formIndeterminateIconStyles = createIconStyles2();

// src/base/internal/icons/form-indeterminate/index.ts
var iconFormIndeterminateName = "icon-form_indeterminate";
var IconFormIndeterminate = class extends LitElement12 {
  render() {
    return html17` <svg viewBox="0 0 20 20" role="presentation">
      <path d="M6 10H14" stroke="currentColor" stroke-width="4" stroke-linecap="round"></path>
    </svg>`;
  }
};
IconFormIndeterminate.styles = [_formIndeterminateIconStyles];
IconFormIndeterminate = __decorateClass([
  customElement(iconFormIndeterminateName)
], IconFormIndeterminate);

// src/base/internal/icons/form-radio/index.ts
import { LitElement as LitElement13 } from "lit";
import { html as html18 } from "lit/static-html.js";

// src/base/internal/icons/form-radio/index.styles.ts
import { css as css22 } from "lit";
var createIconStyles3 = () => {
  return css22`
    :host {
      display: block;
      transform: translate(1px, 1px); /* Necessary for Safari */
      width: 100%;
      height: 100%;
    }
    svg {
      display: block;
      width: var(--icon-width, 1em);
      height: var(--icon-height, 1em);
    }
  `;
};
var _formRadioIconStyles = createIconStyles3();

// src/base/internal/icons/form-radio/index.ts
var iconFormRadioName = "icon-form_radio";
var IconFormRadio = class extends LitElement13 {
  render() {
    return html18`<svg viewBox="0 0 10 11" role="presentation">
      <circle cx="5" cy="5.5" r="5" fill="currentColor" />
    </svg>`;
  }
};
IconFormRadio.styles = [_formRadioIconStyles];
IconFormRadio = __decorateClass([
  customElement(iconFormRadioName)
], IconFormRadio);

// src/checkbox/checkbox-input/CheckboxInput$1.ts
globalThis.HTMLElement ??= HTMLElement;
var CheckboxInput$1 = class extends ShoelaceElement {
  constructor() {
    super(...arguments);
    this.name = "";
    // static dependencies = { "sl-icon": SlIcon };
    this.formControlController = new FormControlController(this, {
      value: (control) => control.checked ? control.value || "on" : void 0,
      defaultValue: (control) => control.defaultChecked,
      setValue: (control, value) => {
        if (typeof value === "boolean") {
          control.checked = value;
        }
      }
    });
    this.hasSlotController = new HasSlotController(this, "help-text");
    this.singleInputName = "";
    this.value = "";
    this.color = "success";
    this.disabled = false;
    this.checkedOrIndeterminate = "unchecked";
    this.defaultChecked = false;
    this.form = "";
    this.required = false;
    this.helpText = "";
  }
  firstUpdated() {
    this.formControlController.updateValidity();
  }
  handleFocus() {
    this.emit("focus");
  }
  handleBlur() {
    this.emit("blur");
  }
  handleClick() {
    this.checkedOrIndeterminate = this.checkedOrIndeterminate === "checked" ? "unchecked" : "checked";
    this.emit("change");
  }
  handleInput() {
    this.emit("input");
  }
  /** Simulates a click on the checkbox. */
  click() {
    this.input.click();
  }
  /** Sets focus on the checkbox. */
  focus(options) {
    this.input.focus(options);
  }
  /** Removes focus from the checkbox. */
  blur() {
    this.input.blur();
  }
  /** Gets the validity state object */
  get validity() {
    return this.input.validity;
  }
  /** Gets the validation message */
  get validationMessage() {
    return this.input.validationMessage;
  }
  handleInvalid(event) {
    this.formControlController.setValidity(false);
    this.formControlController.emitInvalidEvent(event);
  }
  /** Checks for validity but does not show a validation message. Returns `true` when valid and `false` when invalid. */
  checkValidity() {
    return this.input.checkValidity();
  }
  /** Gets the associated form, if one exists. */
  getForm() {
    return this.formControlController.getForm();
  }
  /** Checks for validity and shows the browser's validation message if the control is invalid. */
  reportValidity() {
    return this.input.reportValidity();
  }
  /**
   * Sets a custom validation message. The value provided will be shown to the user when the form is submitted. To clear
   * the custom validation message, call this method with an empty string.
   */
  setCustomValidity(message) {
    this.input.setCustomValidity(message);
    this.formControlController.updateValidity();
  }
  handleCheckedChange() {
    this.input.checked = this.checkedOrIndeterminate === "checked" || this.checkedOrIndeterminate === "indeterminate";
    this.formControlController.updateValidity();
  }
  handleDisabledChange() {
    this.formControlController.setValidity(!!this.disabled);
  }
  render() {
    const hasHelpTextSlot = this.hasSlotController.test("help-text");
    const hasAlertElementSlot = this.hasSlotController.test("alert");
    const hasHelpText = this.helpText ? true : !!hasHelpTextSlot;
    const hasAlertElement = !!hasAlertElementSlot;
    const icon = this.checkedOrIndeterminate === "checked" ? html19`<${unsafeStatic3(iconFormCheckedName)} class="kobber-checkbox__control--shape"></${unsafeStatic3(iconFormCheckedName)}>` : this.checkedOrIndeterminate === "indeterminate" ? html19`<${unsafeStatic3(iconFormIndeterminateName)} class="kobber-checkbox__control--shape"></${unsafeStatic3(iconFormIndeterminateName)}>` : "";
    return html19`
      <div class="${checkboxWrapperClassName}">
        <label part="base" class=${checkboxInputName} data-color="${ifDefined8(this.color)}">
          <input
            class=${[nativeCheckboxInputClassName, "visually-hidden"].join(" ")}
            type="checkbox"
            name=${ifDefined8(this.singleInputName)}
            value=${ifDefined8(this.value)}
            ?checked=${live(this.checkedOrIndeterminate === "checked")}
            ?disabled=${this.disabled}
            ?required=${this.required}
            aria-describedby="aria-help-text"
            @click=${this.handleClick}
            @input=${this.handleInput}
            @invalid=${this.handleInvalid}
            @blur=${this.handleBlur}
            @focus=${this.handleFocus}
          />

          <span class=${inputControlClassName}> ${icon} </span>

          <kobber-text-label part="label" class=${inputLabelClassName}>
            <slot></slot>
          </kobber-text-label>
          
        </label>

        <div aria-hidden=${hasHelpText ? "false" : "true"} id="aria-help-text">
          <slot name="help-text">${this.helpText}</slot>
        </div>

        <div aria-hidden=${hasAlertElement ? "false" : "true"}>
          <slot name="alert"></slot>
        </div>
      </div>
    `;
  }
};
CheckboxInput$1.styles = [component_styles_default, checkboxStyles];
__decorateClass([
  query3('input[type="checkbox"]')
], CheckboxInput$1.prototype, "input", 2);
__decorateClass([
  property18({ attribute: "name" })
], CheckboxInput$1.prototype, "singleInputName", 2);
__decorateClass([
  property18()
], CheckboxInput$1.prototype, "value", 2);
__decorateClass([
  property18({ attribute: "color" })
], CheckboxInput$1.prototype, "color", 2);
__decorateClass([
  property18({ type: Boolean, reflect: true })
], CheckboxInput$1.prototype, "disabled", 2);
__decorateClass([
  property18({ attribute: "checked", type: String, reflect: true })
], CheckboxInput$1.prototype, "checkedOrIndeterminate", 2);
__decorateClass([
  defaultValue("checked")
], CheckboxInput$1.prototype, "defaultChecked", 2);
__decorateClass([
  property18({ reflect: true })
], CheckboxInput$1.prototype, "form", 2);
__decorateClass([
  property18({ type: Boolean, reflect: true })
], CheckboxInput$1.prototype, "required", 2);
__decorateClass([
  property18({ attribute: "help-text" })
], CheckboxInput$1.prototype, "helpText", 2);
__decorateClass([
  watch(["checkedOrIndeterminate"], { waitUntilFirstUpdate: true })
], CheckboxInput$1.prototype, "handleCheckedChange", 1);
__decorateClass([
  watch("disabled", { waitUntilFirstUpdate: true })
], CheckboxInput$1.prototype, "handleDisabledChange", 1);
CheckboxInput$1 = __decorateClass([
  customElement(checkboxInputName)
], CheckboxInput$1);

// src/content-blocks/components/content-top-block/ContentTopBlock$1.ts
import { css as css24, html as html20 } from "lit";

// src/content-blocks/components/content-top-block/ContentTopBlock$1.styles.ts
import { css as css23, unsafeCSS as unsafeCSS17 } from "lit";

// src/content-blocks/components/content-top-block/ContentTopBlock$1.core.ts
import { layout as layout4 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var contentTopBlockTokens = layout4["content-top-block"];

// src/content-blocks/components/content-top-block/ContentTopBlock$1.styles.ts
var createContentTopBlockStyles = () => {
  return css23`
    .${unsafeCSS17("kobber-content-top-block")} {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: start;
      gap: var(${unsafeCSS17(contentTopBlockTokens.gap)});
    }
  `;
};
var contentTopBlockStyles = createContentTopBlockStyles();

// src/content-blocks/components/content-top-block/ContentTopBlock$1.ts
var ContentTopBlock$1 = class extends KobberElement {
  render() {
    return html20`<header class="kobber-content-top-block">
      <slot></slot>
    </header> `;
  }
};
ContentTopBlock$1.styles = [
  contentTopBlockStyles,
  css24`
        :host {
          display: block;
        }
      `
];
ContentTopBlock$1 = __decorateClass([
  customElement("kobber-content-top-block")
], ContentTopBlock$1);

// src/content-blocks/content-wrapper/ContentWrapper$1.ts
import { css as css26, html as html21 } from "lit";
import { property as property19 } from "lit/decorators.js";
import { ifDefined as ifDefined9 } from "lit/directives/if-defined.js";

// src/content-blocks/content-wrapper/ContentWrapper$1.core.ts
import { layout as layout5 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var contentWrapperTokens = layout5["content-wrapper"];
var contentWrapperName = "kobber-content-wrapper";
var contentWrapperClassnames = () => {
  return [contentWrapperName];
};
var contentWrapperColorVariants = objectKeys(contentWrapperTokens.background.color.brand);

// src/content-blocks/content-wrapper/ContentWrapper$1.styles.ts
import { css as css25, unsafeCSS as unsafeCSS18 } from "lit";
var createContentWrapperStyles = () => {
  return css25`
    :host([type="page"]) {
      height: 100%;
    }
    
    .${unsafeCSS18("kobber-content-wrapper")} {
      display: flex;
      justify-content: center;
      flex-direction: column;
      min-height: 5em;
      overflow: auto; /* Applicable when max-height attribute is used. */
      background-color: var(--content-wrapper-background-color);
      max-width: 1280px;
      ${colorVariants3()};

      .inner-container {
        display: flex;
        flex-direction: column;
        align-items: start;
        gap: var(${unsafeCSS18(contentWrapperTokens["inner-container"].gap)});
        padding-inline: var(${unsafeCSS18(contentWrapperTokens.padding.inline)});
        max-width: var(${unsafeCSS18(contentWrapperTokens.size["max-width"])});
        margin: 0 auto;
      }

      &[data-type="overlay"] {
        border-radius: var(${unsafeCSS18(contentWrapperTokens.border.radius.overlay)});
        padding-block: var(${unsafeCSS18(contentWrapperTokens.padding.block.overlay)});
      }

      &[data-type="page"] {
        max-width: 100%;
        height: 100%;
        box-sizing: border-box;
        padding-block: var(${unsafeCSS18(contentWrapperTokens.padding.block.page)});
      }
    }
  `;
};
var colorVariants3 = () => unsafeCSS18(
  contentWrapperColorVariants.flatMap((contentWrapperColorVariant) => {
    return `
              &[data-color-variant="${contentWrapperColorVariant}"] {
                --content-wrapper-background-color: var(${contentWrapperTokens.background.color.brand[contentWrapperColorVariant]});
              }
          `;
  }).join("\n")
);
var contentWrapperStyles = createContentWrapperStyles();

// src/content-blocks/content-wrapper/ContentWrapper$1.ts
var ContentWrapper$1 = class extends KobberElement {
  constructor() {
    super(...arguments);
    this.color = "brand";
    this.colorVariant = "tone-a";
    this.type = "overlay";
  }
  render() {
    return html21`
      <div class="${contentWrapperClassnames().join(" ")}"
        data-color-variant="${ifDefined9(this.colorVariant)}"
        data-type="${ifDefined9(this.type)}"
        tabindex="0"
      >
        <div class="inner-container">
          ${html21`
            <slot></slot>
              `}
        </div>
      </div>`;
  }
};
ContentWrapper$1.styles = [
  contentWrapperStyles,
  css26`
      :host {
        display: block;
      }
    `
];
__decorateClass([
  property19({ attribute: "color" })
], ContentWrapper$1.prototype, "color", 2);
__decorateClass([
  property19({ attribute: "color-variant" })
], ContentWrapper$1.prototype, "colorVariant", 2);
__decorateClass([
  property19({ type: String })
], ContentWrapper$1.prototype, "type", 2);
ContentWrapper$1 = __decorateClass([
  customElement("kobber-content-wrapper")
], ContentWrapper$1);

// src/text/display/Display$1.ts
import { LitElement as LitElement14 } from "lit";
import { property as property20, queryAssignedNodes } from "lit/decorators.js";
import { ifDefined as ifDefined10 } from "lit/directives/if-defined.js";
import { html as html22, unsafeStatic as unsafeStatic4 } from "lit/static-html.js";

// src/text/display/Display$1.core.ts
import { universal as universal8 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var displayTokens = universal8["text-display"];
var displayName = "kobber-display";
var displayLevelFallback = "h1";
var sanitizeDisplayLevel = (level) => level && displayLevels.includes(level) ? level : displayLevelFallback;
var displayLevels = ["h1", "h2", "h3", "h4", "h5", "h6", "span", "div"];
var displaySizes = objectKeys(displayTokens.text.size);
var displayFonts = objectKeys(displayTokens.extended.text.font);

// src/text/display/Display$1.styles.ts
import { css as css27, unsafeCSS as unsafeCSS19 } from "lit";
var createDisplayStyles = () => css27`
.${unsafeCSS19(displayName)} {
  ${resetMargin()}
  ${defaultTypographyStyles()}
  ${fontSizeVariants2()}
  ${fontFamilyVariants()}
}`;
var fontSizeVariants2 = () => unsafeCSS19(
  displaySizes.flatMap(
    (size) => `
&[data-size="${size}"] {
  ${setTypographyVariable("size", displayTokens.text.size[size])}
  ${setTypographyVariable("lineHeight", displayTokens.text["line-height"][size])}
}`
  ).join("")
);
var fontFamilyVariants = () => unsafeCSS19(
  displayFonts.flatMap(
    (font) => `
&[data-font="${font}"] em {
  font-family: var(${displayTokens.extended.text.font[font]});
}`
  ).join("")
);
var displayStyles = createDisplayStyles();

// src/text/display/Display$1.ts
var Display$1 = class extends LitElement14 {
  constructor() {
    super(...arguments);
    this.size = "large";
    this.font = "alt1";
    this._hasExtended = false;
  }
  evaluateExtendedContent() {
    const nodes = this._extendedNodes || [];
    this._hasExtended = nodes.some((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        return (node.textContent || "").trim().length > 0;
      }
      return true;
    });
  }
  updated() {
    this.evaluateExtendedContent();
  }
  render() {
    const tag = sanitizeDisplayLevel(this.level);
    return html22`
      <${unsafeStatic4(tag)} class="${displayName}"
        data-level="${ifDefined10(this.level)}"
        data-size="${ifDefined10(this.size)}"
        data-font="${ifDefined10(this.font)}"
      >
        <slot></slot>
        ${this._hasExtended ? html22`<em><slot name="extended" @slotchange=${() => this.requestUpdate()}></slot></em>` : html22`<slot name="extended" hidden @slotchange=${() => this.requestUpdate()}></slot>`}
      </${unsafeStatic4(tag)}>
    `;
  }
};
Display$1.styles = [component_styles_default, displayStyles];
__decorateClass([
  property20()
], Display$1.prototype, "level", 2);
__decorateClass([
  property20()
], Display$1.prototype, "size", 2);
__decorateClass([
  property20()
], Display$1.prototype, "font", 2);
__decorateClass([
  queryAssignedNodes({ slot: "extended" })
], Display$1.prototype, "_extendedNodes", 2);
Display$1 = __decorateClass([
  customElement(displayName)
], Display$1);

// src/divider/Divider$1.ts
import { css as css29, html as html23 } from "lit";
import { property as property21 } from "lit/decorators.js";
import { ifDefined as ifDefined11 } from "lit/directives/if-defined.js";

// src/divider/Divider$1.core.ts
import { component as component11 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var dividerTokens = component11.divider;
var dividerName = "kobber-divider";
var dividerClassnames = () => {
  return [dividerName];
};
var dividerVariants = Object.keys(dividerTokens.background.color);

// src/divider/Divider$1.styles.ts
import { component as component12 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css28, unsafeCSS as unsafeCSS20 } from "lit";
var dividerTokens2 = component12.divider;
var createDividerStyles = () => {
  return css28`
    .${unsafeCSS20("kobber-divider")} {
      width: 100%;
      height: calc(1rem / 16);
      background-color: var(--divider-background-color);
      ${colorVariantStyles()}
    }
  `;
};
var colorVariantStyles = () => {
  const colorVariants13 = dividerVariants.flatMap((colorVariant) => {
    return css28`
      ${unsafeCSS20(`&[data-color-variant="${colorVariant}"]`)} {
        --divider-background-color: var(${unsafeCSS20(dividerTokens2.background.color[colorVariant])});
      }
    `;
  });
  return unsafeCSS20(colorVariants13.join("\n"));
};
var dividerStyles = createDividerStyles();

// src/divider/Divider$1.ts
var Divider$1 = class extends KobberElement {
  constructor() {
    super(...arguments);
    this.colorVariant = "tone-a";
  }
  render() {
    return html23`<div class="${dividerClassnames().join(" ")}" data-color-variant="${ifDefined11(this.colorVariant)}"></div> `;
  }
};
Divider$1.styles = [
  dividerStyles,
  css29`
      :host {
        display: block;
      }
    `
];
__decorateClass([
  property21({ type: String, attribute: "color-variant" })
], Divider$1.prototype, "colorVariant", 2);
Divider$1 = __decorateClass([
  customElement("kobber-divider")
], Divider$1);

// src/dropdown/Dropdown$1.ts
import { css as css30, html as html24, LitElement as LitElement15 } from "lit";
import { property as property22 } from "lit/decorators.js";
var Dropdown$1 = class extends LitElement15 {
  constructor() {
    super(...arguments);
    this.text = "";
  }
  render() {
    return html24` <div>
      <kobber-button .text=${`${this.text} \u{1F447}`}></kobber-button>
      <ul>
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
      </ul>
    </div>`;
  }
};
Dropdown$1.styled = css30`
    :host {
    }
  `;
__decorateClass([
  property22()
], Dropdown$1.prototype, "text", 2);
Dropdown$1 = __decorateClass([
  customElement("kobber-dropdown")
], Dropdown$1);

// src/grid/Grid$1.ts
import { css as css31, html as html25 } from "lit";
import { property as property23, state as state5 } from "lit/decorators.js";

// src/grid/config/getCardGridBase.ts
var layout6 = {
  contentMaxWidth: 1344,
  gap: {
    "8-16": "clamp(0.5rem, calc(0.38rem + 0.63vw), 1rem)",
    "8-24": "clamp(0.5rem, calc(0.25rem + 1.25vw), 1.5rem)",
    "8-96": "clamp(0.5rem, calc(-0.88rem + 6.88vw), 6rem)",
    "16-32": "clamp(1rem, calc(0.75rem + 1.25vw), 2rem)"
  },
  maxWidth: 1280
};
var getCardGridBase = ({
  maxColumns,
  AspectRatio$1Height
}) => {
  const outerPadding4 = layout6.gap["8-96"];
  const gap4 = layout6.gap["8-16"];
  const minCardWidth4 = 208;
  const oneColumnBreakpoint = 488;
  const oneColumnQuery = `(max-width: ${oneColumnBreakpoint}px)`;
  const minColumnWidth3 = `calc(${minCardWidth4}px + ${gap4} + ${gap4})`;
  return {
    id: "cardGrid",
    gridProperties: {
      padding: `${gap4} ${outerPadding4}`,
      // maxWidth: `${1112 / 16}rem`,
      maxWidth: `${1376 / 16}rem`,
      // Using css grid gaps will break aspect ratios
      gap: "0",
      containerType: "inline-size",
      gridTemplateColumns: {
        all: `repeat(
          auto-fill,
          minmax(
            min(
              100%,
              max(
                ${minColumnWidth3},
                ${100 / maxColumns}%
              )
            ),
            1fr
          )
        )`,
        [oneColumnQuery]: "1fr"
      }
    },
    gridColumnAspectRatio$1Properties: {
      padding: gap4,
      gridColumn: {
        [oneColumnQuery]: "span 1"
      },
      "--span": {
        [oneColumnQuery]: "1"
      },
      AspectRatio$1: {
        all: `var(--span) / ${AspectRatio$1Height}`,
        [oneColumnQuery]: `1 / ${AspectRatio$1Height}`
      }
    }
  };
};

// src/grid/Grid$1.config.ts
var getCardGridConfig = () => {
  const cardGridBase = getCardGridBase({
    maxColumns: 4,
    AspectRatio$1Height: 1.15
  });
  return {
    ...cardGridBase,
    id: "cardGrid"
  };
};
var getTallCardGridConfig = () => {
  const cardGridBase = getCardGridBase({
    maxColumns: 5,
    AspectRatio$1Height: 2
  });
  return {
    ...cardGridBase,
    id: "tallCardGrid"
  };
};
var gridConfigs = {
  cardGrid: getCardGridConfig(),
  tallCardGrid: getTallCardGridConfig()
};

// src/grid/Grid$1.context.ts
var defaultContext2 = {};
var context2 = n(Symbol("kobber-grid"));

// src/grid/Grid$1.ts
var defaultGridStyles = {
  maxWidth: `${layout6.contentMaxWidth / 16}rem`
};
var Grid$1 = class extends StyledLitElement {
  constructor() {
    super(...arguments);
    this._provider = new i(this, {
      context: context2,
      initialValue: defaultContext2
    });
    this.gridTemplateColumns = {
      "(max-width: 639px)": "repeat(4, 1fr)",
      "(min-width: 640px) and (max-width: 1599px)": "repeat(6, 1fr)",
      "(min-width: 1600px)": "repeat(12, 1fr)"
    };
    this.gap = layout6.gap["8-24"];
    this.paddingRight = layout6.gap["16-32"];
    this.paddingLeft = layout6.gap["16-32"];
  }
  get provider() {
    return this._provider;
  }
  set provider(value) {
    this._provider = value;
  }
  set config(value) {
    const config = gridConfigs[value];
    this._config = config;
    this.provider.setValue({ config });
  }
  get config() {
    return this._config?.id ?? "none";
  }
  render() {
    const {
      containerType,
      paddingBlock,
      paddingBlockEnd,
      paddingBlockStart,
      paddingInline,
      paddingInlineEnd,
      paddingInlineStart,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft,
      padding,
      ...rest
    } = this.getStyles(this._config?.gridProperties);
    const hostStyles = stringifyStyleObject(":host", {
      containerType,
      paddingBlock,
      paddingBlockEnd,
      paddingBlockStart,
      paddingInline,
      paddingInlineEnd,
      paddingInlineStart,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft,
      padding
    });
    const gridStyles = stringifyStyleObject(".grid", { ...defaultGridStyles, ...rest });
    return html25`
      <style>
        ${hostStyles}
        ${gridStyles}
      </style>
      <div class="grid">
        <slot />
      </div>
    `;
  }
};
Grid$1.styles = css31`
    :host {
      display: grid;
      width: 100%;
      justify-items: center;
    }

    .grid {
      display: grid;
      min-width: 0;
      width: 100%;
    }
  `;
__decorateClass([
  property23({ attribute: false })
], Grid$1.prototype, "_provider", 2);
__decorateClass([
  state5()
], Grid$1.prototype, "_config", 2);
__decorateClass([
  property23()
], Grid$1.prototype, "config", 1);
__decorateClass([
  property23({ converter: responsiveValueConverter, attribute: "grid-template-columns" })
], Grid$1.prototype, "gridTemplateColumns", 2);
__decorateClass([
  property23({ converter: responsiveValueConverter, attribute: "gap" })
], Grid$1.prototype, "gap", 2);
__decorateClass([
  property23({ converter: responsiveValueConverter, attribute: "padding-right" })
], Grid$1.prototype, "paddingRight", 2);
__decorateClass([
  property23({ converter: responsiveValueConverter, attribute: "padding-left" })
], Grid$1.prototype, "paddingLeft", 2);
Grid$1 = __decorateClass([
  customElement("kobber-grid")
], Grid$1);

// src/grid/GridColumn$1.ts
import { css as css32, html as html26 } from "lit";
import { property as property24 } from "lit/decorators.js";
var GridColumn$1 = class extends StyledLitElement {
  constructor() {
    super(...arguments);
    this.context = defaultContext2;
    this.span = 1;
    this.maxWidth = `${layout6.maxWidth}px`;
    this.getGridColumnStyles = () => stringifyStyleObject(":host", { gridColumn: spanToGridColumn(this.span) });
  }
  render() {
    const styles = this.getStyles(this.context.config?.gridColumnProperties);
    const hostStyles = stringifyStyleObject(":host", styles);
    return html26`
      <style>
        ${this.getGridColumnStyles()}
        ${hostStyles}
      </style>
      <slot />
    `;
  }
};
GridColumn$1.styles = css32`
    :host {
      display: block;
    }
  `;
__decorateClass([
  c({ context: context2, subscribe: true })
], GridColumn$1.prototype, "context", 2);
__decorateClass([
  property24({ converter: responsiveValueConverter })
], GridColumn$1.prototype, "span", 2);
__decorateClass([
  property24({ converter: responsiveValueConverter, attribute: "max-width" })
], GridColumn$1.prototype, "maxWidth", 2);
GridColumn$1 = __decorateClass([
  customElement("kobber-grid-column")
], GridColumn$1);
var spanToGridColumn = (span) => {
  if (span === "") {
    return void 0;
  }
  if (!span) {
    return "span 1";
  }
  if (typeof span === "string" || typeof span === "number") {
    return `span ${span}`;
  }
  const gridColumn = {};
  Object.entries(span).forEach(([mediaQuery, spanValue]) => {
    gridColumn[mediaQuery] = `span ${spanValue}`;
  });
  return gridColumn;
};

// src/grid/GridColumnAspectRatio$1$1.ts
import { css as css33, html as html27 } from "lit";
import { property as property25 } from "lit/decorators.js";
var GridColumnAspectRatio$1$1 = class extends GridColumn$1 {
  constructor() {
    super(...arguments);
    this.getSpanCssVariable = () => stringifyStyleObject(":host", {
      "--span": this.span ? this.span.toString() : "1"
    });
  }
  render() {
    const {
      padding,
      paddingBlock,
      paddingBlockEnd,
      paddingBlockStart,
      paddingInline,
      paddingInlineEnd,
      paddingInlineStart,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft,
      AspectRatio$1,
      ...rest
    } = this.getStyles(this.context.config?.gridColumnAspectRatio$1Properties);
    const paddingStyles = stringifyStyleObject(".padding", {
      padding,
      paddingBlock,
      paddingBlockEnd,
      paddingBlockStart,
      paddingInline,
      paddingInlineEnd,
      paddingInlineStart,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft
    });
    const hostStyles = stringifyStyleObject(":host", rest);
    return html27`
      <style>
        ${this.getGridColumnStyles()}
        ${hostStyles}
        ${paddingStyles}
        ${this.getSpanCssVariable()}
      </style>
      <div class="padding">
        <kobber-aspect-ratio aspect-ratio=${JSON.stringify(AspectRatio$1)}>
          <slot />
        </kobber-aspect-ratio>
      </div>
    `;
  }
};
GridColumnAspectRatio$1$1.styles = css33`
    :host {
      display: grid;
    }

    .padding {
      display: grid;
    }
  `;
__decorateClass([
  property25()
], GridColumnAspectRatio$1$1.prototype, "--span", 2);
__decorateClass([
  property25({ converter: responsiveValueConverter, attribute: "aspect-ratio" })
], GridColumnAspectRatio$1$1.prototype, "AspectRatio$1", 2);
GridColumnAspectRatio$1$1 = __decorateClass([
  customElement("kobber-grid-column-aspect-ratio")
], GridColumnAspectRatio$1$1);

// src/text/heading/Heading$1.ts
import { LitElement as LitElement16 } from "lit";
import { property as property26 } from "lit/decorators.js";
import { ifDefined as ifDefined12 } from "lit/directives/if-defined.js";
import { html as html28, unsafeStatic as unsafeStatic5 } from "lit/static-html.js";

// src/text/heading/Heading$1.core.ts
import { universal as universal9 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var headingTokens = universal9["text-heading"];
var headingName = "kobber-heading";
var headingLevelFallback = "h1";
var sanitizeHeadingLevel = (level) => level && headingLevels.includes(level) ? level : headingLevelFallback;
var headingLevels = ["h1", "h2", "h3", "h4", "h5", "h6", "span", "div"];
var headingSizes = objectKeys(headingTokens.text.size);
var headingFonts = objectKeys(headingTokens.text.font);
var headingColors = objectKeys(headingTokens.text.color);
var headingColorVariants = objectKeys(headingTokens.text.color.brand);

// src/text/heading/Heading$1.styles.ts
import { css as css34, unsafeCSS as unsafeCSS21 } from "lit";
var createHeadingStyles = () => css34`
.${unsafeCSS21(headingName)} {
  ${resetMargin()}
  ${defaultTypographyStyles()}
  ${fontSizeVariants3()}
  ${fontFamilyVariants2()}
  ${colorVariants4()}
  ${lineHeightVariants()}
}`;
var fontSizeVariants3 = () => unsafeCSS21(
  headingSizes.flatMap(
    (size) => `
&[data-size="${size}"] {
  ${setTypographyVariable("size", headingTokens.text.size[size])};
}`
  ).join("")
);
var fontFamilyVariants2 = () => unsafeCSS21(
  headingFonts.flatMap(
    (font) => `
&[data-font="${font}"] {
  ${setTypographyVariable("family", headingTokens.text.font[font])};
}`
  ).join("")
);
var colorVariants4 = () => unsafeCSS21(
  headingColors.flatMap(
    (color) => `
&[data-color="${color}"] {
${headingColorVariants.flatMap(
      (colorVariant) => `
  &[data-color-variant="${colorVariant}"] {
    ${setTypographyVariable("color", headingTokens.text.color[color][colorVariant])};
  }`
    ).join("")}
}`
  ).join("")
);
var lineHeightVariants = () => unsafeCSS21(
  headingFonts.flatMap(
    (font) => `
&[data-font="${font}"] {
  ${setTypographyVariable("family", headingTokens.text.font[font])};
  ${headingSizes.flatMap(
      (size) => `
  &[data-size="${size}"] {
    ${setTypographyVariable("lineHeight", headingTokens.text["line-height"][font][size])};
  }`
    ).join("")}
}`
  ).join("")
);
var headingStyles = createHeadingStyles();

// src/text/heading/Heading$1.ts
var Heading$1 = class extends LitElement16 {
  constructor() {
    super(...arguments);
    this.size = "large";
    this.font = "brand";
    this.color = "brand";
    this.colorVariant = "tone-a";
  }
  render() {
    const tag = sanitizeHeadingLevel(this.level);
    return html28`
      <${unsafeStatic5(tag)} class="${headingName}"
        data-level="${ifDefined12(this.level)}"
        data-size="${ifDefined12(this.size)}"
        data-font="${ifDefined12(this.font)}"
        data-color="${ifDefined12(this.color)}"
        data-color-variant="${ifDefined12(this.colorVariant)}"
      >
        <slot></slot>
      </${unsafeStatic5(tag)}>
    `;
  }
};
Heading$1.styles = [component_styles_default, headingStyles];
__decorateClass([
  property26()
], Heading$1.prototype, "level", 2);
__decorateClass([
  property26()
], Heading$1.prototype, "size", 2);
__decorateClass([
  property26()
], Heading$1.prototype, "font", 2);
__decorateClass([
  property26()
], Heading$1.prototype, "color", 2);
__decorateClass([
  property26({ attribute: "color-variant" })
], Heading$1.prototype, "colorVariant", 2);
Heading$1 = __decorateClass([
  customElement(headingName)
], Heading$1);

// src/layouts/horizontal-layout/HorizontalLayout$1.ts
import { css as css35, html as html29 } from "lit";

// src/layouts/horizontal-layout/HorizontalLayout$1.config.ts
var layout7 = {
  contentMaxWidth: 1344,
  gap: {
    "8-16": "clamp(0.5rem, calc(0.38rem + 0.63vw), 1rem)"
  }
};
var maxInnerWidth2 = layout7.contentMaxWidth + 32;
var outerPadding3 = layout7.gap["8-16"];
var gap3 = layout7.gap["8-16"];
var minCardWidth3 = 208;
var minColumnWidth2 = `${minCardWidth3 / 16}rem`;

// src/layouts/horizontal-layout/HorizontalLayout$1.ts
var HorizontalLayout$1 = class extends StyledLitElement {
  constructor() {
    super(...arguments);
    this.render = () => html29`
    <div class="list">
      <slot></slot>
    </div>
  `;
  }
  connectedCallback() {
    super.connectedCallback();
  }
};
HorizontalLayout$1.styles = css35`
    :host *,
    :host *:before,
    :host *:after {
      box-sizing: inherit;
    }

    .list {
      --padding: 1rem;
      display: flex;
      justify-content: start; /* Applicable when one or few items */
      position: relative; /* For positioning on prev/next click */
      left: var(--scrolled-to-left);
      transition: left 0.5s;
    }

    ::slotted(kobber-horizontal-layout-column) {
      width: max(calc(var(--horizontal-layout-column-width-calc-base) / var(--max-span)), ${minCardWidth3}px);
      flex-shrink: var(--horizontal-layout-column-shrink, 0);
    }

    :host {
      width: 100vw;
    }
  `;
HorizontalLayout$1 = __decorateClass([
  customElement("kobber-horizontal-layout")
], HorizontalLayout$1);

// src/layouts/horizontal-layout/HorizontalLayoutColumn$1.ts
import { css as css36, html as html30, LitElement as LitElement17 } from "lit";
import { property as property27 } from "lit/decorators.js";
var HorizontalLayoutColumn$1 = class extends LitElement17 {
  constructor() {
    super(...arguments);
    this.span = 1;
    this.ariaRoleDescription = "Kort";
    this.render = () => html30`
    <div class="item" role="group" aria-roledescription="${this.ariaRoleDescription}">
      <slot />
    </div>
  `;
  }
};
HorizontalLayoutColumn$1.styles = css36`
    :host {
      box-sizing: border-box;
      padding: var(--padding);
    }

    :host *,
    :host *:before,
    :host *:after {
      box-sizing: inherit;
    }
  `;
__decorateClass([
  property27({ converter: responsiveValueConverter })
], HorizontalLayoutColumn$1.prototype, "span", 2);
__decorateClass([
  property27({ attribute: "aria-role-description" })
], HorizontalLayoutColumn$1.prototype, "ariaRoleDescription", 2);
HorizontalLayoutColumn$1 = __decorateClass([
  customElement("kobber-horizontal-layout-column")
], HorizontalLayoutColumn$1);

// src/text/lead/Lead$1.ts
import { html as html31, LitElement as LitElement18 } from "lit";
import { property as property28 } from "lit/decorators.js";
import { ifDefined as ifDefined13 } from "lit/directives/if-defined.js";

// src/text/lead/Lead$1.core.ts
import { universal as universal10 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var leadTokens = universal10["text-lead"].text;
var leadName = "kobber-lead";
var leadColors = objectKeys(leadTokens.color);
var leadColorVariants = objectKeys(leadTokens.color.brand);
var leadFonts = objectKeys(leadTokens.font);

// src/text/lead/Lead$1.styles.ts
import { css as css37, unsafeCSS as unsafeCSS22 } from "lit";
var createLeadStyles = () => css37`
.${unsafeCSS22(leadName)} {
  ${defaultTypographyStyles({ size: leadTokens.size, lineHeight: leadTokens["line-height"] })}
  ${fontFamilyVariants3()}
  ${colorVariants5()}
}`;
var fontFamilyVariants3 = () => unsafeCSS22(
  leadFonts.flatMap(
    (font) => `
&[data-font="${font}"] {
  ${setTypographyVariable("family", leadTokens.font[font])};
}`
  ).join("")
);
var colorVariants5 = () => unsafeCSS22(
  leadColors.flatMap(
    (color) => `
&[data-color="${color}"] {
${leadColorVariants.flatMap(
      (colorVariant) => `
  &[data-color-variant="${colorVariant}"] {
    ${setTypographyVariable("color", leadTokens.color[color][colorVariant])};
  }`
    ).join("")}
}`
  ).join("")
);
var leadStyles = createLeadStyles();

// src/text/lead/Lead$1.ts
var Lead$1 = class extends LitElement18 {
  constructor() {
    super(...arguments);
    this.font = "brand";
    this.color = "brand";
    this.colorVariant = "tone-a";
  }
  render() {
    return html31`
      <div
        class="${leadName}"
        data-color="${ifDefined13(this.color)}"
        data-color-variant="${ifDefined13(this.colorVariant)}"
      >
        <slot></slot>
      </div>
    `;
  }
};
Lead$1.styles = [component_styles_default, leadStyles];
__decorateClass([
  property28()
], Lead$1.prototype, "font", 2);
__decorateClass([
  property28({ attribute: "color" })
], Lead$1.prototype, "color", 2);
__decorateClass([
  property28({ attribute: "color-variant" })
], Lead$1.prototype, "colorVariant", 2);
Lead$1 = __decorateClass([
  customElement(leadName)
], Lead$1);

// src/link/Link$1.ts
import { isExternalLink } from "@gyldendal/kobber-base/utilities/index.js";
import { property as property29 } from "lit/decorators.js";
import { ifDefined as ifDefined14 } from "lit/directives/if-defined.js";
import { html as html32, literal as literal2 } from "lit/static-html.js";

// src/link/Link$1.core.ts
var linkName = "kobber-link";
var linkClassNames = ({
  type = "navigation",
  hasIcon = false,
  iconOnly = false,
  iconFirst = false
}) => {
  const conditionalClassNames = [];
  if (hasIcon) {
    conditionalClassNames.push("kobber-link--icon");
    if (iconOnly) {
      conditionalClassNames.push("kobber-link--icon-only");
    } else if (iconFirst) {
      conditionalClassNames.push("kobber-link--icon-left");
    }
  }
  return [linkName, type, ...conditionalClassNames];
};
var isButton = (href, onclick) => !!(!href && onclick);

// src/link/Link$1.styles.ts
import { component as component13, universal as universal11 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css38, unsafeCSS as unsafeCSS23 } from "lit";
var createStyles = () => {
  const link = component13["nav-link"];
  return css38`
    .${unsafeCSS23(linkName)} {
      position: relative;
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      gap: var(${unsafeCSS23(link.gap)});

      &.${unsafeCSS23("subtle")} {
        color: var(${unsafeCSS23(universal11["text-label"].text.color.subtle["tone-a"])});
      }

      &.${unsafeCSS23("prominent")} {
        color: var(${unsafeCSS23(universal11["text-label"].text.color.accent["tone-a"])});
      }

      &[disabled],
      &.disabled {
        opacity: var(${unsafeCSS23(universal11.disabled.container.opacity)});
        cursor: auto;
      }

      &:active,
      &.active,
      &:hover,
      &.hover {
        &:not([disabled]) {
          &::after {
            content: "";
            position: absolute;
            border-bottom: var(${unsafeCSS23(link.border.width.hover)}) solid;
            bottom: 0;
            right: 0;
            left: 0;
          }
        }
      }

      &:focus-visible,
      &.focus {
        outline: none;
        border-radius: var(${unsafeCSS23(universal11.focus.border.radius.small)});
        box-shadow: 0 0 0 var(${unsafeCSS23(universal11.focus.border.width)})
          var(${unsafeCSS23(universal11.focus.border.color)});
        padding-inline: var(${unsafeCSS23(link.gap)});

        &:active,
        &.active,
        &:hover,
        &.hover {
          &:not([disabled]) {
            &::after {
              /* prevents hover from colliding with focus border */
              bottom: 0.2rem;
              right: var(${unsafeCSS23(link.gap)});
              left: var(${unsafeCSS23(link.gap)});
            }
          }
        }
      }

      &.${unsafeCSS23("kobber-link--icon")} {
        --icon-width: var(${unsafeCSS23(link.icon.size)});
        --icon-height: var(${unsafeCSS23(link.icon.size)});

        &.${unsafeCSS23("kobber-link--icon-only")} {
          aspect-ratio: 1 / 1;
          padding: 0;
        }
      }
    }

    button.${unsafeCSS23(linkName)} {
      ${resetButton()};
      font-size: inherit;
      border: 1px solid transparent;
      background-color: transparent;
      padding: 0;
    }
  `;
};
var linkStyles = createStyles();

// src/link/Link$1.ts
var Link$1 = class extends KobberElementWithIcon {
  constructor() {
    super(...arguments);
    this.iconFirst = false;
    this.disabled = false;
  }
  render() {
    const tag = isButton(this.href, this.onclick) ? literal2`button` : literal2`a`;
    const isDisabled = this.hasAttribute("disabled") || !this.href || this.href.length === 0;
    const isExternal = isExternalLink(this.href);
    const target = this.target || (isExternal ? "_blank" : void 0);
    return html32`
      <${tag} class="${linkClassNames({
      type: this.type,
      hasIcon: this._hasIcon,
      iconOnly: this._iconOnly,
      iconFirst: this.iconFirst
    }).join(" ")} ${this.className}" 
        href=${ifDefined14(!isDisabled ? this.href : void 0)}
        target=${ifDefined14(target)}>
        ${this.iconFirst ? html32`<slot name="icon"></slot>` : ""}
        <kobber-text-label>
          <slot></slot>
        </kobber-text-label>
        ${!this.iconFirst ? html32`<slot name="icon"></slot>` : ""}
      </${tag}>
    `;
  }
};
Link$1.styles = [component_styles_default, linkStyles];
__decorateClass([
  property29({ type: Boolean, attribute: "icon-first" })
], Link$1.prototype, "iconFirst", 2);
__decorateClass([
  property29()
], Link$1.prototype, "href", 2);
__decorateClass([
  property29({ type: Boolean })
], Link$1.prototype, "disabled", 2);
__decorateClass([
  property29()
], Link$1.prototype, "target", 2);
__decorateClass([
  property29()
], Link$1.prototype, "type", 2);
Link$1 = __decorateClass([
  customElement(linkName)
], Link$1);

// src/content-blocks/media-module/MediaModule$1.ts
import { html as html33, unsafeCSS as unsafeCSS25 } from "lit";
import { property as property30, state as state6 } from "lit/decorators.js";
import { ifDefined as ifDefined15 } from "lit/directives/if-defined.js";

// src/content-blocks/media-module/MediaModule$1.core.ts
import { component as component14, universal as universal12 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var mediaModuleTokens = component14["media-module"];
var textLabelTokens2 = universal12["text-label"].text;
var mediaModuleName = "kobber-media-module";
var mediaModuleClassnames = () => {
  return [mediaModuleName];
};
var mediaModuleCreditPlacementFallback = "right";
var mediaModuleobjectFitFallback = "cover";
var colorVariantFallback = "tone-a";

// src/content-blocks/media-module/MediaModule$1.styles.ts
import { css as css39, unsafeCSS as unsafeCSS24 } from "lit";
var createMediaModuleStyles = () => {
  return css39`
    :host {
      width: 100%; /* Combined with image's width: 100%: Fill image in container, and scale within the container when width changes. */
    }
    .${unsafeCSS24("kobber-media-module")} {

      display: flex;
      flex-direction: column;
      gap: var(${unsafeCSS24(mediaModuleTokens.gap)});
      
      &[data-credit-placement="none"] {
        figcaption {
          display: none;
        }
      }
      
      &:not([data-credit-placement="none"]) {
        figcaption {
          /* Custom Property --credit-fill-color is defined in inline css. */
          background-color: var(--credit-fill-color);
          fill: var(--credit-fill-color);

          .curve {
            height: var(${unsafeCSS24(mediaModuleTokens["inner-inner-credit-container"].shape.height)});
            width: var(${unsafeCSS24(mediaModuleTokens["inner-inner-credit-container"].shape.width)});
            position: absolute;
          }
        }
      }
      
      &[data-credit-placement="right"] {
        figcaption {
          right: 0;
          border-top-left-radius: var(${unsafeCSS24(mediaModuleTokens["inner-inner-credit-container"]["border-radius"]["top-left"]["right-align"])});
          border-bottom-right-radius: calc(var(${unsafeCSS24(mediaModuleTokens["inner-inner-credit-container"]["border-radius"]["bottom-right"]["right-align"])}) - 2px);

          .curve:first-of-type {
            left: -1em;
            bottom: 0;
          }
          .curve:last-of-type {
            right: 0;
            top: -1em;
          }
        }
      }
      
      &[data-credit-placement="left"] {
        figcaption {
          left: 0;
          border-top-right-radius: var(${unsafeCSS24(mediaModuleTokens["inner-inner-credit-container"]["border-radius"]["top-right"]["left-align"])});
          border-bottom-left-radius: calc(var(${unsafeCSS24(mediaModuleTokens["inner-inner-credit-container"]["border-radius"]["bottom-left"]["left-align"])}) - 2px);

          .curve {
            rotate: 90deg;
          }
          .curve:first-of-type {
            left: 0;
            top: -1em;
          }
          .curve:last-of-type {
            right: -1em;
            bottom: 0;
          }
        }
      }

      &[data-media-object-fit="contain"] ::slotted(img) { 
        object-fit: contain;
      }
      &[data-media-object-fit="cover"] ::slotted(img) { 
        object-fit: cover;
      }
      &[data-media-object-fit="fill"] ::slotted(img) { 
        object-fit: fill;
      }
      &[data-media-object-fit="none"] ::slotted(img) { 
        object-fit: none;
      }
      &[data-media-object-fit="scale-down"] ::slotted(img) { 
        object-fit: scale-down;
      }
    }

    .symbols {
       position: absolute; 
       width: 0; 
       height: 0; 
       overflow: hidden;
    }
    figure {
      position: relative;
      margin: 0;
      display: flex;
      ::slotted(img) { 
        width: 100%; /* Combined with .kobber-media-module's width: auto: Scale image within container. */
        height: var(${unsafeCSS24(mediaModuleTokens["image-container"].size.height)});
        border-radius: var(${unsafeCSS24(mediaModuleTokens.border.radius)});
      }
    }
    
    figcaption {
      position: absolute;
      bottom: 0;
      max-width: 60%; /* To enable kobber-text-label to truncate text. Max 45 characters. */
      padding: var(${unsafeCSS24(mediaModuleTokens["inner-inner-credit-container"].padding)});

      kobber-text-label {
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
      }
    }
  `;
};
var mediaModuleStyles = createMediaModuleStyles();

// src/content-blocks/media-module/MediaModule$1.ts
import { component as component15 } from "@gyldendal/kobber-base/themes/default/tokens.js";
import { layout as layout8 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var MediaModule$1 = class extends KobberElement {
  constructor() {
    super(...arguments);
    this.color = "brand";
    this.colorVariant = colorVariantFallback;
    this.creditPlacement = mediaModuleCreditPlacementFallback;
    this.objectFit = mediaModuleobjectFitFallback;
    this._numberOfMediaElements = 0;
    this._creditPlacement = mediaModuleCreditPlacementFallback;
    this._creditWidth = 0;
  }
  connectedCallback() {
    super.connectedCallback();
    this._numberOfMediaElements = this.shadowRoot?.host.querySelectorAll("[slot=media]").length || 0;
    if (this._numberOfMediaElements > 1 || this._numberOfMediaElements < 1) {
      this._creditPlacement = "none";
    } else {
      this._creditPlacement = this.creditPlacement;
    }
    setTimeout(() => {
      const _figcaption = this.shadowRoot?.querySelector("figcaption");
      this._creditWidth = _figcaption?.clientWidth || 0;
    }, 0);
  }
  render() {
    const radius = component15["media-module"]["inner-inner-credit-container"]["border-radius"]["bottom-right"]["right-align"];
    return html33`<div class="${mediaModuleClassnames().join(" ")}"
      data-credit-placement="${ifDefined15(this._creditPlacement)}"
      data-media-object-fit="${ifDefined15(this.objectFit)}"
      data-number-of-media-elements="${this._numberOfMediaElements}"
      data-color="${ifDefined15(this.color)}"
      data-color-variant="${ifDefined15(this.colorVariant)}">
            <svg class="symbols" aria-hidden="true">
        <symbol id="curve" viewBox="0 0 ${radius} ${radius}">
          <path d="
          M 0 ${radius}  
          L ${radius} ${radius}
          L ${radius} 0
          C ${radius} ${radius / 2} ${radius / 2} ${radius} 0 ${radius}
          Z" />
        </symbol>
      </svg>
      <figure>
        <slot name="media" aria-describedby="aria-description"></slot>
        <figcaption style="--credit-fill-color: var(${unsafeCSS25(layout8["content-wrapper"].background.color.brand[this.colorVariant || "tone-a"])});">
          <svg class="curve">
            <use href="#curve" />
          </svg>
          <kobber-text-label size="small" color="${ifDefined15(this.color)}" color-variant="${ifDefined15(invertColorVariant(this.colorVariant))}">
            <slot name="credit"></slot>
          </kobber-text-label>
          <svg class="curve">
            <use href="#curve" />
          </svg>
        </figcaption>
      </figure>
      <slot id="aria-description"></slot>
    </div>
    `;
  }
};
MediaModule$1.styles = [mediaModuleStyles];
__decorateClass([
  property30({ attribute: "color" })
], MediaModule$1.prototype, "color", 2);
__decorateClass([
  property30({ attribute: "color-variant" })
], MediaModule$1.prototype, "colorVariant", 2);
__decorateClass([
  property30({ attribute: "credit-placement" })
], MediaModule$1.prototype, "creditPlacement", 2);
__decorateClass([
  property30({ attribute: "object-fit" })
], MediaModule$1.prototype, "objectFit", 2);
__decorateClass([
  state6()
], MediaModule$1.prototype, "_numberOfMediaElements", 2);
__decorateClass([
  state6()
], MediaModule$1.prototype, "_creditPlacement", 2);
__decorateClass([
  state6()
], MediaModule$1.prototype, "_creditWidth", 2);
MediaModule$1 = __decorateClass([
  customElement("kobber-media-module")
], MediaModule$1);

// src/nav-link/NavLink$1.ts
import { css as css41, LitElement as LitElement19 } from "lit";
import { property as property31 } from "lit/decorators.js";
import { ifDefined as ifDefined16 } from "lit/directives/if-defined.js";
import { html as html34, literal as literal3 } from "lit/static-html.js";

// src/nav-link/NavLink$1.core.ts
import { component as component16 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var navLinkName = "kobber-nav-link";
var navLinkTokens = component16["nav-link"];
var navLinkTypes = objectKeys(navLinkTokens.border.color.hover);
var isButton2 = (href, onclick) => !!(!href && onclick);

// src/nav-link/NavLink$1.styles.ts
import { universal as universal13 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css40, unsafeCSS as unsafeCSS26 } from "lit";

// src/base/utilities/dataAttribute.ts
var dataAttribute = (key, value) => {
  return `data-${String(key)}="${String(value)}"`;
};

// src/nav-link/NavLink$1.styles.ts
var createStyles2 = () => {
  return css40`
.${unsafeCSS26(navLinkName)} {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(${unsafeCSS26(navLinkTokens.gap)});
  ${defaultTypographyStyles({
    size: textLabelTokens.size.medium,
    family: textLabelTokens.font,
    lineHeight: textLabelTokens["line-height"],
    weight: textLabelTokens.weight,
    color: textLabelTokens.color.brand["tone-a"]
  })}
  ${colorVariants6()}

  &[disabled],
  &.disabled {
    opacity: var(${unsafeCSS26(universal13.disabled.container.opacity)});
    cursor: auto;
  }

  &:active,
  &.active,
  &:hover,
  &.hover {
    &:not([disabled]) {
      &::after {
        content: "";
        position: absolute;
        border-bottom: var(${unsafeCSS26(navLinkTokens.border.width.hover)}) solid;
        bottom: 0;
        right: 0;
        left: 0;
      }
    }
  }

  &:focus-visible,
  &.focus {
    outline: none;
    border-radius: var(${unsafeCSS26(universal13.focus.border.radius.xsmall)});
    box-shadow: 0 0 0 var(${unsafeCSS26(universal13.focus.border.width)})
      var(${unsafeCSS26(universal13.focus.border.color)});
    padding-inline: var(${unsafeCSS26(navLinkTokens.gap)});

    /* prevents active/hover from colliding with focus border */
    &:active,
    &.active,
    &:hover,
    &.hover {
      &:not([disabled]) {
        &::after {
          bottom: 0.01rem;
          right: var(${unsafeCSS26(navLinkTokens.gap)});
          left: var(${unsafeCSS26(navLinkTokens.gap)});
        }
      }
    }
  }
}

a.${unsafeCSS26(navLinkName)} {
  text-decoration: none;
}

button.${unsafeCSS26(navLinkName)} {
  ${resetButton()}
  border: none;
  background-color: transparent;
  padding: 0;
}
`;
};
var colorVariants6 = () => unsafeCSS26(
  navLinkTypes.flatMap(
    (type) => `
  &[${dataAttribute("type", type)}] {
    ${setTypographyVariable("color", universal13["text-label"].text.color[type]["tone-a"])}
  }`
  ).join("")
);
var navLinkStyles = createStyles2();

// src/nav-link/NavLink$1.ts
var NavLink$1 = class extends LitElement19 {
  constructor() {
    super(...arguments);
    this.disabled = false;
  }
  render() {
    const tag = isButton2(this.href, this.onclick) ? literal3`button` : literal3`a`;
    const isDisabled = this.hasAttribute("disabled") || !this.href || this.href.length === 0;
    return html34`
      <${tag} class="${navLinkName} ${this.className}" 
        href=${ifDefined16(!isDisabled ? this.href : void 0)}
        target=${ifDefined16(this.target)}
        rel=${ifDefined16(this.rel)}
        data-type=${ifDefined16(this.type)}
        >
          <slot></slot>
      </${tag}>
    `;
  }
};
NavLink$1.styles = [
  component_styles_default,
  navLinkStyles,
  css41`
      :host {
        cursor: pointer;
      }
    `
];
__decorateClass([
  property31()
], NavLink$1.prototype, "type", 2);
__decorateClass([
  property31()
], NavLink$1.prototype, "href", 2);
__decorateClass([
  property31()
], NavLink$1.prototype, "target", 2);
__decorateClass([
  property31()
], NavLink$1.prototype, "rel", 2);
__decorateClass([
  property31({ type: Boolean })
], NavLink$1.prototype, "disabled", 2);
NavLink$1 = __decorateClass([
  customElement(navLinkName)
], NavLink$1);

// src/radio/radio-group/RadioGroup$1.ts
import { html as html35 } from "lit";
import { property as property32, query as query4, state as state7 } from "lit/decorators.js";
import { ifDefined as ifDefined17 } from "lit/directives/if-defined.js";

// src/radio/Radio.core.ts
import { component as component17 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var radioInputName = "kobber-radio-input";
var radioInputControlName = "kobber-radio-input-control";
var radioGroupName = "kobber-radio-group";
var radioInputControlPartName = "control";
var radioInputControlPartNameChecked = "control--checked";
var radioInputLabelClassName = "label";
var radioTokens = component17._radiobutton;
var inputClassNames = () => {
  return [radioInputName];
};
var inputColors = objectKeys(radioTokens.indicator.border.color);

// src/radio/radio-group/RadioGroup$1.styles.ts
import { css as css42, unsafeCSS as unsafeCSS27 } from "lit";
var createRadioGroupStyles = () => {
  return css42`
    .${unsafeCSS27("kobber-radio-group")} {
      border: none;
    }

    [data-orientation="${unsafeCSS27("horizontal")}"] .default-slot {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(9em, 1fr));
      gap: 0.5em;
    }
  `;
};
var radioGroupStyles = createRadioGroupStyles();

// src/radio/radio-group/RadioGroup$1.ts
var RadioGroup$1 = class extends ShoelaceElement {
  constructor() {
    super(...arguments);
    this.inputsCommonName = "";
    this.validationMessage = "";
    this.formControlController = new FormControlController(this);
    this.customValidityMessage = "";
    this.currentValue = "";
    this.label = "";
    this.name = "option";
    this.orientation = "vertical";
    this._value = this.currentValue;
    this.form = "";
    this.required = false;
  }
  /** Gets the validity state object */
  get validity() {
    const isRequiredAndEmpty = this.required && !this._value;
    const hasCustomValidityMessage = this.customValidityMessage !== "";
    if (hasCustomValidityMessage) {
      return customErrorValidityState;
    } else if (isRequiredAndEmpty) {
      return valueMissingValidityState;
    }
    return validValidityState;
  }
  connectedCallback() {
    super.connectedCallback();
    this._value = this.currentValue;
  }
  firstUpdated() {
    this.formControlController.updateValidity();
  }
  getAllRadios() {
    return [...this.querySelectorAll(radioInputName)];
  }
  async syncRadioElements() {
    const radios = this.getAllRadios();
    await Promise.all(
      // Sync the checked state and size
      radios.map(async (radio) => {
        await radio.updateComplete;
        radio.checked = radio.value === this._value;
      })
    );
    if (radios.length > 0 && !radios.some((radio) => radio.checked)) {
      radios[0]?.setAttribute("tabindex", "0");
    }
  }
  syncRadios() {
    if (customElements.get(radioInputName)) {
      this.syncRadioElements();
      return;
    }
    if (customElements.get(radioInputName)) {
      this.syncRadioElements();
    } else {
      customElements.whenDefined(radioInputName).then(() => this.syncRadios());
    }
  }
  /** Checks for validity but does not show a validation message. Returns `true` when valid and `false` when invalid. */
  checkValidity() {
    const isRequiredAndEmpty = this.required && !this._value;
    const hasCustomValidityMessage = this.customValidityMessage !== "";
    if (isRequiredAndEmpty || hasCustomValidityMessage) {
      this.formControlController.emitInvalidEvent();
      return false;
    }
    return true;
  }
  /** Gets the associated form, if one exists. */
  getForm() {
    return this.formControlController.getForm();
  }
  /** Checks for validity and shows the browser's validation message if the control is invalid. */
  reportValidity() {
    const isValid = this.validity.valid;
    this.formControlController.setValidity(isValid);
    return isValid;
  }
  /** Sets a custom validation message. Pass an empty string to restore validity. */
  setCustomValidity(message = "") {
    this.customValidityMessage = message;
    this.formControlController.updateValidity();
  }
  handleLabelClick() {
    this.focus();
  }
  handleRadioClick(event) {
    const target = event.target.closest(radioInputName);
    const radios = this.getAllRadios();
    const oldValue = this._value;
    if (!target || target.disabled) {
      return;
    }
    this._value = target.value;
    radios.forEach((radio) => {
      radio.checked = radio === target;
    });
    if (this._value !== oldValue) {
      this.emit("change");
      this.emit("input");
    }
  }
  handleKeyDown(event) {
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) {
      return;
    }
    const radios = this.getAllRadios().filter((radio) => !radio.disabled);
    if (radios.length === 0) {
      return;
    }
    const checkedRadio = radios.find((radio) => radio.checked) ?? radios[0];
    const incr = event.key === " " ? 0 : ["ArrowUp", "ArrowLeft"].includes(event.key) ? -1 : 1;
    const oldValue = this._value;
    let index = radios.indexOf(checkedRadio) + incr;
    if (index < 0) {
      index = radios.length - 1;
    }
    if (index > radios.length - 1) {
      index = 0;
    }
    this.getAllRadios().forEach((radio) => {
      radio.checked = false;
      radio.setAttribute("tabindex", "-1");
    });
    const currentRadio = radios[index];
    if (currentRadio) {
      this._value = currentRadio.value;
      currentRadio.checked = true;
      currentRadio.setAttribute("tabindex", "0");
    }
    this.focusOnRadio(radios);
    if (this._value !== oldValue) {
      this.emit("change");
      this.emit("input");
    }
    event.preventDefault();
  }
  updateCheckedRadio() {
    const radios = this.getAllRadios();
    radios.forEach((radio) => {
      radio.checked = radio.value === this._value;
    });
    this.formControlController.setValidity(this.validity.valid);
  }
  /** Sets focus on the radio-group. */
  focus(options) {
    const radios = this.getAllRadios();
    this.focusOnRadio(radios, options);
  }
  focusOnRadio(radios, options) {
    const checked = radios.find((radio) => radio.checked);
    const firstEnabledRadio = radios.find((radio) => !radio.disabled);
    const radioToFocus = checked || firstEnabledRadio;
    if (radioToFocus) {
      radioToFocus.focus(options);
    }
  }
  handleSizeChange() {
    this.syncRadios();
  }
  handleValueChange() {
    this.updateCheckedRadio();
  }
  render() {
    const defaultSlot = html35`
      <slot
        class="default-slot"
        @slotchange=${this.syncRadios}
        @click=${this.handleRadioClick}
        @keydown=${this.handleKeyDown}
      ></slot>
    `;
    return html35`
      <fieldset
        class="${radioGroupName}"
        role="radiogroup"
      >
        <legend @click=${this.handleLabelClick}>
          <slot name="label">${this.label}</slot>
        </legend>

        <div data-orientation="${ifDefined17(this.orientation)}">${defaultSlot}</div>
      </fieldset>
    `;
  }
};
RadioGroup$1.styles = [component_styles_default, radioGroupStyles];
__decorateClass([
  query4("slot:not([name])")
], RadioGroup$1.prototype, "defaultSlot", 2);
__decorateClass([
  property32({ attribute: "current-value" })
], RadioGroup$1.prototype, "currentValue", 2);
__decorateClass([
  property32()
], RadioGroup$1.prototype, "label", 2);
__decorateClass([
  property32({ attribute: "inputs-common-name" })
], RadioGroup$1.prototype, "name", 2);
__decorateClass([
  property32()
], RadioGroup$1.prototype, "orientation", 2);
__decorateClass([
  state7()
], RadioGroup$1.prototype, "_value", 2);
__decorateClass([
  property32({ reflect: true })
], RadioGroup$1.prototype, "form", 2);
__decorateClass([
  property32({ type: Boolean, reflect: true })
], RadioGroup$1.prototype, "required", 2);
__decorateClass([
  watch("size", { waitUntilFirstUpdate: true })
], RadioGroup$1.prototype, "handleSizeChange", 1);
__decorateClass([
  watch("value")
], RadioGroup$1.prototype, "handleValueChange", 1);
RadioGroup$1 = __decorateClass([
  customElement(radioGroupName)
], RadioGroup$1);

// src/radio/radio-input-control/RadioInputControl$1.ts
import { html as html36 } from "lit";
import { property as property33 } from "lit/decorators.js";

// src/radio/radio-input-control/RadioInputControl$1.styles.ts
import { component as component18 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css43, unsafeCSS as unsafeCSS28 } from "lit";
var indicatorStyles = component18._radiobutton.indicator;
var inputColor = indicatorStyles.border.color;
var createInputControlStyles = () => {
  return css43`
    .${unsafeCSS28("kobber-radio-input-control")} {
      --transition-time: 0.5s;
      --icon-wrapper-height: var(${unsafeCSS28(indicatorStyles.height)});
      --icon-wrapper-width: var(${unsafeCSS28(indicatorStyles.width)});
      --icon-height: var(${unsafeCSS28(indicatorStyles.shape.height)});
      --icon-width: var(${unsafeCSS28(indicatorStyles.shape.width)});
      margin-top: 0.3em; /* A top margin emulates label being vertically aligned with idle input control, but not when multiple lines. */
      width: var(--icon-wrapper-width);
      height: var(--icon-wrapper-height);
      color: var(--control-color);
      border: var(${unsafeCSS28(indicatorStyles.border.width)}) solid;
      outline: var(${unsafeCSS28(component18._radiobutton.outline.border.width)}) solid var(--control-outline-color);
      border-radius: 50%;
      transition: var(--transition-time) outline;

      ${buttonColorStyles()}
    }
  `;
};
var buttonColorStyles = () => {
  const variableClasses = inputColors.flatMap((color) => {
    const colorSelector = `&[data-color="${color}"]`;
    const borderColor = inputColor[color];
    return css43`
      ${unsafeCSS28(colorSelector)} {
        --control-color: var(${unsafeCSS28(borderColor)});
      }
    `;
  });
  return unsafeCSS28(variableClasses.join("\n"));
};
var radioInputControlStyles = createInputControlStyles();

// src/radio/radio-input-control/RadioInputControl$1.ts
var RadioInputControl$1 = class extends ShoelaceElement {
  constructor() {
    super(...arguments);
    this.checked = false;
    this.color = "success";
  }
  connectedCallback() {
    super.connectedCallback();
  }
  render() {
    return html36`
      <div
        class="${radioInputControlName}"
        data-color="${this.color}"
        part="${`${radioInputControlPartName} ${this.checked ? radioInputControlPartNameChecked : ""}`}"
      >
        ${this.checked ? html36` <icon-form_radio part="checked-icon" /> ` : ""}
      </div>
    `;
  }
};
RadioInputControl$1.styles = [component_styles_default, radioInputControlStyles];
__decorateClass([
  property33({ type: Boolean, reflect: true })
], RadioInputControl$1.prototype, "checked", 2);
__decorateClass([
  property33({ attribute: "color" })
], RadioInputControl$1.prototype, "color", 2);
RadioInputControl$1 = __decorateClass([
  customElement(radioInputControlName)
], RadioInputControl$1);

// src/radio/radio-input/RadioInput$1.ts
import { property as property34, state as state8 } from "lit/decorators.js";
import { html as html37, unsafeStatic as unsafeStatic6 } from "lit/static-html.js";

// src/radio/radio-input/RadioInput$1.styles.ts
import { component as component19, universal as universal14 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css44, unsafeCSS as unsafeCSS29 } from "lit";
var inputStyles = component19._radiobutton;
var createInputStyles = () => {
  return css44`
    .${unsafeCSS29("kobber-radio-input")} {
      --control-outline-color: transparent;
      display: flex;
      gap: var(${unsafeCSS29(inputStyles.gap)});
      justify-content: start;
      align-items: start;
      cursor: pointer;
      padding: var(${unsafeCSS29(inputStyles.padding)});

      ${inputColorStyles()}
      ${inputStates2()}
    }

    .${unsafeCSS29("label")} {
      display: block;

      font-size: var(--typography-font-size);
      font-family: var(--typography-font-family);
      font-weight: var(--typography-font-weight);
      font-style: var(--typography-font-style);
      font-stretch: var(--typography-font-stretch);
      line-height: var(--typography-line-height);

      ${unsafeCSS29(getTypographyStyles("text-label"))}
      --typography-line-height: var(${unsafeCSS29(universal14["text-body"].text["line-height"].brand.large.long)});
    }
  `;
};
var inputColorStyles = () => {
  const colorClasses = inputColors.flatMap((color) => {
    const colorSelector = `&[data-color="${color}"]`;
    return css44`
      ${unsafeCSS29(colorSelector)} {
        ${inputStatesPerColor(color)}
      }
    `;
  });
  return unsafeCSS29(colorClasses.join("\n"));
};
var inputStatesPerColor = (color) => {
  const outlineColor = inputStyles.outline.border.color[color];
  return css44`
    :host(.hover) &,
    :host(:hover) & {
      :host(:not(.disabled, [disabled])) & {
        ::part(${unsafeCSS29("control")}) {
          --control-outline-color: var(${unsafeCSS29(outlineColor.hover)});
        }
      }
    }

    :host(.active) &,
    :host(:active) & {
      :host(:not(.disabled, [disabled])) & {
        ::part(${unsafeCSS29("control")}) {
          --control-outline-color: var(${unsafeCSS29(outlineColor.active)});
        }
      }
    }
  `;
};
var inputStates2 = () => {
  return css44`
    :host([disabled]) &,
    &.disabled {
      opacity: var(${unsafeCSS29(universal14.disabled.container.opacity)});
      cursor: auto;
    }
    
    :host(.focus) &,
    :host(:focus-visible) & {
      :host(:not(.disabled, [disabled])) & {
        outline: none;
        box-shadow: 0 0 0 var(${unsafeCSS29(universal14.focus.border.width)})
          var(${unsafeCSS29(universal14.focus.border.color)});
        border-radius: var(${unsafeCSS29(universal14.focus.border.radius.small)});
      }
    }
  `;
};
var radioInputStyles = createInputStyles();

// src/radio/radio-input/RadioInput$1.ts
import { ifDefined as ifDefined18 } from "lit/directives/if-defined.js";
var RadioInput$1 = class extends ShoelaceElement {
  constructor() {
    super();
    this.hasFocus = false;
    this.checked = false;
    this.color = "success";
    this.disabled = false;
    this.value = "";
    this.handleFocus = () => {
      this.hasFocus = true;
    };
    this.handleBlur = () => {
      this.hasFocus = false;
    };
    this.handleClick = () => {
      if (!this.disabled) {
        this.checked = true;
      }
    };
    this.addEventListener("blur", this.handleBlur);
    this.addEventListener("click", this.handleClick);
    this.addEventListener("focus", this.handleFocus);
  }
  connectedCallback() {
    super.connectedCallback();
    this.setInitialAttributes();
  }
  setInitialAttributes() {
    this.setAttribute("role", "radio");
    this.setAttribute("tabindex", "-1");
    this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
  }
  handleCheckedChange() {
    this.setAttribute("aria-checked", this.checked ? "true" : "false");
    this.setAttribute("tabindex", this.checked ? "0" : "-1");
  }
  handleDisabledChange() {
    this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
  }
  render() {
    const radioInputControlElement = unsafeStatic6(radioInputControlName);
    return html37`
      <div
        class=${[...inputClassNames()].join(" ")}
        data-color="${ifDefined18(this.color)}"
      >
        <${radioInputControlElement} ?checked="${this.checked}" color="${this.color}"></${radioInputControlElement}>
        <kobber-text-label>
          <slot part="label" class="${radioInputLabelClassName}"></slot>
        </kobber-text-label>
      </div>
    `;
  }
};
RadioInput$1.styles = [component_styles_default, radioInputStyles];
__decorateClass([
  state8()
], RadioInput$1.prototype, "hasFocus", 2);
__decorateClass([
  property34({ type: Boolean, reflect: true })
], RadioInput$1.prototype, "checked", 2);
__decorateClass([
  property34()
], RadioInput$1.prototype, "color", 2);
__decorateClass([
  property34({ type: Boolean, reflect: true })
], RadioInput$1.prototype, "disabled", 2);
__decorateClass([
  property34()
], RadioInput$1.prototype, "value", 2);
__decorateClass([
  watch("checked")
], RadioInput$1.prototype, "handleCheckedChange", 1);
__decorateClass([
  watch("disabled", { waitUntilFirstUpdate: true })
], RadioInput$1.prototype, "handleDisabledChange", 1);
RadioInput$1 = __decorateClass([
  customElement(radioInputName)
], RadioInput$1);

// src/content-blocks/components/text-block/TextBlock$1.ts
import { css as css46, html as html38 } from "lit";

// src/content-blocks/components/text-block/TextBlock$1.styles.ts
import { css as css45, unsafeCSS as unsafeCSS30 } from "lit";

// src/content-blocks/components/text-block/TextBlock$1.core.ts
import { layout as layout9 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var textBlockTokens = layout9["text-block"];

// src/content-blocks/components/text-block/TextBlock$1.styles.ts
var createTextBlockStyles = () => {
  return css45`
    .${unsafeCSS30("kobber-text-block")} {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: start;
      gap: var(${unsafeCSS30(textBlockTokens.gap)});
    }
  `;
};
var textBlockStyles = createTextBlockStyles();

// src/content-blocks/components/text-block/TextBlock$1.ts
var TextBlock$1 = class extends KobberElement {
  render() {
    return html38`<div class="kobber-text-block">
      <slot></slot>
    </div> `;
  }
};
TextBlock$1.styles = [
  textBlockStyles,
  css46`
      :host {
        display: block;
      }
    `
];
TextBlock$1 = __decorateClass([
  customElement("kobber-text-block")
], TextBlock$1);

// src/text/text-body/TextBody$1.ts
import { LitElement as LitElement20 } from "lit";
import { property as property35 } from "lit/decorators.js";
import { ifDefined as ifDefined19 } from "lit/directives/if-defined.js";
import { html as html39, unsafeStatic as unsafeStatic7 } from "lit/static-html.js";

// src/text/text-body/TextBody$1.core.ts
import { universal as universal15 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var textBodyTokens = universal15["text-body"];
var textBodyName = "kobber-text-body";
var textBodyLevelFallback = "div";
var sanitizeTextBodyLevel = (level) => level && textBodyLevels.includes(level) ? level : textBodyLevelFallback;
var textBodyLevels = ["p", "span", "div"];
var textBodySizes = objectKeys(textBodyTokens.text.size);
var textBodyFonts = objectKeys(textBodyTokens.text.font);
var textBodyColors = objectKeys(textBodyTokens.text.color);
var textBodyColorVariants = objectKeys(textBodyTokens.text.color.brand);
var textBodyContexts = objectKeys(textBodyTokens.text["line-height"].brand.medium);

// src/text/text-body/TextBody$1.styles.ts
import { css as css47, unsafeCSS as unsafeCSS31 } from "lit";
var createTextBodyStyles = () => css47`
.${unsafeCSS31(textBodyName)} {
  ${resetMargin()}
  ${defaultTypographyStyles()}
  ${fontSizeVariants4()}
  ${fontFamilyVariants4()}
  ${colorVariants7()}
  ${lineHeightVariants2()}
  display: flex;
  flex-direction: column;
  gap: 1em;
}`;
var fontSizeVariants4 = () => unsafeCSS31(
  textBodySizes.flatMap(
    (size) => `
&[data-size="${size}"] {
  ${setTypographyVariable("size", textBodyTokens.text.size[size])};
}`
  ).join("")
);
var fontFamilyVariants4 = () => unsafeCSS31(
  textBodyFonts.flatMap(
    (font) => `
&[data-font="${font}"] {
  ${setTypographyVariable("family", textBodyTokens.text.font[font])};
}`
  ).join("")
);
var colorVariants7 = () => unsafeCSS31(
  textBodyColors.flatMap(
    (color) => `
&[data-color="${color}"] {
${textBodyColorVariants.flatMap(
      (colorVariant) => `
  &[data-color-variant="${colorVariant}"] {
    ${setTypographyVariable("color", textBodyTokens.text.color[color][colorVariant])};
  }`
    ).join("")}
}`
  ).join("")
);
var lineHeightVariants2 = () => unsafeCSS31(
  textBodyFonts.flatMap(
    (font) => `
&[data-font="${font}"] {
  ${setTypographyVariable("family", textBodyTokens.text.font[font])};
  ${textBodySizes.flatMap(
      (size) => `
  &[data-size="${size}"] {
    ${textBodyContexts.flatMap(
        (context3) => `
    &[data-context="${context3}"] {
      ${setTypographyVariable(
          "lineHeight",
          textBodyTokens.text["line-height"][font][size][context3]
        )};
    }`
      ).join("")}
  }`
    ).join("")}
}`
  ).join("")
);
var textBodyStyles = createTextBodyStyles();

// src/text/text-body/TextBody$1.ts
var TextBody$1 = class extends LitElement20 {
  constructor() {
    super(...arguments);
    this.size = "medium";
    this.font = "brand";
    this.color = "brand";
    this.colorVariant = "tone-a";
    this.context = "short";
  }
  render() {
    const tag = sanitizeTextBodyLevel(this.level);
    return html39`
      <${unsafeStatic7(tag)}
        class="${textBodyName}"
        data-size="${ifDefined19(this.size)}"
        data-font="${ifDefined19(this.font)}"
        data-color="${ifDefined19(this.color)}"
        data-color-variant="${ifDefined19(this.colorVariant)}"
        data-context="${ifDefined19(this.context)}"
      >
        <slot></slot>
      </${unsafeStatic7(tag)}>
    `;
  }
};
TextBody$1.styles = [component_styles_default, textBodyStyles];
__decorateClass([
  property35()
], TextBody$1.prototype, "level", 2);
__decorateClass([
  property35()
], TextBody$1.prototype, "size", 2);
__decorateClass([
  property35()
], TextBody$1.prototype, "font", 2);
__decorateClass([
  property35()
], TextBody$1.prototype, "color", 2);
__decorateClass([
  property35({ attribute: "color-variant" })
], TextBody$1.prototype, "colorVariant", 2);
__decorateClass([
  property35()
], TextBody$1.prototype, "context", 2);
TextBody$1 = __decorateClass([
  customElement(textBodyName)
], TextBody$1);

// src/text/text-link/TextLink$1.ts
import { isExternalLink as isExternalLink2 } from "@gyldendal/kobber-base/utilities/index.js";
import { html as html40, LitElement as LitElement21 } from "lit";
import { property as property36 } from "lit/decorators.js";
import { ifDefined as ifDefined20 } from "lit/directives/if-defined.js";

// src/text/text-link/TextLink$1.core.ts
var textLinkName = "kobber-text-link";

// src/text/text-link/TextLink$1.styles.ts
import { component as component20, universal as universal17 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css49, unsafeCSS as unsafeCSS33 } from "lit";

// src/base/styles/focus.styles.ts
import { universal as universal16 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css48, unsafeCSS as unsafeCSS32 } from "lit";
var focus_styles_default = css48`
  outline: none;
  box-shadow: 0 0 0 var(${unsafeCSS32(universal16.focus.border.width)}) var(${unsafeCSS32(universal16.focus.border.color)});
  border-radius: var(${unsafeCSS32(universal16.focus.border.radius.small)});
`;

// src/text/text-link/TextLink$1.styles.ts
var createStyles3 = () => {
  return css49`
    .${unsafeCSS33(textLinkName)} {
      position: relative;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      text-decoration: none;
      gap: var(${unsafeCSS33(component20["text-link"].gap)});
      line-height: normal;

      &::after {
        content: "";
        position: absolute;
        border-bottom: var(${unsafeCSS33(component20["text-link"].border.width)}) solid;
        bottom: 0;
        right: 0;
        left: 0;
      }

      &[aria-disabled="true"],
      &.disabled {
        opacity: var(${unsafeCSS33(universal17.disabled.container.opacity)});
        opacity: 0.5;
        cursor: auto;
      }

      &:focus-visible,
      &.focus {
        ${focus_styles_default};
        padding: 0.5rem;
        &::after {
          /* prevents hover from colliding with focus border */
          bottom: 0.2rem;
          right: var(${unsafeCSS33(component20["text-link"].gap)});
          left: var(${unsafeCSS33(component20["text-link"].gap)});
        }
      }

      svg {
        display: inline;
        scale: 0.9;
      }
    }
  `;
};
var textLinkStyles = createStyles3();

// src/text/text-link/TextLink$1.ts
var TextLink$1 = class extends LitElement21 {
  constructor() {
    super(...arguments);
    this.disabled = false;
  }
  render() {
    const isDisabled = this.hasAttribute("disabled") || !this.href || this.href.length === 0;
    const isExternal = isExternalLink2(this.href);
    const target = this.target || (isExternal ? "_blank" : void 0);
    return html40`
      <a
        class="${textLinkName} ${this.className}"
        href=${ifDefined20(!isDisabled ? this.href : void 0)}
        target=${ifDefined20(target)}
        aria-disabled=${!!isDisabled}
      >
        <slot></slot>
      </a>
    `;
  }
};
TextLink$1.styles = [component_styles_default, textLinkStyles];
__decorateClass([
  property36()
], TextLink$1.prototype, "href", 2);
__decorateClass([
  property36()
], TextLink$1.prototype, "target", 2);
__decorateClass([
  property36({ type: Boolean })
], TextLink$1.prototype, "disabled", 2);
TextLink$1 = __decorateClass([
  customElement(textLinkName)
], TextLink$1);

// src/text/text-list/TextList$1.ts
import { LitElement as LitElement22 } from "lit";
import { property as property37 } from "lit/decorators.js";
import { ifDefined as ifDefined21 } from "lit/directives/if-defined.js";
import { html as html41 } from "lit/static-html.js";

// src/text/text-list/TextList$1.core.ts
import { component as component21, universal as universal18 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var textBodyTokens2 = universal18["text-body"];
var textListTokens = component21.list;
var textListName = "kobber-text-list";
var textListSizes = objectKeys(textListTokens.gap.ordered);
var textListColors = objectKeys(textBodyTokens2.text.color);
var textListColorVariants = objectKeys(textBodyTokens2.text.color.brand);
var textListTypeFallback = "ordered";
var textListSizeFallback = "medium";
var textListOrderedStyleTypes = ["decimal", "lower-alpha"];
var textListUnorderedStyleTypes = ["disc"];

// src/text/text-list/TextList$1.styles.ts
import { css as css50, unsafeCSS as unsafeCSS34 } from "lit";
var createTextListStyles = () => css50`
.${unsafeCSS34("kobber-text-list")} {
  display: flex;
  flex-direction: column;
  gap: var(--list-gap);

  counter-reset: var(--list-counter);
  
  --list-counter: list;


  :host(:not([slot="${unsafeCSS34("nested")}"])) & {
    color: var(--text-list-color);
    ${colorVariants8()};
  }

  :host([slot="${unsafeCSS34("nested")}"]) & {
    --list-counter: nested-list;
  }
  
  &[data-type="ordered"] {
    --list-item-alignment: baseline;
    --list-style-suffix: ".";
    --list-style: ${unsafeCSS34(getListStyle("ordered", 0))};
    :host([slot="${unsafeCSS34("nested")}"]) & {
      --list-style: ${unsafeCSS34(getListStyle("ordered", 1))};
    }

    &[data-size="medium"] {
      --list-gap: var(${unsafeCSS34(textListTokens.gap.ordered.medium)});
    }
    &[data-size="large"] {
      --list-gap: var(${unsafeCSS34(textListTokens.gap.ordered.large)});
    }
  }

  &[data-type="unordered"] {
    --list-item-alignment: start;
    --list-style-suffix: "";
    --list-style: ${unsafeCSS34(getListStyle("unordered", 0))};
    :host([slot="${unsafeCSS34("nested")}"]) & {
      --list-style: ${unsafeCSS34(getListStyle("unordered", 1))};
    }

    &[data-size="medium"] {
      --list-gap: var(${unsafeCSS34(textListTokens.gap.unordered.medium)});
    }
    &[data-size="large"] {
      --list-gap: var(${unsafeCSS34(textListTokens.gap.unordered.large)});
    }
  }
}
`;
var getListStyle = (style, nestingLevel) => {
  const getStyleTypesArray = (styleTypes) => {
    if (styleTypes === "ordered") {
      return textListOrderedStyleTypes;
    } else {
      return textListUnorderedStyleTypes;
    }
  };
  const getCurrentOrPreviousElement = (array, index) => {
    const previousNumber = index - 1;
    return array[index] !== void 0 ? array[index] : array[previousNumber];
  };
  return getCurrentOrPreviousElement(getStyleTypesArray(style), nestingLevel);
};
var colorVariants8 = () => unsafeCSS34(
  textListColors.flatMap(
    (textListColor) => textListColorVariants.flatMap((textListColorVariant) => {
      return `
              &[data-color="${textListColor}"][data-color-variant="${textListColorVariant}"] {
                --text-list-color: var(${textBodyTokens2.text.color[textListColor][textListColorVariant]});
              }
          `;
    })
  ).join("\n")
);
var textListStyles = createTextListStyles();

// src/text/text-list/TextList$1.ts
var TextList$1 = class extends LitElement22 {
  constructor() {
    super(...arguments);
    this.color = "brand";
    this.colorVariant = "tone-a";
    this.size = textListSizeFallback;
    this.type = textListTypeFallback;
  }
  render() {
    return html41`
      <div
        role="list"
        class="${textListName}"
        data-color="${ifDefined21(this.color)}"
        data-color-variant="${ifDefined21(this.colorVariant)}"
        data-size="${ifDefined21(this.size)}"
        data-type="${ifDefined21(this.type)}"
      >
        <slot></slot>
      </div>
    `;
  }
};
TextList$1.styles = [component_styles_default, textListStyles];
__decorateClass([
  property37()
], TextList$1.prototype, "color", 2);
__decorateClass([
  property37({ attribute: "color-variant" })
], TextList$1.prototype, "colorVariant", 2);
__decorateClass([
  property37()
], TextList$1.prototype, "size", 2);
__decorateClass([
  property37()
], TextList$1.prototype, "type", 2);
TextList$1 = __decorateClass([
  customElement(textListName)
], TextList$1);

// src/text/text-list-element/TextListElement$1.ts
import { LitElement as LitElement23 } from "lit";
import { html as html42 } from "lit/static-html.js";

// src/text/text-list-element/TextListElement$1.core.ts
import { component as component22 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var textListElementTokens = component22["_list-elements"];
var textListElementName = "kobber-text-list-element";
var nestedListSlotName = "nested";
var textListElementColors = objectKeys(textBodyTokens.text.color);
var textListElementColorVariants = objectKeys(textBodyTokens.text.color.brand);

// src/text/text-list-element/TextListElement$1.styles.ts
import { css as css51, unsafeCSS as unsafeCSS35 } from "lit";
var createTextListElementStyles = () => css51`
.${unsafeCSS35("kobber-text-list-element")} {

  display: flex;
  align-items: var(--list-item-alignment);
  gap: 0.5em;

  &::before {
    content: counter(var(--list-counter), var(--list-style)) var(--list-style-suffix);
    counter-increment: var(--list-counter);
  }

  .${unsafeCSS35("body")} {
    display: flex;
    flex-direction: column;
    [data-has-nested-list="true"] & {
      gap: var(${unsafeCSS35(textListTokens["list-block"].gap)});
    }
  }
}`;
var textListElementStyles = createTextListElementStyles();

// src/text/text-list-element/TextListElement$1.ts
import { property as property38, state as state9 } from "lit/decorators.js";
import { ifDefined as ifDefined22 } from "lit/directives/if-defined.js";
var TextListElement$1 = class extends LitElement23 {
  constructor() {
    super(...arguments);
    this.color = "brand";
    this.colorVariant = "tone-a";
    this._hasNestedList = false;
  }
  connectedCallback() {
    super.connectedCallback();
    this._hasNestedList = this.shadowRoot?.host.querySelector(`[slot=${nestedListSlotName}]`) !== null;
  }
  render() {
    return html42`
      <div role="listitem" class="${textListElementName}"
        data-has-nested-list="${this._hasNestedList}"
      >
        <kobber-text-body class="body" color="${ifDefined22(this.color)}" color-variant="${ifDefined22(this.colorVariant)}">
          <slot></slot>
          <slot name="${nestedListSlotName}"></slot>
        </kobber-text-body>
      </div>
    `;
  }
};
TextListElement$1.styles = [component_styles_default, textListElementStyles];
__decorateClass([
  property38({ attribute: "color" })
], TextListElement$1.prototype, "color", 2);
__decorateClass([
  property38({ attribute: "color-variant" })
], TextListElement$1.prototype, "colorVariant", 2);
__decorateClass([
  state9()
], TextListElement$1.prototype, "_hasNestedList", 2);
TextListElement$1 = __decorateClass([
  customElement(textListElementName)
], TextListElement$1);

// src/content-blocks/text-module/TextModule$1.ts
import { css as css53, html as html43 } from "lit";
import { property as property39, state as state10 } from "lit/decorators.js";
import { ifDefined as ifDefined23 } from "lit/directives/if-defined.js";

// src/content-blocks/text-module/TextModule$1.core.ts
import { component as component23 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var textModuleTokens = component23["text-module"];
var textModuleName = "kobber-text-module";
var textModuleClassnames = () => {
  return [textModuleName];
};
var textModuleColors = objectKeys(textModuleTokens.color.background);
var textModuleColorVariants = objectKeys(textModuleTokens.color.background.brand);

// src/content-blocks/text-module/TextModule$1.styles.ts
import { css as css52, unsafeCSS as unsafeCSS36 } from "lit";
var createTextModuleStyles = () => {
  return css52`
    .${unsafeCSS36("kobber-text-module")} {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: start;
      gap: var(${unsafeCSS36(textModuleTokens["inner-text-container"].gap)});
      padding: var(${unsafeCSS36(textModuleTokens.padding.top)}) var(${unsafeCSS36(textModuleTokens.padding.inline)}) var(${unsafeCSS36(textModuleTokens.padding.bottom)});
      min-height: 5em;
      border-radius: 1.5em;
      
      max-width: 600px;
      ::slotted(kobber-text-module) {
        max-width: 400px;
      }

      .header, .div {
        display: flex;
        flex-direction: column;
        align-items: start;
        gap: var(${unsafeCSS36(textModuleTokens.gap)});
      }

      background-color: var(--text-module-background-color);
      ${colorVariants9()};
    }
  `;
};
var colorVariants9 = () => unsafeCSS36(
  textModuleColors.flatMap((textModuleColor) => {
    return textModuleColorVariants.flatMap((textModuleColorVariant) => {
      return `
      &[data-color="${textModuleColor}"] {
          &[data-color-variant="${textModuleColorVariant}"] {
            --text-module-background-color: var(${textModuleTokens.color.background[textModuleColor][textModuleColorVariant]});
          }
        }`;
    });
  }).join("\n")
);
var textModuleStyles = createTextModuleStyles();

// src/content-blocks/text-module/TextModule$1.ts
var TextModule$1 = class extends KobberElement {
  constructor() {
    super(...arguments);
    this.color = "brand";
    this.colorVariant = "tone-a";
    this._noHeading = false;
  }
  connectedCallback() {
    super.connectedCallback();
    this._noHeading = this.shadowRoot?.host.querySelector("[slot=heading]") === null;
  }
  render() {
    return html43`<div class="${textModuleClassnames().join(" ")}" data-color="${ifDefined23(this.color)}" data-color-variant="${ifDefined23(this.colorVariant)}">
      ${this._noHeading ? html43`
            <div class="div">
              <slot name="Badge$1"></slot>
              <slot></slot>
            </div>
          ` : html43`
            <header class="header">
              <slot name="Badge$1"></slot>
              <slot name="heading"></slot>
            </header>
            <slot></slot>
      `}
    </div> `;
  }
};
TextModule$1.styles = [
  textModuleStyles,
  css53`
      :host {
        display: block;
      }
    `
];
__decorateClass([
  property39()
], TextModule$1.prototype, "color", 2);
__decorateClass([
  property39({ attribute: "color-variant" })
], TextModule$1.prototype, "colorVariant", 2);
__decorateClass([
  state10()
], TextModule$1.prototype, "_noHeading", 2);
TextModule$1 = __decorateClass([
  customElement("kobber-text-module")
], TextModule$1);

// src/text/text-wrapper/TextWrapper$1.ts
import { html as html44, LitElement as LitElement24 } from "lit";
import { property as property40 } from "lit/decorators.js";

// src/text/text-wrapper/TextWrapper$1.core.ts
var textWrapperName = "kobber-text-wrapper";
var textWrapperClassNames = ({
  fullWidth = false
}) => {
  const conditionalClassNames = [];
  if (!fullWidth) {
    conditionalClassNames.push("reading-max-width");
  }
  return [textWrapperName, ...conditionalClassNames];
};

// src/text/text-wrapper/TextWrapper$1.styles.ts
import { universal as universal19 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
import { css as css54, unsafeCSS as unsafeCSS37 } from "lit";
var createTextWrapperStyles = () => {
  const body = universal19["text-body"];
  return css54`
    .${unsafeCSS37("kobber-text-wrapper")} {
      display: flex;
      flex-direction: column;
      gap: 2rem;
      color: var(${unsafeCSS37(body.text.color.brand["tone-a"])});

      font-size: var(--typography-font-size);
      font-family: var(--typography-font-family);
      font-weight: var(--typography-font-weight);
      font-style: var(--typography-font-style);
      font-stretch: var(--typography-font-stretch);
      line-height: var(--typography-line-height);

      ${unsafeCSS37(getTypographyStyles("text-body"))}

      em,
      ::slotted(em) {
        /* color: var(--highlight-color); */
        font-style: normal;
      }
    }

    .${unsafeCSS37("reading-max-width")} {
      max-width: 75ch;
    }
  `;
};
var textWrapperStyles = createTextWrapperStyles();

// src/text/text-wrapper/TextWrapper$1.ts
var TextWrapper$1 = class extends LitElement24 {
  render() {
    return html44`
      <div class="${textWrapperClassNames({ fullWidth: this.fullWidth }).join(" ")} ${this.className}">
        <slot></slot>
      </div>
    `;
  }
};
TextWrapper$1.styles = [component_styles_default, textWrapperStyles];
__decorateClass([
  property40({ type: Boolean })
], TextWrapper$1.prototype, "fullWidth", 2);
TextWrapper$1 = __decorateClass([
  customElement(textWrapperName)
], TextWrapper$1);

// src/button/theme-button/ThemeButton$1.ts
import { property as property41 } from "lit/decorators.js";

// src/button/theme-button/ThemeButton$1.styles.ts
import { css as css55, unsafeCSS as unsafeCSS38 } from "lit";

// src/button/theme-button/ThemeButton$1.core.ts
import { component as component24 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var themeButtonName = "kobber-theme-button";
var themeButtonTokens = component24["theme-button"];
var themeButtonColors = objectKeys(themeButtonTokens.background.color);
var themeButtonColorVariants = objectKeys(
  themeButtonTokens.background.color.accent.primary
);
var themeButtonColorLevels = [
  ...objectKeys(themeButtonTokens.background.color.accent),
  ...objectKeys(themeButtonTokens.border.color.accent)
];

// src/button/theme-button/ThemeButton$1.styles.ts
var createThemeButtonStyles = () => css55`
.${unsafeCSS38("kobber-button")} {
  ${colorVariants10()}
}`;
var colorVariants10 = () => unsafeCSS38(
  themeButtonColors.flatMap(
    (color) => themeButtonColorVariants.flatMap(
      (colorVariant) => themeButtonColorLevels.flatMap((colorLevel) => {
        const colorSelector = `[data-color="${color}"]`;
        const colorVariantSelector = `[data-color-variant="${colorVariant}"]`;
        const colorLevelSelector = `[data-color-level="${colorLevel}"]`;
        const backgroundColor = (
          // @ts-expect-error
          themeButtonTokens.background.color[color]?.[colorLevel]?.[colorVariant]
        );
        return `
  &${colorSelector}${colorVariantSelector}${colorLevelSelector} {
   ${buttonColorVariables(getIconColor(color, colorVariant, colorLevel), backgroundColor?.fallback, backgroundColor?.hover)}
  }`;
      })
    )
  ).join("\n")
);
var themeButtonStyles = createThemeButtonStyles();

// src/button/theme-button/ThemeButton$1.ts
var ThemeButton$1 = class extends ButtonBase$1 {
  constructor() {
    super(...arguments);
    this.color = "accent";
    this.colorLevel = "primary";
    this.colorVariant = "tone-a";
  }
};
ThemeButton$1.styles = [__superGet(ThemeButton$1, ThemeButton$1, "styles"), themeButtonStyles];
__decorateClass([
  property41({ attribute: "color" })
], ThemeButton$1.prototype, "color", 2);
__decorateClass([
  property41({ attribute: "color-level" })
], ThemeButton$1.prototype, "colorLevel", 2);
__decorateClass([
  property41({ attribute: "color-variant" })
], ThemeButton$1.prototype, "colorVariant", 2);
ThemeButton$1 = __decorateClass([
  customElement(themeButtonName)
], ThemeButton$1);

// src/text/title/Title$1.ts
import { LitElement as LitElement25 } from "lit";
import { property as property42 } from "lit/decorators.js";
import { ifDefined as ifDefined24 } from "lit/directives/if-defined.js";
import { html as html45, unsafeStatic as unsafeStatic8 } from "lit/static-html.js";

// src/text/title/Title$1.core.ts
import { universal as universal20 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var titleTokens = universal20["text-title"];
var titleName = "kobber-title";
var titleLevelFallback = "h2";
var sanitizeTitleLevel = (level) => level && titleLevels.includes(level) ? level : titleLevelFallback;
var titleLevels = ["h1", "h2", "h3", "h4", "h5", "h6", "span", "div"];
var titleSizes = objectKeys(titleTokens.text.size);
var titleFonts = objectKeys(titleTokens.text.font);
var titleColors = objectKeys(titleTokens.text.color);
var titleColorVariants = objectKeys(titleTokens.text.color.brand);

// src/text/title/Title$1.styles.ts
import { css as css56, unsafeCSS as unsafeCSS39 } from "lit";
var createTitleStyles = () => css56`
.${unsafeCSS39(titleName)} {
  ${resetMargin()}
  ${defaultTypographyStyles()}
  ${fontSizeVariants5()}
  ${fontFamilyVariants5()}
  ${colorVariants11()}
  ${lineHeightVariants3()}
}`;
var fontSizeVariants5 = () => unsafeCSS39(
  titleSizes.flatMap(
    (size) => `
&[data-size="${size}"] {
  ${setTypographyVariable("size", titleTokens.text.size[size])};
}`
  ).join("")
);
var fontFamilyVariants5 = () => unsafeCSS39(
  titleFonts.flatMap(
    (font) => `
&[data-font="${font}"] {
  ${setTypographyVariable("family", titleTokens.text.font[font])};
}`
  ).join("")
);
var colorVariants11 = () => unsafeCSS39(
  titleColors.flatMap(
    (color) => `
&[data-color="${color}"] {
${titleColorVariants.flatMap(
      (colorVariant) => `
  &[data-color-variant="${colorVariant}"] {
    ${setTypographyVariable("color", titleTokens.text.color[color][colorVariant])};
  }`
    ).join("")}
}`
  ).join("")
);
var lineHeightVariants3 = () => unsafeCSS39(
  titleFonts.flatMap(
    (font) => `
&[data-font="${font}"] {
  ${setTypographyVariable("family", titleTokens.text.font[font])};
  ${titleSizes.flatMap(
      (size) => `
  &[data-size="${size}"] {
    ${setTypographyVariable("lineHeight", titleTokens.text["line-height"][font][size])};
  }`
    ).join("")}
}`
  ).join("")
);
var titleStyles = createTitleStyles();

// src/text/title/Title$1.ts
var Title$1 = class extends LitElement25 {
  constructor() {
    super(...arguments);
    this.size = "large";
    this.font = "brand";
    this.color = "brand";
    this.colorVariant = "tone-a";
  }
  render() {
    const tag = sanitizeTitleLevel(this.level);
    return html45`
      <${unsafeStatic8(tag)} class="${titleName}"
        data-level="${ifDefined24(this.level)}"
        data-size="${ifDefined24(this.size)}"
        data-font="${ifDefined24(this.font)}"
        data-color="${ifDefined24(this.color)}"
        data-color-variant="${ifDefined24(this.colorVariant)}"
      >
        <slot></slot>
      </${unsafeStatic8(tag)}>
    `;
  }
};
Title$1.styles = [component_styles_default, titleStyles];
__decorateClass([
  property42()
], Title$1.prototype, "level", 2);
__decorateClass([
  property42()
], Title$1.prototype, "size", 2);
__decorateClass([
  property42()
], Title$1.prototype, "font", 2);
__decorateClass([
  property42()
], Title$1.prototype, "color", 2);
__decorateClass([
  property42({ attribute: "color-variant" })
], Title$1.prototype, "colorVariant", 2);
Title$1 = __decorateClass([
  customElement(titleName)
], Title$1);

// src/button/ui-button/UiButton$1.ts
import { property as property43 } from "lit/decorators.js";

// src/button/ui-button/UiButton$1.core.ts
import { component as component25 } from "@gyldendal/kobber-base/themes/tokens.css-variables.js";
var uiButtonName = "kobber-ui-button";
var uiButtonTokens = component25["ui-button"];
var uiButtonColors = objectKeys(uiButtonTokens.background.color);
var uiButtonColorVariants = objectKeys(uiButtonTokens.background.color.informative);

// src/button/ui-button/UiButton$1.styles.ts
import { css as css57, unsafeCSS as unsafeCSS40 } from "lit";
var createUiButtonStyles = () => css57`
.${unsafeCSS40("kobber-button")} {
  ${colorVariants12()}
}`;
var colorVariants12 = () => unsafeCSS40(
  uiButtonColors.flatMap(
    (color) => uiButtonColorVariants.flatMap((colorVariant) => {
      const colorSelector = `[data-color="${color}"]`;
      const colorVariantSelector = `[data-color-variant="${colorVariant}"]`;
      const backgroundColor = uiButtonTokens.background.color[color]?.[colorVariant];
      return `
  &${colorSelector}${colorVariantSelector} {
   ${buttonColorVariables(getIconColor(color, colorVariant, "primary"), backgroundColor?.fallback, backgroundColor?.hover)}
  }`;
    })
  ).join("\n")
);
var uiButtonStyles = createUiButtonStyles();

// src/button/ui-button/UiButton$1.ts
var UiButton$1 = class extends ButtonBase$1 {
  constructor() {
    super(...arguments);
    this.color = "informative";
    this.colorVariant = "tone-a";
  }
};
UiButton$1.styles = [__superGet(UiButton$1, UiButton$1, "styles"), uiButtonStyles];
__decorateClass([
  property43({ attribute: "color" })
], UiButton$1.prototype, "color", 2);
__decorateClass([
  property43({ attribute: "color-variant" })
], UiButton$1.prototype, "colorVariant", 2);
UiButton$1 = __decorateClass([
  customElement(uiButtonName)
], UiButton$1);

import { Accordion as Accordion$1, AspectRatio as AspectRatio$1, Badge as Badge$1, BadgeIcon as BadgeIcon$1, BoxLayout as BoxLayout$1, Button as Button$1, ButtonBase as ButtonBase$1, CardLayout as CardLayout$1, CardLayoutColumnAspectRatio as CardLayoutColumnAspectRatio$1, Carousel as Carousel$1, CarouselButton as CarouselButton$1, CheckboxGroup as CheckboxGroup$1, CheckboxInput as CheckboxInput$1, ContentTopBlock as ContentTopBlock$1, ContentWrapper as ContentWrapper$1, Display as Display$1, Divider as Divider$1, Dropdown as Dropdown$1, Grid as Grid$1, GridColumn as GridColumn$1, GridColumnAspectRatio as GridColumnAspectRatio$1, Heading as Heading$1, HorizontalLayout as HorizontalLayout$1, HorizontalLayoutColumn as HorizontalLayoutColumn$1, Lead as Lead$1, Link as Link$1, List as List$1, ListItem as ListItem$1, MediaModule as MediaModule$1, NavLink as NavLink$1, RadioGroup as RadioGroup$1, RadioInput as RadioInput$1, RadioInputControl as RadioInputControl$1, TextBlock as TextBlock$1, TextBody as TextBody$1, TextLabel as TextLabel$1, TextLink as TextLink$1, TextList as TextList$1, TextListElement as TextListElement$1, TextModule as TextModule$1, TextWrapper as TextWrapper$1, ThemeButton as ThemeButton$1, ThemeContext as ThemeContext$1, Title as Title$1, UiButton as UiButton$1 } from '../web-components/index.js';

declare const Accordion: _lit_react.ReactWebComponent<Accordion$1, {}>;
declare const AspectRatio: _lit_react.ReactWebComponent<AspectRatio$1, {}>;
declare const Badge: _lit_react.ReactWebComponent<Badge$1, {}>;
declare const BadgeIcon: _lit_react.ReactWebComponent<BadgeIcon$1, {}>;
declare const BoxLayout: _lit_react.ReactWebComponent<BoxLayout$1, {}>;
declare const Button: _lit_react.ReactWebComponent<Button$1, {}>;
declare const ButtonBase: _lit_react.ReactWebComponent<ButtonBase$1, {}>;
declare const CardLayout: _lit_react.ReactWebComponent<CardLayout$1, {}>;
declare const CardLayoutColumnAspectRatio: _lit_react.ReactWebComponent<CardLayoutColumnAspectRatio$1, {}>;
declare const Carousel: _lit_react.ReactWebComponent<Carousel$1, {}>;
declare const CarouselButton: _lit_react.ReactWebComponent<CarouselButton$1, {}>;
declare const CheckboxGroup: _lit_react.ReactWebComponent<CheckboxGroup$1, {}>;
declare const CheckboxInput: _lit_react.ReactWebComponent<CheckboxInput$1, {}>;
declare const ContentTopBlock: _lit_react.ReactWebComponent<ContentTopBlock$1, {}>;
declare const ContentWrapper: _lit_react.ReactWebComponent<ContentWrapper$1, {}>;
declare const Display: _lit_react.ReactWebComponent<Display$1, {}>;
declare const Divider: _lit_react.ReactWebComponent<Divider$1, {}>;
declare const Dropdown: _lit_react.ReactWebComponent<Dropdown$1, {}>;
declare const Grid: _lit_react.ReactWebComponent<Grid$1, {}>;
declare const GridColumn: _lit_react.ReactWebComponent<GridColumn$1, {}>;
declare const GridColumnAspectRatio: _lit_react.ReactWebComponent<GridColumnAspectRatio$1, {}>;
declare const Heading: _lit_react.ReactWebComponent<Heading$1, {}>;
declare const HorizontalLayout: _lit_react.ReactWebComponent<HorizontalLayout$1, {}>;
declare const HorizontalLayoutColumn: _lit_react.ReactWebComponent<HorizontalLayoutColumn$1, {}>;
declare const Lead: _lit_react.ReactWebComponent<Lead$1, {}>;
declare const Link: _lit_react.ReactWebComponent<Link$1, {}>;
declare const List: _lit_react.ReactWebComponent<List$1, {}>;
declare const ListItem: _lit_react.ReactWebComponent<ListItem$1, {}>;
declare const MediaModule: _lit_react.ReactWebComponent<MediaModule$1, {}>;
declare const NavLink: _lit_react.ReactWebComponent<NavLink$1, {}>;
declare const RadioGroup: _lit_react.ReactWebComponent<RadioGroup$1, {}>;
declare const RadioInput: _lit_react.ReactWebComponent<RadioInput$1, {}>;
declare const RadioInputControl: _lit_react.ReactWebComponent<RadioInputControl$1, {}>;
declare const TextBlock: _lit_react.ReactWebComponent<TextBlock$1, {}>;
declare const TextBody: _lit_react.ReactWebComponent<TextBody$1, {}>;
declare const TextLabel: _lit_react.ReactWebComponent<TextLabel$1, {}>;
declare const TextLink: _lit_react.ReactWebComponent<TextLink$1, {}>;
declare const TextList: _lit_react.ReactWebComponent<TextList$1, {}>;
declare const TextListElement: _lit_react.ReactWebComponent<TextListElement$1, {}>;
declare const TextModule: _lit_react.ReactWebComponent<TextModule$1, {}>;
declare const TextWrapper: _lit_react.ReactWebComponent<TextWrapper$1, {}>;
declare const ThemeButton: _lit_react.ReactWebComponent<ThemeButton$1, {}>;
declare const ThemeContext: _lit_react.ReactWebComponent<ThemeContext$1, {}>;
declare const Title: _lit_react.ReactWebComponent<Title$1, {}>;
declare const UiButton: _lit_react.ReactWebComponent<UiButton$1, {}>;

const m1 ={ Accordion, AspectRatio, Badge, BadgeIcon, BoxLayout, Button, ButtonBase, CardLayout, CardLayoutColumnAspectRatio, Carousel, CarouselButton, CheckboxGroup, CheckboxInput, ContentTopBlock, ContentWrapper, Display, Divider, Dropdown, Grid, GridColumn, GridColumnAspectRatio, Heading, HorizontalLayout, HorizontalLayoutColumn, Lead, Link, List, ListItem, MediaModule, NavLink, RadioGroup, RadioInput, RadioInputControl, TextBlock, TextBody, TextLabel, TextLink, TextList, TextListElement, TextModule, TextWrapper, ThemeButton, ThemeContext, Title, UiButton }

// src/base/config.ts
var defaultConfig = {
  autoRegisterWebComponents: true
};
var resolveConfig;
var promise = new Promise((resolve) => {
  resolveConfig = resolve;
});
var setConfig = (config = defaultConfig) => resolveConfig(config);

// src/base/init.ts
var init = (config) => setConfig(config);
const m0 =  {init};

/**
 * References:
 *
 * ContentTemplates -> dynamic-template -> @gyldendal/kobber-components@^0.7.2
 * SmartVurdering   -> smartvurdering   -> @gyldendal/kobber-components@^0.3.14
 * SmartExercise    -> smartexercise    -> @gyldendal/kobber-components@^0.4.0
 * Skolestudio      -> app              -> @gyldendal/kobber-components@0.6.10
 */
export const references = {
    "init": [
        /**
         * Imported symbol:   init
         * Installed package: @gyldendal/kobber-components@^0.7.2
         * Repo:              ContentTemplates
         * Repo package:      dynamic-templates
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/contentTemplates/src/base/utility/kobber-registry.ts
         */
        {
            symbol: m0.init
        },
        /**
         * Imported symbol:   init
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/integrations/kobber/autoRegisterWebComponents.ts
         */
        {
            symbol: m0.init
        }
    ],
    "BoxLayout": [
        /**
         * Imported symbol:   BoxLayout
         * Installed package: undefined@undefined
         * Repo:              Skolestudio
         * Repo package:      ui
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/packages/ui/components/disclosure/Disclosure.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: undefined@undefined
         * Repo:              Skolestudio
         * Repo package:      storybook
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/packages/ui/components/disclosure/Disclosure.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/frontPage/FrontPage.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/platformFeedPage/PlatformFeedMainPage.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/platformFeedPage/PlatformFeedSubPage.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/topicPage/TopicContent.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/wordDictionaryPage/WordDictionaryPage.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/page/appHeader/AppHeader.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/aftenpostenSkolePage/header/AftenpostenNewsLinkHeader.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/topicPage/categoryFilter/CategoryFilterButtons.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/topicPage/intro/Intro.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/pageComposition/components/group/Group.tsx
         */
        {
            symbol: m1.BoxLayout
        },
        /**
         * Imported symbol:   BoxLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/topicPage/resources/groupModal/GroupModal.tsx
         */
        {
            symbol: m1.BoxLayout
        }
    ],
    "Grid": [
        /**
         * Imported symbol:   Grid
         * Installed package: undefined@undefined
         * Repo:              Skolestudio
         * Repo package:      assignment
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/packages/assignment/src/work/list/card/Card.tsx
         */
        {
            symbol: m1.Grid
        },
        /**
         * Imported symbol:   Grid
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/devTools/debugPlugin/DebugPlugin.tsx
         */
        {
            symbol: m1.Grid
        },
        /**
         * Imported symbol:   Grid
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/schoolLibrary/SchoolLibrary.tsx
         */
        {
            symbol: m1.Grid
        },
        /**
         * Imported symbol:   Grid
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/page/appHeader/AppHeader.tsx
         */
        {
            symbol: m1.Grid
        },
        /**
         * Imported symbol:   Grid
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/frontPage/footer/Footer.tsx
         */
        {
            symbol: m1.Grid
        },
        /**
         * Imported symbol:   Grid
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/schoolLibrary/toolbar/Toolbar.tsx
         */
        {
            symbol: m1.Grid
        }
    ],
    "GridColumn": [
        /**
         * Imported symbol:   GridColumn
         * Installed package: undefined@undefined
         * Repo:              Skolestudio
         * Repo package:      assignment
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/packages/assignment/src/work/list/card/Card.tsx
         */
        {
            symbol: m1.GridColumn
        },
        /**
         * Imported symbol:   GridColumn
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/devTools/debugPlugin/DebugPlugin.tsx
         */
        {
            symbol: m1.GridColumn
        },
        /**
         * Imported symbol:   GridColumn
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/page/appHeader/AppHeader.tsx
         */
        {
            symbol: m1.GridColumn
        },
        /**
         * Imported symbol:   GridColumn
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/frontPage/footer/Footer.tsx
         */
        {
            symbol: m1.GridColumn
        }
    ],
    "ThemeContext": [
        /**
         * Imported symbol:   ThemeContext
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/theme/ThemeProvider.tsx
         */
        {
            symbol: m1.ThemeContext
        }
    ],
    "Carousel": [
        /**
         * Imported symbol:   Carousel
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/documentCollection/DocumentCollection.tsx
         */
        {
            symbol: m1.Carousel
        }
    ],
    "HorizontalLayout": [
        /**
         * Imported symbol:   HorizontalLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/documentCollection/DocumentCollection.tsx
         */
        {
            symbol: m1.HorizontalLayout
        }
    ],
    "HorizontalLayoutColumn": [
        /**
         * Imported symbol:   HorizontalLayoutColumn
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/documentCollection/DocumentCollection.tsx
         */
        {
            symbol: m1.HorizontalLayoutColumn
        }
    ],
    "CheckboxInput": [
        /**
         * Imported symbol:   CheckboxInput
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/userLogFeedback/UserLogFeedback.tsx
         */
        {
            symbol: m1.CheckboxInput
        },
        /**
         * Imported symbol:   CheckboxInput
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/assignment/toStudent/StudentCheckboxGroup.tsx
         */
        {
            symbol: m1.CheckboxInput
        }
    ],
    "Button": [
        /**
         * Imported symbol:   Button
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/previewPage/KobberNavBar.tsx
         */
        {
            symbol: m1.Button
        }
    ],
    "TextBody": [
        /**
         * Imported symbol:   TextBody
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/previewPage/KobberNavBar.tsx
         */
        {
            symbol: m1.TextBody
        }
    ],
    "CardLayout": [
        /**
         * Imported symbol:   CardLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/frontPage/space/SpaceTiles.tsx
         */
        {
            symbol: m1.CardLayout
        },
        /**
         * Imported symbol:   CardLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/topicPage/playlistGrid/TopicContentGrid.tsx
         */
        {
            symbol: m1.CardLayout
        },
        /**
         * Imported symbol:   CardLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/topicPage/resources/groupModal/GroupModal.tsx
         */
        {
            symbol: m1.CardLayout
        },
        /**
         * Imported symbol:   CardLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/topicPage/resources/groupPreview/GroupGridPreview.tsx
         */
        {
            symbol: m1.CardLayout
        },
        /**
         * Imported symbol:   CardLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/pageComposition/components/group/components/Collection.tsx
         */
        {
            symbol: m1.CardLayout
        },
        /**
         * Imported symbol:   CardLayout
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/pageComposition/components/group/components/Disclosure.tsx
         */
        {
            symbol: m1.CardLayout
        }
    ],
    "CardLayoutColumnAspectRatio": [
        /**
         * Imported symbol:   CardLayoutColumnAspectRatio
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/frontPage/space/SpaceTiles.tsx
         */
        {
            symbol: m1.CardLayoutColumnAspectRatio
        },
        /**
         * Imported symbol:   CardLayoutColumnAspectRatio
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/topicPage/playlistGrid/TopicContentGrid.tsx
         */
        {
            symbol: m1.CardLayoutColumnAspectRatio
        },
        /**
         * Imported symbol:   CardLayoutColumnAspectRatio
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/topicPage/resources/groupModal/GroupModal.tsx
         */
        {
            symbol: m1.CardLayoutColumnAspectRatio
        },
        /**
         * Imported symbol:   CardLayoutColumnAspectRatio
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/topicPage/resources/groupPreview/GroupGridPreview.tsx
         */
        {
            symbol: m1.CardLayoutColumnAspectRatio
        },
        /**
         * Imported symbol:   CardLayoutColumnAspectRatio
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/pageComposition/components/group/components/Collection.tsx
         */
        {
            symbol: m1.CardLayoutColumnAspectRatio
        },
        /**
         * Imported symbol:   CardLayoutColumnAspectRatio
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/common/pageComposition/components/group/components/Disclosure.tsx
         */
        {
            symbol: m1.CardLayoutColumnAspectRatio
        }
    ],
    "Link": [
        /**
         * Imported symbol:   Link
         * Installed package: @gyldendal/kobber-components@0.6.10
         * Repo:              Skolestudio
         * Repo package:      app
         *
         * @see file://C:/Users/gnfoli/AppData/Local/Temp/temporary-repos/skolestudio/client/apps/app/src/pages/platformFeedPage/navigation/styles.ts
         */
        {
            symbol: m1.Link
        }
    ],
};
