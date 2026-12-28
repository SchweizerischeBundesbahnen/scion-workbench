# Host-Side Microfrontend Integration (`@scion/workbench`)

This reference covers configuring and extending the SCION Workbench host Angular application for microfrontends.

## 1. Enabling Microfrontend Support

Pass `microfrontendPlatform` in `WorkbenchConfig` to `provideWorkbench(...)`:

### Static Configuration

```ts
import {provideWorkbench} from '@scion/workbench';
import {MicrofrontendPlatformConfig} from '@scion/microfrontend-platform';

const microfrontendPlatform: MicrofrontendPlatformConfig = {
  host: {
    symbolicName: 'workbench-host',
    manifest: {
      name: 'Workbench Host',
      capabilities: [/* optional host capabilities */],
      intentions: [/* optional host intentions */],
    },
  },
  applications: [
    {symbolicName: 'app-a', manifestUrl: 'http://localhost:4201/manifest.json'},
    {symbolicName: 'app-b', manifestUrl: 'http://localhost:4202/manifest.json'},
  ],
  splash: CustomMicrofrontendSplashComponent, // optional custom splash component
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideWorkbench({microfrontendPlatform}),
    provideRouter(routes, withHashLocation()),
  ],
};
```

### Asynchronous Configuration (`MicrofrontendPlatformConfigLoader`)

Implement `MicrofrontendPlatformConfigLoader` to fetch platform configuration dynamically (e.g., from a backend endpoint or JSON file):

```ts
import {Injectable, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {MicrofrontendPlatformConfig} from '@scion/microfrontend-platform';
import {MicrofrontendPlatformConfigLoader, provideWorkbench} from '@scion/workbench';
import {firstValueFrom} from 'rxjs';

@Injectable()
export class DynamicPlatformConfigLoader implements MicrofrontendPlatformConfigLoader {
  private readonly _http = inject(HttpClient);

  public async load(): Promise<MicrofrontendPlatformConfig> {
    return firstValueFrom(this._http.get<MicrofrontendPlatformConfig>('/assets/platform-config.json'));
  }
}

// In ApplicationConfig.providers:
provideWorkbench({
  microfrontendPlatform: DynamicPlatformConfigLoader,
});
```

### Custom Microfrontend Splash

`@scion/workbench` augments `MicrofrontendPlatformConfig` with `splash?: ComponentType<unknown>`. When a microfrontend capability sets `properties.showSplash: true`, this component is displayed until the microfrontend calls `signalReady()` (defaults to a loading indicator).

---

## 2. Startup Lifecycle & Initializers

The host starts `MicrofrontendPlatformHost` during `WorkbenchStartupPhase.Startup` (outside `NgZone`, with `NgZoneObservableDecorator` installed for Observable emissions, and automatically destroys the platform on `DestroyRef.onDestroy`).

Use `provideMicrofrontendPlatformInitializer` to run initialization logic (only runs when `microfrontendPlatform` is configured):

```ts
import {inject} from '@angular/core';
import {
  MicrofrontendPlatformStartupPhase,
  provideMicrofrontendPlatformInitializer,
  provideWorkbench,
} from '@scion/workbench';
import {IntentClient} from '@scion/microfrontend-platform';

export const appConfig: ApplicationConfig = {
  providers: [
    provideWorkbench({microfrontendPlatform}),

    // PreStartup: runs BEFORE MicrofrontendPlatformHost.start()
    // Use to register CapabilityInterceptors, IntentInterceptors, MessageInterceptors, or decorators.
    provideMicrofrontendPlatformInitializer(() => {
      // Beans.register(CapabilityInterceptor, {useClass: MyInterceptor, multi: true});
    }, {phase: MicrofrontendPlatformStartupPhase.PreStartup}),

    // PostStartup (default): runs AFTER platform starts, BEFORE micro app activators are installed.
    // Use to install host intent/message handlers.
    provideMicrofrontendPlatformInitializer(() => {
      const intentClient = inject(IntentClient);
      intentClient.onIntent({type: 'my-host-api'}, request => {
        // handle intent
      });
    }),
  ],
};
```

### Auto-Provided DI Beans in the Host

When `microfrontendPlatform` is configured, `provideWorkbench` automatically registers Angular DI providers for:

- From `@scion/microfrontend-platform`: `MicrofrontendPlatformConfig`, `MessageClient`, `IntentClient`, `OutletRouter`, `ManifestService`, `PlatformPropertyService`
- From `@scion/workbench-client`: `WorkbenchRouter`, `WorkbenchDialogService`, `WorkbenchPopupService`, `WorkbenchMessageBoxService`, `WorkbenchNotificationService`, `WorkbenchTextService`

Note: To open microfrontend capabilities from host components, inject the `@scion/workbench-client` service (e.g., `WorkbenchRouter` from `@scion/workbench-client`, NOT `@scion/workbench` — or alias them if both are used in the same file).

---

## 3. Host-Provided Microfrontend Capabilities

The host Angular application can expose its own Angular components as workbench capabilities (`view`, `part`, `dialog`, `messagebox`, `popup`, `notification`) so micro apps (or perspectives) can open them via intents without an iframe.

