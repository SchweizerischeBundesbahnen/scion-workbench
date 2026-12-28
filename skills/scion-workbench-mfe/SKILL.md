---
name: scion-workbench-mfe
description: >-
  Integrate microfrontends with `@scion/workbench-client` and `@scion/workbench`
  host integration: `WorkbenchClient`, manifest capabilities and intentions,
  microfrontend views, parts, perspectives, and overlays. Use
  `scion-workbench-usage` for standalone Angular apps; use
  `scion-microfrontend-platform-usage` for low-level messaging, outlets, or
  activators.
license: EPL-2.0
metadata:
  packages: "@scion/workbench-client, @scion/workbench"
  repository: "https://github.com/SchweizerischeBundesbahnen/scion-workbench"
---

# SCION Workbench Microfrontend Integration

SCION Workbench integrates microfrontends via iframe isolation using `@scion/microfrontend-platform`:

- **Host application** (`@scion/workbench` + Angular): renders `<wb-workbench>`, starts the microfrontend platform via `provideWorkbench({ microfrontendPlatform: ... })`, and orchestrates views, parts, perspectives, dialogs, popups, message boxes, and notifications.
- **Micro applications** (`@scion/workbench-client`, pure TypeScript / framework-agnostic): declare workbench capabilities and intentions in a `manifest.json`, connect via `WorkbenchClient.connect(...)`, and interact with the host through `Beans.get(...)` (or Angular DI wrappers).

## Quick Start: Micro Application (`@scion/workbench-client`)

### 1. Connect to the Workbench

Call `WorkbenchClient.connect(symbolicName)` during application bootstrap. The `symbolicName` must match the application's registration in the host's `MicrofrontendPlatformConfig`.

**Framework-agnostic TypeScript:**

```ts
import {Beans} from '@scion/toolkit/bean-manager';
import {WorkbenchClient, WorkbenchRouter, WorkbenchView} from '@scion/workbench-client';

await WorkbenchClient.connect('my-micro-app');

// Access services via Beans
const router = Beans.get(WorkbenchRouter);
await router.navigate({entity: 'product'}, {params: {id: '42'}});

// Access the current element handle (only registered when running inside that element)
const view = Beans.opt(WorkbenchView);
view?.setTitle('Product 42');
view?.signalReady();
```

**Angular micro app setup** (sync RxJS emissions with `NgZone` and expose beans via Angular DI):

```ts
import {EnvironmentProviders, inject, makeEnvironmentProviders, NgZone, provideAppInitializer} from '@angular/core';
import {ObservableDecorator} from '@scion/microfrontend-platform';
import {Beans} from '@scion/toolkit/bean-manager';
import {observeIn, subscribeIn} from '@scion/toolkit/operators';
import {
  WorkbenchClient, WorkbenchDialog, WorkbenchDialogService, WorkbenchMessageBox,
  WorkbenchMessageBoxService, WorkbenchNotification, WorkbenchNotificationService,
  WorkbenchPart, WorkbenchPopup, WorkbenchPopupService, WorkbenchRouter,
  WorkbenchTextService, WorkbenchThemeMonitor, WorkbenchView,
} from '@scion/workbench-client';
import {Observable} from 'rxjs';

class NgZoneObservableDecorator implements ObservableDecorator {
  constructor(private _zone: NgZone) {}

  public decorate$<T>(source$: Observable<T>): Observable<T> {
    return new Observable<T>(observer => {
      const insideAngular = NgZone.isInAngularZone();
      const sub = source$.pipe(
        subscribeIn(fn => this._zone.runOutsideAngular(fn)),
        observeIn(fn => insideAngular ? this._zone.run(fn) : this._zone.runOutsideAngular(fn)),
      ).subscribe(observer);
      return () => sub.unsubscribe();
    });
  }
}

export function provideWorkbenchClient(symbolicName: string): EnvironmentProviders | [] {
  if (window === window.parent) {
    return [];
  }

  return makeEnvironmentProviders([
    provideAppInitializer(async () => {
      const zone = inject(NgZone);
      Beans.register(ObservableDecorator, {useValue: new NgZoneObservableDecorator(zone)});
      await zone.runOutsideAngular(() => WorkbenchClient.connect(symbolicName));
    }),
    // Services (always available)
    {provide: WorkbenchRouter, useFactory: () => Beans.get(WorkbenchRouter)},
    {provide: WorkbenchDialogService, useFactory: () => Beans.get(WorkbenchDialogService)},
    {provide: WorkbenchPopupService, useFactory: () => Beans.get(WorkbenchPopupService)},
    {provide: WorkbenchMessageBoxService, useFactory: () => Beans.get(WorkbenchMessageBoxService)},
    {provide: WorkbenchNotificationService, useFactory: () => Beans.get(WorkbenchNotificationService)},
    {provide: WorkbenchThemeMonitor, useFactory: () => Beans.get(WorkbenchThemeMonitor)},
    {provide: WorkbenchTextService, useFactory: () => Beans.get(WorkbenchTextService)},
    // Context handles (only present when running inside that workbench element -> use Beans.opt)
    {provide: WorkbenchView, useFactory: () => Beans.opt(WorkbenchView)},
    {provide: WorkbenchPart, useFactory: () => Beans.opt(WorkbenchPart)},
    {provide: WorkbenchDialog, useFactory: () => Beans.opt(WorkbenchDialog)},
    {provide: WorkbenchPopup, useFactory: () => Beans.opt(WorkbenchPopup)},
    {provide: WorkbenchMessageBox, useFactory: () => Beans.opt(WorkbenchMessageBox)},
    {provide: WorkbenchNotification, useFactory: () => Beans.opt(WorkbenchNotification)},
  ]);
}
```

