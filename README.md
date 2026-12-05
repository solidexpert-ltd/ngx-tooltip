# @solidexpert/ngx-tooltip

<!-- solidexpert-ecosystem-start -->
[![npm version](https://img.shields.io/npm/v/%40solidexpert%2Fngx-tooltip?color=cb3837&label=npm)](https://www.npmjs.com/package/@solidexpert/ngx-tooltip) [![Docs](https://img.shields.io/badge/docs-docs.solid.expert-3f78e0)](https://docs.solid.expert/library/ngx-tooltip) [![Maintained by Solidexpert](https://img.shields.io/badge/maintained%20by-solid.expert-1f2937)](https://solid.expert)

> **Documentation:** [https://docs.solid.expert/library/ngx-tooltip](https://docs.solid.expert/library/ngx-tooltip) · **npm:** [`@solidexpert/ngx-tooltip`](https://www.npmjs.com/package/@solidexpert/ngx-tooltip) · **GitHub:** [solidexpert-ltd/ngx-tooltip](https://github.com/solidexpert-ltd/ngx-tooltip) · **Website:** [solid.expert](https://solid.expert)
<!-- solidexpert-ecosystem-end -->

Simple tooltip directive for Angular. It uses Bootstrap 3 tooltip CSS classes and does not depend on jQuery.

Fork of [pleerock/ngx-tooltip](https://github.com/pleerock/ngx-tooltip) (`ngx-tooltip` 0.0.9). Maintained by [solidexpert-ltd](https://github.com/solidexpert-ltd).

![angular tooltip](https://raw.githubusercontent.com/pleerock/ngx-tooltip/master/resources/tooltip-example.png)

The library is built for Angular 22 with Zone.js change detection. It does not use zoneless change detection.

## Installation

```bash
npm install @solidexpert/ngx-tooltip
```

Peers: `@angular/core` and `@angular/common` `>=22`, `rxjs` `^7.8.2`.

Include Bootstrap 3 tooltip CSS (or equivalent rules for `.tooltip`, `.tooltip-inner`, `.tooltip-arrow`, `.fade`, `.in`, and the placement classes). The directive only positions the element and toggles those classes.

## Usage

String tooltip:

```html
<span tooltip="content to be shown in the tooltip"
      [tooltipDisabled]="false"
      [tooltipAnimation]="true"
      tooltipPlacement="top">
  element on which this tooltip is applied.
</span>
```

Dynamic HTML, using a `tooltip-content` template reference:

```html
<tooltip-content #myTooltip [animation]="true" placement="left">
  <b>Very</b> <span style="color: #C21F39">Dynamic</span> <span style="color: #00b3ee">Reusable</span>
  <b><i><span style="color: #ffc520">Tooltip With</span></i></b> <small>Html support</small>.
</tooltip-content>

<button [tooltip]="myTooltip">element on which this tooltip is applied.</button>
```

### `tooltip` directive

| Input | Description | Default |
| --- | --- | --- |
| `tooltip` | String message, or a `TooltipContent` instance. | |
| `tooltipDisabled` | When true, the tooltip is not shown. | `false` |
| `tooltipAnimation` | Toggles the Bootstrap fade class. | `true` |
| `tooltipPlacement` | `top`, `bottom`, `left`, or `right`. | `bottom` |

`show()` and `hide()` run on mouse enter/leave and focus in/out. They are also public methods.

### `tooltip-content`

| Input | Description | Default |
| --- | --- | --- |
| `animation` | Toggles the Bootstrap fade class. | `true` |
| `placement` | `top`, `bottom`, `left`, or `right`. | `bottom` |
| `content` | Plain-text message when the tooltip is created from a string. | |
| `hostElement` | Element the tooltip is positioned against. Set by the directive. | |

### NgModule

```typescript
import { TooltipModule } from '@solidexpert/ngx-tooltip';

@NgModule({
  imports: [TooltipModule],
})
export class AppModule {}
```

### Standalone

```typescript
import { Tooltip, TooltipContent } from '@solidexpert/ngx-tooltip';

@Component({
  selector: 'app',
  imports: [Tooltip, TooltipContent],
  template: `
    <span tooltip="Hello fact!"><b>fact</b></span>
  `,
})
export class App {}
```

## License

MIT. Copyright (c) 2016-2017 Umed Khudoiberdiev. See [LICENSE](LICENSE).
