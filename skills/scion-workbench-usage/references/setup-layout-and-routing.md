# Setup, Layout, Perspectives, and Routing (`@scion/workbench`)

## Table of Contents
- [Configuration (`provideWorkbench` & `WorkbenchConfig`)](#configuration-provideworkbench--workbenchconfig)
- [Startup Lifecycle & Initializers](#startup-lifecycle--initializers)
- [WorkbenchService API](#workbenchservice-api)
- [Layouts (`WorkbenchLayout` & `WorkbenchLayoutFactory`)](#layouts-workbenchlayout--workbenchlayoutfactory)
- [Perspectives](#perspectives)
- [Desktop (`WorkbenchDesktopDirective`)](#desktop-workbenchdesktopdirective)
- [Routing (`WorkbenchRouter`, `wbRouterLink`, Route Guards)](#routing-workbenchrouter-wbrouterlink-route-guards)

---

## Configuration (`provideWorkbench` & `WorkbenchConfig`)

Register `provideWorkbench(config?)` in the root Angular environment (`app.config.ts` or `main.ts`) alongside `provideRouter(...)` and `provideAnimations()`.

| `WorkbenchConfig` Property | Type | Default / Description |
|---|---|---|
| `layout` | `WorkbenchLayoutFn \| WorkbenchPerspectives` | Single layout with `MAIN_AREA` only. |
| `textProvider` | `WorkbenchTextProviderFn` | Built-in English texts. Translates `%key` strings. |
| `iconProvider` | `WorkbenchIconProviderFn` | Built-in Material Symbols ligature provider + workbench icon font. |
| `splashComponent` | `ComponentType<unknown>` | Built-in loading indicator shown in `<wb-workbench>` during startup (not shown if started in an app initializer). |
| `viewTabComponent` | `ComponentType<unknown>` | Custom view tab component. Can inject `WorkbenchView` and `VIEW_TAB_RENDERING_CONTEXT`. |
| `pageNotFoundComponent` | `ComponentType<unknown>` | Custom component when no route matches. Can inject `WorkbenchView`. |
| `viewMenuItems` | `ViewMenuItemsConfig \| false` | Customizes or disables built-in view context menu items. Set `false` to disable all. |
| `storage` | `Type<WorkbenchStorage>` | `localStorage` (`DefaultWorkbenchStorage`). |
| `dialog` | `{ modalityScope?: 'workbench' \| 'viewport' }` | `modalityScope` defaults to `'workbench'` (blocks `<wb-workbench>` vs `document.body`). |
| `logging` | `{ logLevel?: LogLevel; logAppenders?: Type<LogAppender>[] }` | `LogLevel.INFO`, console appender. Override at runtime via `?loglevel=...` query param. |

> For `WorkbenchConfig.microfrontendPlatform`, see the `scion-workbench-mfe` skill.

---

## Startup Lifecycle & Initializers

By default, the workbench starts automatically when `<wb-workbench>` mounts in the DOM.

### Manual Startup (`WorkbenchLauncher` & `WorkbenchStartup`)

Start the workbench during Angular bootstrap (blocks app startup until ready; no splash shown):

```ts
import {inject, provideAppInitializer} from '@angular/core';
import {provideWorkbench, WorkbenchLauncher} from '@scion/workbench';

providers: [
  provideWorkbench(),
  provideAppInitializer(() => inject(WorkbenchLauncher).launch()),
]
```

Check startup status anywhere with `WorkbenchStartup`:
- `startup.done: Signal<boolean>`
- `startup.whenDone: Promise<void>`

### Startup Hooks (`provideWorkbenchInitializer`)

```ts
import {inject} from '@angular/core';
import {provideWorkbenchInitializer, WorkbenchStartupPhase} from '@scion/workbench';

providers: [
  provideWorkbenchInitializer(
    () => inject(MyService).init(),
    {phase: WorkbenchStartupPhase.PreStartup},
  ),
]
```

Execution order (initializers in the same phase run in parallel):
1. `WorkbenchStartupPhase.PreStartup` (`0`)
2. `WorkbenchStartupPhase.Startup` (`1`, default)
3. `WorkbenchStartupPhase.PostStartup` (`2`)

---

## WorkbenchService API

Inject `WorkbenchService` (`providedIn: 'root'`) to inspect and control the workbench:

| Member | Type / Signature | Description |
|---|---|---|
| `layout` | `Signal<WorkbenchLayout>` | Current immutable workbench layout. |
| `perspectives` | `Signal<WorkbenchPerspective[]>` | Registered perspective handles. |
| `activePerspective` | `Signal<WorkbenchPerspective \| undefined>` | Currently active perspective. |
| `getPerspective(id)` | `WorkbenchPerspective \| null` | Look up perspective by ID. |
| `registerPerspective(def)` | `Promise<void>` | Dynamically register a perspective. |
| `switchPerspective(id)` | `Promise<boolean>` | Switch active perspective (preserves `MAIN_AREA`). |
| `resetPerspective()` | `Promise<void>` | Reset active perspective to initial layout (preserves `MAIN_AREA`). |
| `parts` | `Signal<WorkbenchPart[]>` | Parts in the current layout. |
| `views` | `Signal<WorkbenchView[]>` | Views in the current layout. |
| `dialogs` | `Signal<WorkbenchDialog[]>` | Currently open dialogs. |
| `popups` | `Signal<WorkbenchPopup[]>` | Currently open popups. |
| `getPart(partId)` | `WorkbenchPart \| null` | Look up part handle. |
| `getView(viewId)` | `WorkbenchView \| null` | Look up view handle. |
| `getDialog(dialogId)` | `WorkbenchDialog \| null` | Look up dialog handle. |
| `getPopup(popupId)` | `WorkbenchPopup \| null` | Look up popup handle. |
| `closeViews(...viewIds)` | `Promise<boolean>` | Close one or more views via routing. |
| `registerPartAction(fn)` | `Disposable` | Register reactive part action factory. |
| `registerViewMenuItem(fn)` | `Disposable` | Register reactive view context menu item factory. |
| `activeElement` | `Signal<WorkbenchElement \| null>` | Currently focused workbench element (`Part \| View \| Dialog \| Popup \| Notification`). |
| `settings` | `{ theme, panelAlignment, panelAnimation }` | Persistent `WritableSignal` user settings. |

---

## Layouts (`WorkbenchLayout` & `WorkbenchLayoutFactory`)

A `WorkbenchLayoutFn` receives a `WorkbenchLayoutFactory` whose `addPart(id, extras?)` creates the initial `WorkbenchLayout`. Every method on `WorkbenchLayout` returns a **new** immutable `WorkbenchLayout` instance.

### `WorkbenchLayout` Methods

| Method | Signature / Behavior |
|---|---|
| `addPart(id, relativeTo, extras?)` | Adds a part relative to `ReferencePart` (`{relativeTo?: string; align: 'left' \| 'right' \| 'top' \| 'bottom'; ratio?: number}` where `ratio` defaults to `0.5`). `PartExtras`: `{title?: Translatable; cssClass?: string \| string[]; activate?: boolean}`. |
| `addPart(id, dockTo, extras)` | Docks a part to `DockingArea` (`{dockTo: 'left-top' \| 'left-bottom' \| 'right-top' \| 'right-bottom' \| 'bottom-left' \| 'bottom-right'}`). `DockedPartExtras`: `{icon: string; label: Translatable; tooltip?: Translatable; title?: Translatable \| false; cssClass?: string \| string[]; activate?: boolean}`. |
| `navigatePart(id, commands, extras?)` | Navigates a part (displayed when its view stack is empty). `extras`: `{hint?, relativeTo?, data?, state?, cssClass?}`. |
| `addView(id, extras)` | Adds a view to a part. `extras`: `{partId: string; position?: number \| 'start' \| 'end' \| 'before-active-view' \| 'after-active-view'; activateView?: boolean; activatePart?: boolean; cssClass?: string \| string[]}`. |
| `navigateView(id, commands, extras?)` | Navigates a view. `extras`: `{hint?, relativeTo?, data?, state?, cssClass?}`. |
| `removeView(id)` | Removes view; activates last used view; removes empty non-structural part if not last in grid. |
| `removePart(id)` | Removes part; activates last used part. |
| `moveView(id, targetPartId, options?)` | Moves view within or across parts (`position`, `activateView`, `activatePart`). |
| `activateView(id, options?)` | Activates view (`{activatePart?: boolean}`). |
| `activatePart(id)` | Activates part (opens docked part if minimized). |
| `hasPart(id)` / `hasView(id)` | Checks whether part/view exists in layout. |
| `modify(fn)` | Applies `(layout) => WorkbenchLayout` for conditional chaining. |

### Docking & Relative Layout Example

```ts
import {MAIN_AREA, WorkbenchLayoutFactory} from '@scion/workbench';

const layout = (factory: WorkbenchLayoutFactory) => factory
  .addPart(MAIN_AREA)
  .addPart('navigator', {dockTo: 'left-top'}, {label: 'Navigator', icon: 'folder'})
  .addPart('outline', {relativeTo: 'navigator', align: 'bottom', ratio: 0.4}, {title: 'Outline'})
  .addPart('find', {dockTo: 'bottom-left'}, {label: 'Find', icon: 'search'})
  .addView('find-1', {partId: 'find', activateView: true})
  .navigatePart(MAIN_AREA, [], {hint: 'welcome'})
  .navigatePart('navigator', [], {hint: 'navigator'})
  .navigatePart('outline', [], {hint: 'outline'})
  .navigateView('find-1', ['search'])
  .activatePart('navigator');
```

- Parts docked to the same docking area stack (one active per stack).
- If both stacks on a side (e.g., `left-top` and `left-bottom`) have an active part, that side splits automatically.
- Parts can also be aligned relative to a docked part to create inline split layouts inside the docked panel.
- Press `Ctrl+Shift+F12` to toggle layout maximization.

---

## Perspectives

Configure multiple named layouts via `WorkbenchPerspectives`:

```ts
import {inject} from '@angular/core';
import {MAIN_AREA, provideWorkbench, WorkbenchPerspective} from '@scion/workbench';

provideWorkbench({
  layout: {
    perspectives: [
      {
        id: 'developer',
        layout: factory => factory
          .addPart(MAIN_AREA)
          .addPart('explorer', {dockTo: 'left-top'}, {label: 'Explorer', icon: 'folder', activate: true}),
        data: {label: 'Developer', icon: 'code'},
      },
      {
        id: 'admin',
        layout: factory => factory
          .addPart(MAIN_AREA)
          .addPart('users', {dockTo: 'left-top'}, {label: 'Users', icon: 'group', activate: true}),
        data: {label: 'Admin'},
        canActivate: () => inject(AuthService).hasRole('admin'),
        transient: true, // layout memoized in memory only, not persisted to storage
      },
    ],
    initialPerspective: (perspectives: WorkbenchPerspective[]) =>
      perspectives.some(p => p.id === 'developer') ? 'developer' : undefined,
  },
});
```

- `initialPerspective` is only evaluated on first startup, after storage is cleared, or if the previously active perspective no longer exists.
- Switching or resetting a perspective preserves `MAIN_AREA` and its open views.
- Use `canMatchWorkbenchPerspective(id)` on routes to activate different components depending on the active perspective.

---

## Desktop (`WorkbenchDesktopDirective`)

For layouts without a navigated part, display fallback content when no views are open using `wbDesktop` inside `<wb-workbench>`:

```html
<wb-workbench>
  <ng-template wbDesktop>
    <app-welcome/>
  </ng-template>
</wb-workbench>
```

> For layouts with `MAIN_AREA`, prefer navigating `MAIN_AREA` (`factory.navigatePart(MAIN_AREA, ['welcome'])`) instead of `wbDesktop`.

---

## Routing (`WorkbenchRouter`, `wbRouterLink`, Route Guards)

### `WorkbenchRouter.navigate`

Two overloads:
1. `navigate(commands: Commands, extras?: WorkbenchNavigationExtras): Promise<boolean>`
2. `navigate(onNavigate: NavigateFn, extras?: Omit<NavigationExtras, 'relativeTo' | 'state'>): Promise<boolean>` (returning `null` from `onNavigate` cancels navigation)

`WorkbenchNavigationExtras` (extends Angular `NavigationExtras`):

| Option | Type | Default / Behavior |
|---|---|---|
| `target` | `ViewId \| string \| 'blank' \| 'auto'` | `'auto'`: navigates existing views matching path & hint (ignoring matrix params), or opens a new view. `'blank'`: always opens a new view. `<viewId>`: navigates/replaces that specific view. |
| `partId` | `PartId \| string` | Target part for opening/resolving views. Falls back to active part (with `MAIN_AREA` active part taking precedence). |
| `hint` | `string` | Differentiates routes with identical paths (e.g., `path: ''`). Affects view resolution. |
| `activate` | `boolean` | `true`. Whether to activate the navigated view. |
| `position` | `number \| 'start' \| 'end' \| 'before-active-view' \| 'after-active-view'` | `'after-active-view'`. Tab insertion position for new views. |
| `data` | `NavigationData` | Persistent JSON-serializable data stored in layout (not in URL). Read via `WorkbenchView.navigation()?.data`. |
| `state` | `NavigationState` | Non-persistent session history state (`history.state` and `WorkbenchView.navigation()?.state`). |
| `close` | `boolean` | Closes views matching path (supports `*` wildcard segment) and `hint`, or specific `target`. |
| `cssClass` | `string \| string[]` | CSS class(es) added to the view. |

### `WorkbenchRouterLinkDirective` (`[wbRouterLink]`)

```html
<a [wbRouterLink]="['../products', id]" [wbRouterLinkExtras]="{target: 'blank'}">Product</a>
```

- Navigates the current view by default; `Ctrl`/`Cmd`+click opens a new view (`target: 'blank'`, `activate: false`).
- Navigation is relative to the current `ActivatedRoute` unless prefixed with `/` or `relativeTo: null`.
- Automatically sets `[attr.href]` on `<a>` elements.

### `WorkbenchRouteData`

Associate static view metadata directly on Angular `Route.data`:

```ts
import {WorkbenchRouteData} from '@scion/workbench';

{
  path: 'products/:id',
  loadComponent: () => import('./product.component'),
  data: {
    [WorkbenchRouteData.title]: '%product.title',
    [WorkbenchRouteData.heading]: 'Catalog',
    [WorkbenchRouteData.cssClass]: ['product-view'],
  },
}
```

### Workbench `canMatch` Route Guards

| Guard | Purpose |
|---|---|
| `canMatchWorkbenchOutlet(false)` | Match **only** primary `<router-outlet>` (required on default `path: ''` route rendering `WorkbenchComponent`). |
| `canMatchWorkbenchOutlet(true)` | Match **only** workbench outlets (views, parts, dialogs, popups, message boxes). |
| `canMatchWorkbenchView(true \| false \| hint)` | Match only/never workbench views, or views navigated with `hint`. |
| `canMatchWorkbenchPart(true \| false \| hint)` | Match only/never workbench parts, or parts navigated with `hint`. |
| `canMatchWorkbenchPerspective(id)` | Match only when the specified perspective is active. |

#### Primary `<router-outlet>` + Auth Guard Pattern

```ts
import {provideRouter} from '@angular/router';
import {canMatchWorkbenchOutlet, WorkbenchComponent} from '@scion/workbench';

provideRouter([
  {
    path: '',
    canActivate: [authorizedGuard()],
    children: [
      {path: '', canMatch: [canMatchWorkbenchOutlet(false)], component: WorkbenchComponent},
      {
        path: '',
        canMatch: [canMatchWorkbenchOutlet(true)],
        children: [
          {path: 'page1', loadComponent: () => import('./page1.component')},
          {path: 'page2', loadComponent: () => import('./page2.component')},
        ],
      },
    ],
  },
  {path: 'forbidden', loadComponent: () => import('./forbidden.component')},
  {path: '**', redirectTo: ''},
]);
```