### 2. Declare Capabilities & Intentions (`manifest.json`)

```json
{
  "name": "My Micro App",
  "baseUrl": "#",
  "capabilities": [
    {
      "type": "view",
      "qualifier": {"entity": "product"},
      "private": false,
      "params": [{"name": "id", "required": true}],
      "properties": {
        "path": "products/:id",
        "title": "%product.title;id=:id",
        "showSplash": true
      }
    }
  ],
  "intentions": [
    {"type": "messagebox"},
    {"type": "notification"},
    {"type": "view", "qualifier": {"entity": "customer"}}
  ]
}
```

## Quick Start: Host Application (`@scion/workbench`)

Pass `microfrontendPlatform` (either a static `MicrofrontendPlatformConfig` or a `MicrofrontendPlatformConfigLoader` class) to `provideWorkbench(...)`:

```ts
import {ApplicationConfig} from '@angular/core';
import {provideRouter, withHashLocation} from '@angular/router';
import {provideWorkbench} from '@scion/workbench';
import {MicrofrontendPlatformConfig} from '@scion/microfrontend-platform';

const microfrontendPlatformConfig: MicrofrontendPlatformConfig = {
  host: {
    symbolicName: 'workbench-host',
    manifest: {name: 'Workbench Host'},
  },
  applications: [
    {symbolicName: 'my-micro-app', manifestUrl: 'http://localhost:4201/manifest.json'},
  ],
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideWorkbench({microfrontendPlatform: microfrontendPlatformConfig}),
    provideRouter(routes, withHashLocation()),
  ],
};
```

Enabling `microfrontendPlatform` automatically registers Angular DI providers in the host for:
- `@scion/workbench-client`: `WorkbenchRouter`, `WorkbenchDialogService`, `WorkbenchPopupService`, `WorkbenchMessageBoxService`, `WorkbenchNotificationService`, `WorkbenchTextService`
- `@scion/microfrontend-platform`: `MicrofrontendPlatformConfig`, `MessageClient`, `IntentClient`, `OutletRouter`, `ManifestService`, `PlatformPropertyService`

## Core Client Services & Context Handles

| Token | Kind | Purpose |
|---|---|---|
| `WorkbenchRouter` | Service | Navigate, update params (`{}`), or close (`{close: true}`) view capabilities |
| `WorkbenchView` | Context handle | Interact with the enclosing view (`id`, `params$`, `capability$`, `active$`, `focused$`, `partId$`, `snapshot`, `setTitle`, `setHeading`, `markDirty`, `setClosable`, `canClose`, `close`, `signalReady`) |
| `WorkbenchPart` | Context handle | Interact with the enclosing part (`id`, `capability`, `params`, `active$`, `focused$`, `signalReady`) |
| `WorkbenchDialogService` / `WorkbenchDialog` | Service / Handle | Open a `dialog` capability and receive result `Promise<R \| undefined>`; inside dialog: `setTitle`, `close(result \| error)`, `params`, `referrer`, `focused$`, `signalReady` |
| `WorkbenchPopupService` / `WorkbenchPopup` | Service / Handle | Open a `popup` capability anchored to an `Element` or `PopupOrigin`; inside popup: `setResult`, `close(result \| error)`, `params`, `referrer`, `focused$`, `signalReady` |
| `WorkbenchMessageBoxService` / `WorkbenchMessageBox` | Service / Handle | Open a text message box (`open(text, options)`) or custom `messagebox` capability (`open(qualifier, options)`), resolving to the clicked action key |
| `WorkbenchNotificationService` / `WorkbenchNotification` | Service / Handle | Show a text notification (`show(text, options)`) or custom `notification` capability (`show(qualifier, options)`); inside notification: `close()`, `params`, `referrer`, `focused$`, `signalReady` |
| `WorkbenchThemeMonitor` | Service | Observe `theme$: Observable<WorkbenchTheme \| null>` (`{name, colorScheme: 'light' \| 'dark'}`) |
| `WorkbenchTextService` | Service | Resolve localized texts (`%key`) from another app's text provider |
| `WORKBENCH_ELEMENT` | Symbol | Inject the current `WorkbenchElement` union handle (`WorkbenchPart \| WorkbenchView \| WorkbenchDialog \| WorkbenchPopup \| WorkbenchNotification`) |

