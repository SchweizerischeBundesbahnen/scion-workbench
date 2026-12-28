---
name: scion-workbench-usage
description: >-
  Build standalone Angular apps with `@scion/workbench`: views, parts,
  perspectives, routing, dialogs, popups, message boxes, notifications, theming,
  i18n, and storage. Do NOT use for microfrontend integration or
  `@scion/workbench-client` (use `scion-workbench-mfe`) or
  `@scion/microfrontend-platform` primitives (use
  `scion-microfrontend-platform-usage`).
license: EPL-2.0
metadata:
  package: "@scion/workbench"
  angular: "20.x - 22.x"
  repository: "https://github.com/SchweizerischeBundesbahnen/scion-workbench"
---

# SCION Workbench (`@scion/workbench`)

`@scion/workbench` enables standalone Angular applications with flexible, user-personalizable multi-view layouts: parts docked to the sides or split relatively, stacked draggable view tabs (even across browser windows), named perspectives, and context-aware overlays (dialogs, popups, message boxes, notifications).

> **Scope boundary**: This skill covers **standalone Angular** usage of `@scion/workbench`. For microfrontend host/client integration (`@scion/workbench-client`, `microfrontendPlatform` config, manifest capabilities/intentions), use `scion-workbench-mfe`.

## Quickstart

### 1. Install & Styles

```bash
npm install @scion/workbench @scion/toolkit @scion/components @angular/cdk --save
```

Import the workbench SCSS module in `styles.scss`:

```scss
@use '@scion/workbench';
```

Built-in icons use the workbench icon font placed in `/public/fonts` (configurable via `$icon-font`), and the default icon provider for custom part icons uses Material Symbols (`Material+Symbols+Rounded`).

### 2. Provide Workbench & Routes (`app.config.ts`)

```ts
import {ApplicationConfig} from '@angular/core';
import {provideRouter} from '@angular/router';
import {provideAnimations} from '@angular/platform-browser/animations';
import {
  canMatchWorkbenchPart,
  MAIN_AREA,
  provideWorkbench,
  WorkbenchLayoutFactory,
} from '@scion/workbench';

export const appConfig: ApplicationConfig = {
  providers: [
    provideWorkbench({
      layout: (factory: WorkbenchLayoutFactory) => factory
        .addPart(MAIN_AREA)
        .addPart('navigator', {dockTo: 'left-top'}, {label: 'Navigator', icon: 'folder'})
        .navigatePart(MAIN_AREA, [], {hint: 'welcome'})
        .navigatePart('navigator', [], {hint: 'navigator'})
        .activatePart('navigator'),
    }),
    provideRouter([
      {path: '', canMatch: [canMatchWorkbenchPart('welcome')], loadComponent: () => import('./welcome.component')},
      {path: '', canMatch: [canMatchWorkbenchPart('navigator')], loadComponent: () => import('./navigator.component')},
      {path: 'products/:id', loadComponent: () => import('./product.component')},
    ]),
    provideAnimations(),
  ],
};
```

### 3. Render `<wb-workbench>` (`app.component.ts` / `.scss`)

```ts
import {Component} from '@angular/core';
import {WorkbenchComponent} from '@scion/workbench';

@Component({
  selector: 'app-root',
  imports: [WorkbenchComponent],
  template: `<wb-workbench/>`,
  styles: `wb-workbench { position: absolute; inset: 0; }`,
})
export class AppComponent {}
```

## Core Concepts

- **Layout & Parts**: A `WorkbenchLayout` is an immutable arrangement of parts and views. Parts are either **docked** (`left-top`, `left-bottom`, `right-top`, `right-bottom`, `bottom-left`, `bottom-right`) or positioned **relative** (`align: 'left' | 'right' | 'top' | 'bottom'`, `ratio`) to another part.
- **`MAIN_AREA`**: Special part (`MAIN_AREA = 'part.main-area'`) where views open by default. Shared across all perspectives and preserved when switching or resetting perspectives.
- **Perspectives**: Named layouts registered via `WorkbenchConfig.layout` (`WorkbenchPerspectives`) or `WorkbenchService.registerPerspective(...)`. Switch with `WorkbenchService.switchPerspective(id)` and reset with `WorkbenchService.resetPerspective()`.
- **Views & Parts as Routes**: Both views and parts render Angular routes. A navigated part displays its routed component only when its view stack is empty. Views can be dragged across parts (except into/out of docked parts or navigated non-main-area parts).
- **Signals-first API**: `WorkbenchService`, `WorkbenchView`, `WorkbenchPart`, `WorkbenchDialog`, `WorkbenchPopup`, and `WorkbenchNotification` expose reactive Angular `Signal` properties (`layout`, `views`, `parts`, `active`, `focused`, `dirty`, `title`, etc.).
- **Context-bound Overlays**: Dialogs, message boxes, and popups bind to the calling workbench context (view, part, dialog, etc.) by default—hidden when the context is inactive and closed when disposed.

## Essential Patterns

### Open, Navigate, and Close Views

```ts
import {inject} from '@angular/core';
import {WorkbenchRouter} from '@scion/workbench';

const router = inject(WorkbenchRouter);

// Navigate matching view or open a new view in MAIN_AREA (target: 'auto' by default)
await router.navigate(['products', 42]);

// Always open a new view tab
await router.navigate(['products', 42], {target: 'blank', activate: true});

// Navigate with empty path + hint (keeps URL clean) and persistent JSON data
await router.navigate([], {hint: 'search', data: {query: 'rail'}});

// Close views matching path (supports '*' wildcard segment)
await router.navigate(['products', '*'], {close: true});

// Modify layout atomically (immutable fluent API)
await router.navigate(layout => layout
  .addPart('details', {relativeTo: MAIN_AREA, align: 'right', ratio: 0.3})
  .navigatePart('details', ['details']));
```