### Rules for Host Capabilities
1. Declare the capability in `microfrontendPlatformConfig.host.manifest.capabilities` with **`properties.path: ''`** (empty string).
2. Do **NOT** set `showSplash` (or `lazy` on views) — validators reject these on host capabilities.
3. Register an Angular route with `path: ''` and the corresponding `canMatchWorkbench*Capability(qualifier)` guard from `@scion/workbench`.
4. Inject `ActivatedMicrofrontend` (from `@scion/workbench`) inside the host component to read `capability`, `params`, and `referrer` as Angular signals (in addition to the standard `@scion/workbench` handle like `WorkbenchView` or `WorkbenchDialog`).

### Route Matching Guards (`@scion/workbench`)

| Guard Function | Capability Type |
|---|---|
| `canMatchWorkbenchViewCapability(qualifier)` | `'view'` |
| `canMatchWorkbenchPartCapability(qualifier)` | `'part'` |
| `canMatchWorkbenchDialogCapability(qualifier)` | `'dialog'` |
| `canMatchWorkbenchMessageBoxCapability(qualifier)` | `'messagebox'` |
| `canMatchWorkbenchPopupCapability(qualifier)` | `'popup'` |
| `canMatchWorkbenchNotificationCapability(qualifier)` | `'notification'` |

### Complete Host Capability Example

**1. Host manifest capability:**

```ts
import {Manifest} from '@scion/microfrontend-platform';
import {WorkbenchCapabilities, WorkbenchViewCapability} from '@scion/workbench-client';

export const hostManifest: Manifest = {
  name: 'Workbench Host',
  capabilities: [
    {
      type: WorkbenchCapabilities.View,
      qualifier: {view: 'search'},
      private: false,
      params: [{name: 'query', required: false}],
      properties: {
        path: '',
        title: 'Search',
      },
    } satisfies WorkbenchViewCapability,
  ],
};
```

**2. Angular route with `canMatch` guard:**

```ts
import {Routes} from '@angular/router';
import {canMatchWorkbenchViewCapability} from '@scion/workbench';

export const routes: Routes = [
  {
    path: '',
    canMatch: [canMatchWorkbenchViewCapability({view: 'search'})],
    loadComponent: () => import('./search/search.component'),
  },
];
```

**3. Host component injecting `ActivatedMicrofrontend`:**

```ts
import {Component, computed, inject} from '@angular/core';
import {ActivatedMicrofrontend, WorkbenchView} from '@scion/workbench';

@Component({
  selector: 'app-search',
  template: `<p>Query: {{ query() }} (from {{ referrer() }})</p>`,
})
export default class SearchComponent {
  private readonly _microfrontend = inject(ActivatedMicrofrontend);
  protected readonly view = inject(WorkbenchView);

  protected readonly query = computed(() => this._microfrontend.params().get('query') as string | undefined);
  protected readonly referrer = this._microfrontend.referrer;
}
```

### `ActivatedMicrofrontend` API (`@scion/workbench`)

| Property | Type | Description |
|---|---|---|
| `capability` | `Signal<Capability>` | Capability associated with the host microfrontend. |
| `params` | `Signal<Map<string, unknown>>` | Parameters passed to the host microfrontend. |
| `referrer` | `Signal<string>` | Symbolic name of the application that opened it. |

---

## 4. Microfrontend Perspectives on the Host

When microfrontend support is enabled, `MicrofrontendPerspectiveInstaller` automatically watches `ManifestService.lookupCapabilities$({type: 'perspective'})` and registers every `WorkbenchPerspectiveCapability` with `WorkbenchService.registerPerspective(...)`:

- The perspective's `id` is `perspectiveCapability.metadata!.id`.
- `perspective.data` contains `...perspectiveCapability.properties.data` plus `[WorkbenchPerspectiveData.capability]: perspectiveCapability`.
- **Conditional parts and views**: If a referenced `part` or `view` capability does not exist (e.g., an optional micro app is not registered or user lacks permission), the docked part or view is silently omitted rather than failing the perspective. If a capability exists but the perspective/part provider lacks an intention or the capability is private, an error is logged.

Reading perspective capability metadata in the host:

```ts
import {inject} from '@angular/core';
import {WorkbenchPerspectiveData, WorkbenchService} from '@scion/workbench';
import {WorkbenchPerspectiveCapability} from '@scion/workbench-client';

const workbenchService = inject(WorkbenchService);
const perspectives = workbenchService.perspectives();

for (const perspective of perspectives) {
  const capability = perspective.data[WorkbenchPerspectiveData.capability] as WorkbenchPerspectiveCapability | undefined;
  const label = perspective.data['label'] as string | undefined;
}
```

---

## 5. Host & Micro App Localization Integration

When microfrontend support is enabled, localization works bidirectionally with zero extra wiring:

1. **Host -> Micro Apps**: The host's `WorkbenchConfig.textProvider` is automatically exposed as a `text-provider` capability under the host's `symbolicName`. Micro apps can read host texts via `WorkbenchTextService.text$('%key', {provider: '<hostSymbolicName>'})` after declaring a `text-provider` intention for the host.
2. **Micro Apps -> Host**: Whenever a micro app sets a `%key` translatable (in manifest `title`/`heading`/`label`/`tooltip`, `WorkbenchView.setTitle('%key')`, `WorkbenchDialog.setTitle('%key')`, `WorkbenchMessageBoxService.open('%key')`, or `WorkbenchNotificationService.show('%key')`), the host automatically routes the translation request to that micro app's `WorkbenchClient.registerTextProvider(...)` and caches/updates the Signal reactively when the language changes.