## Workbench Capabilities (`WorkbenchCapabilities`)

| Enum / `type` | Required properties (micro app) | Notes |
|---|---|---|
| `WorkbenchCapabilities.View` (`'view'`) | `qualifier`, `properties.path` | `lazy` defaults to `true`; `closable` defaults to `true`; supports `title`, `heading`, `resolve` |
| `WorkbenchCapabilities.Part` (`'part'`) | `qualifier` | `properties.path` (microfrontend) and/or `properties.views` (view stack). Docked parts require `properties.extras: {icon, label}` |
| `WorkbenchCapabilities.Perspective` (`'perspective'`) | `qualifier`, `properties.parts` (non-empty) | First part must omit `position`; subsequent parts require `position` (`DockingArea` or `RelativeTo`). Main area uses `id: 'main-area'` |
| `WorkbenchCapabilities.Dialog` (`'dialog'`) | `qualifier`, `properties.path`, `properties.size.{width,height}` | Non-host dialogs must declare explicit `size.width` and `size.height` |
| `WorkbenchCapabilities.Popup` (`'popup'`) | `qualifier`, `properties.path` | Set `size: {width: 'auto', height: 'auto'}` + `PreferredSizeService` for intrinsic sizing |
| `WorkbenchCapabilities.MessageBox` (`'messagebox'`) | `qualifier`, `properties.path` | Built-in text message box requires intention `{"type": "messagebox"}` |
| `WorkbenchCapabilities.Notification` (`'notification'`) | `qualifier`, `properties.path`, `properties.size.height` | Built-in text notification requires intention `{"type": "notification"}`; supports `groupParamsReducer` |
| `WorkbenchCapabilities.TextProvider` (`'text-provider'`) | Registered via `WorkbenchClient.registerTextProvider(...)` | Call once in an Activator; consumers declare intention `{"type": "text-provider", "qualifier": {"provider": "<app>"}}` |

## Common Pitfalls & Rules

1. **Missing intentions**: Opening a capability of another app (or using built-in text `messagebox`/`notification`) rejects unless declared in `intentions` (and target capability has `"private": false`).
2. **Mandatory sizes for non-host dialogs and notifications**: Non-host `dialog` capabilities fail validation without `properties.size.width` and `properties.size.height`; non-host `notification` capabilities fail validation without `properties.size.height` (may be `'auto'` with `PreferredSizeService`).
3. **Host capabilities require `path: ''` and route guards**: Capabilities contributed by the host app must set `properties.path: ''`, must NOT set `showSplash` (or `lazy` on views), and must be matched in Angular routes using `canMatchWorkbench*Capability(qualifier)`.
4. **Always call `signalReady()` when `showSplash: true`**: Otherwise the loading splash remains indefinitely.
5. **Register `WorkbenchClient.registerTextProvider(...)` once in an Activator**: Calling it outside an Activator (or host app) or calling it twice fails registration with `[TextProviderError]`.
6. **Semicolons in `%key` interpolation values**: Escape literal semicolons in `%key;param=val` matrix notation with `\\;`.
7. **Main area cannot contain views in a perspective**: A part with `id: 'main-area'` in a `perspective` capability must not define `properties.views`.
8. **Use `Beans.opt(...)` for context handles**: `WorkbenchView`, `WorkbenchPart`, `WorkbenchDialog`, `WorkbenchPopup`, `WorkbenchMessageBox`, and `WorkbenchNotification` are only registered in the matching context.

## Reference Documentation

Read these reference files when you need detailed signatures, schemas, or full examples:

- [`references/client-api.md`](references/client-api.md) — Complete `@scion/workbench-client` API tables, options, types, and concrete TypeScript/Angular examples (routing, `canClose`, dialogs, popups with `PopupOrigin`, message boxes, notifications, theme switching, `PreferredSizeService`, and text providers).
- [`references/manifest-capabilities.md`](references/manifest-capabilities.md) — Full JSON schemas and TypeScript interfaces for all 8 `WorkbenchCapabilities`, parameter substitution, `%key` translatables, `resolve` topic resolvers, intentions, and exact capability validation rules.
- [`references/host-mfe-integration.md`](references/host-mfe-integration.md) — Host-side `@scion/workbench` setup: `MicrofrontendPlatformConfigLoader`, custom `splash`, `provideMicrofrontendPlatformInitializer` phases, host-provided capabilities with `canMatchWorkbench*Capability` guards and `ActivatedMicrofrontend`, microfrontend perspectives (`WorkbenchPerspectiveData`), and host/remote text localization.