In templates, use `WorkbenchRouterLinkDirective` (`[wbRouterLink]`):

```html
<a [wbRouterLink]="['/products', product.id]" [wbRouterLinkExtras]="{target: 'blank'}">
  Open Product
</a>
```

### Interact with the Current View

```ts
import {Component, inject} from '@angular/core';
import {WorkbenchMessageBoxService, WorkbenchView} from '@scion/workbench';

@Component({selector: 'app-product', template: `...`})
export class ProductComponent {
  private readonly view = inject(WorkbenchView);
  private readonly messageBox = inject(WorkbenchMessageBoxService);

  constructor() {
    this.view.title = 'Product 42';
    this.view.heading = 'Catalog';
    this.view.dirty = true;

    this.view.canClose(async () => {
      if (!this.view.dirty()) {
        return true;
      }
      const action = await this.messageBox.open('Discard unsaved changes?', {
        title: 'Unsaved Changes',
        severity: 'warn',
        actions: {discard: 'Discard', cancel: 'Cancel'},
      });
      return action === 'discard';
    });
  }
}
```

### Overlays at a Glance

| Overlay | Service | Method | Returns |
|---------|---------|--------|---------|
| Dialog | `WorkbenchDialogService` | `open<R>(Component, options?)` | `Promise<R \| undefined>` |
| Message Box | `WorkbenchMessageBoxService` | `open(message \| Component, options?)` | `Promise<string>` (clicked action key) |
| Popup | `WorkbenchPopupService` | `open<R>(Component, {anchor, ...})` | `Promise<R \| undefined>` |
| Notification | `WorkbenchNotificationService` | `show(message \| Component, options?)` | `void` |

## Common Pitfalls

1. **Circular workbench loading with `<router-outlet>`**: If `WorkbenchComponent` is mounted on the default empty-path route (`path: ''`), you **must** guard it with `canMatch: [canMatchWorkbenchOutlet(false)]` and guard view/part routes with `canMatch: [canMatchWorkbenchOutlet(true)]`. Otherwise workbench outlets match the default route recursively and throw `[WorkbenchError] Circular loading`.
2. **Root-only provider**: `provideWorkbench()` must only be registered in the root environment injector; registering it in a child environment throws `[ProvideWorkbenchError]`.
3. **Immutable `WorkbenchLayout`**: Calling `layout.addPart(...)` or `layout.addView(...)` returns a new `WorkbenchLayout` instance. Always return the chained result from `layout` callbacks in `provideWorkbench` and `WorkbenchRouter.navigate(layout => ...)`.
4. **Docked part restrictions**: Users cannot drag views into or out of docked parts, and the title of the top-leftmost part of a docked part cannot be mutated via `WorkbenchPart.title`.
5. **Views in `MAIN_AREA` initial layout**: `layout.addView(...)` cannot add views directly to `MAIN_AREA` in a perspective definition; navigate `MAIN_AREA` as a part (e.g., for a welcome page) or open views via `WorkbenchRouter`.
6. **Translatable strings**: Only strings prefixed with `%` (e.g., `'%my.key;name=Alice'`) are passed to `textProvider`. Escape literal semicolons in interpolation values as `\\;`.
7. **Built-in texts & icons**: Return `undefined` from `textProvider` / `iconProvider` for keys starting with `workbench.` if you want to keep SCION Workbench's built-in English texts or built-in icon font glyphs.
8. **Custom `WorkbenchStorage.store()` during unload**: `store()` may be called during page unload—use `navigator.sendBeacon()` rather than `fetch()` if persisting to a backend.

## Reference Files

Read the targeted reference file when you need exact signatures, option tables, or detailed examples:

- [`references/setup-layout-and-routing.md`](references/setup-layout-and-routing.md) — Read when configuring `provideWorkbench`, `WorkbenchConfig`, startup phases (`WorkbenchLauncher`, `provideWorkbenchInitializer`), `WorkbenchLayout` / `WorkbenchLayoutFactory`, perspectives (`WorkbenchPerspectives`, `WorkbenchService`), `wbDesktop`, `WorkbenchRouter`, `wbRouterLink`, `WorkbenchRouteData`, or `canMatchWorkbench*` route guards.
- [`references/views-parts-and-overlays.md`](references/views-parts-and-overlays.md) — Read when working with `WorkbenchView`, `WorkbenchPart`, `canClose`, part actions (`wbPartAction` / `registerPartAction`), view context menus (`wbViewMenuItem` / `registerViewMenuItem` / `viewMenuItems`), dialogs (`WorkbenchDialogService`, `wbDialogHeader`, `wbDialogAction`, `wbDialogFooter`), message boxes, popups (`PopupOrigin`, `CloseStrategy`), notifications, or context DI tokens.
- [`references/theming-i18n-icons-and-storage.md`](references/theming-i18n-icons-and-storage.md) — Read when customizing SCSS themes (`$themes`, design tokens, `sci-theme`, `WorkbenchService.settings`), localizing texts (`textProvider`, `Translatable`, `text()`, `wbText`, built-in `workbench.*` keys), providing custom icons (`iconProvider`, `wb-icon`, `$icon-font` subdirectory setup), implementing `WorkbenchStorage`, or configuring workbench logging.
