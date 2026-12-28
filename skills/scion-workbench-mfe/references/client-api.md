# `@scion/workbench-client` API Reference

`@scion/workbench-client` is a framework-agnostic TypeScript library built on `@scion/microfrontend-platform` and `@scion/toolkit/bean-manager`.

## `WorkbenchClient`

Static entry point for micro applications.

| Method | Signature | Description |
|---|---|---|
| `connect` | `WorkbenchClient.connect(symbolicName: string, connectOptions?: ConnectOptions): Promise<void>` | Registers workbench client beans/initializers and connects to the host via `MicrofrontendPlatformClient.connect`. |
| `registerTextProvider` | `WorkbenchClient.registerTextProvider(textProvider: WorkbenchTextProviderFn): Disposable` | Registers a text provider for `%key` translations. Must be called once in an Activator (or host app). Automatically registers a public `text-provider` capability (`qualifier: {provider: appSymbolicName}`) and installs an `IntentClient` listener. |

When `WorkbenchClient.connect` runs, it also installs a CSS layer `@layer sci-workbench { :root { position: absolute; inset: 0; } }` on `document.adoptedStyleSheets` so the microfrontend root fills the iframe viewport.

## Identifiers & Common Types

```ts
type ViewId = `view.${string}`;
type PartId = `part.${string}`;
type DialogId = `dialog.${string}`;
type PopupId = `popup.${string}`;
type NotificationId = `notification.${string}`;

type WorkbenchElement = WorkbenchPart | WorkbenchView | WorkbenchDialog | WorkbenchPopup | WorkbenchNotification;
const WORKBENCH_ELEMENT: unique symbol; // Beans.opt<WorkbenchElement>(WORKBENCH_ELEMENT)

interface Referrer {
  readonly appSymbolicName: string;
}

interface Disposable {
  dispose(): void;
}
```

---

## `WorkbenchRouter`

Navigates workbench views by capability qualifier.

```ts
abstract class WorkbenchRouter {
  abstract navigate(
    qualifier: Qualifier | Empty<Qualifier>,
    extras?: WorkbenchNavigationExtras,
  ): Promise<boolean>;
}
```

### `WorkbenchNavigationExtras`

| Property | Type | Default | Description |
|---|---|---|---|
| `params` | `Map<string, unknown> \| {[param: string]: unknown}` | — | Data passed to the view. Only declared mandatory/optional capability params are allowed. |
| `paramsHandling` | `'merge' \| 'replace'` | `'replace'` | Only applies to self-navigation (`qualifier: {}`). `'merge'` merges with current params; pass `undefined` as a value to remove a param. |
| `target` | `'auto' \| 'blank' \| string` | `'auto'` | `'auto'` reuses views matching qualifier + required params (ignoring optional params) or opens a new view; `'blank'` always opens a new view; `<viewId>` navigates/replaces that specific view. |
| `partId` | `PartId \| string` | — | Target part ID. Falls back to active part (main area takes precedence) if not in layout. |
| `activate` | `boolean` | `true` | Whether to activate the navigated view. |
| `close` | `boolean` | `false` | Closes views matching qualifier + required params. Supports `'*'` wildcard for param values. Requires intention. |
| `position` | `number \| 'start' \| 'end' \| 'before-active-view' \| 'after-active-view'` | `'after-active-view'` | Tab insertion position when opening a new view. |
| `cssClass` | `string \| string[]` | — | CSS class(es) added to the view. |

### Examples

```ts
const router = Beans.get(WorkbenchRouter);

// Open or reuse view matching qualifier + required params
await router.navigate({entity: 'product'}, {params: {id: '42'}});

// Open in a new tab in a specific part without activating
await router.navigate({entity: 'product'}, {
  params: {id: '42'},
  target: 'blank',
  partId: 'main-area',
  activate: false,
  position: 'end',
});

// Self-navigation: update optional params of the current view (persisted across reload)
await router.navigate({}, {
  params: {tab: 'specs', filter: undefined},
  paramsHandling: 'merge',
});

// Close all product views regardless of `id`
await router.navigate({entity: 'product'}, {
  params: {id: '*'},
  close: true,
});
```

---

## `WorkbenchView`

Context handle injected inside a view microfrontend (`Beans.get(WorkbenchView)`).

| Member | Type / Signature | Description |
|---|---|---|
| `id` | `readonly ViewId` | Unique identity of this view. |
| `capability$` | `Observable<WorkbenchViewCapability>` | Emits current capability and updates on same-app navigation; completes on cross-app navigation. |
| `params$` | `Observable<Map<string, unknown>>` | Emits view parameters and updates on change; completes on cross-app navigation. |
| `snapshot` | `readonly ViewSnapshot` | Synchronous snapshot: `{capability, params, partId, active, focused}`. |
| `active$` | `Observable<boolean>` | Emits active state; completes on cross-app navigation. |
| `focused$` | `Observable<boolean>` | Emits focus state; completes on cross-app navigation. |
| `partId$` | `Observable<PartId>` | Emits containing part ID; completes on cross-app navigation. |
| `setTitle(title)` | `(title: Translatable) => void` | Sets view tab title (plain text or `%key` translatable). |
| `setHeading(heading)` | `(heading: Translatable) => void` | Sets view tab subtitle (plain text or `%key` translatable). |
| `markDirty(dirty?)` | `(dirty?: boolean \| Observable<boolean>) => void` | Marks view dirty (defaults to `true`) or pristine (`false`). Reset on navigation; Observable auto-unsubscribes on navigation. |
| `setClosable(closable)` | `(closable: boolean \| Observable<boolean>) => void` | Controls close button visibility. Observable auto-unsubscribes on navigation. |
| `canClose(fn)` | `(canClose: CanCloseFn) => CanCloseRef` | Registers a close guard (replaces any previous guard). Call `ref.dispose()` to remove. |
| `close()` | `() => void` | Initiates closing this view. |
| `signalReady()` | `() => void` | Signals readiness, dismissing the splash if `showSplash: true`. |

`type CanCloseFn = () => Observable<boolean> | Promise<boolean> | boolean;`

### Example: View with `canClose` Guard

```ts
const view = Beans.get(WorkbenchView);
const messageBoxService = Beans.get(WorkbenchMessageBoxService);

view.params$.subscribe(params => {
  const id = params.get('id');
  view.setTitle(`Product ${id}`);
});

const guardRef = view.canClose(async () => {
  const action = await messageBoxService.open('Do you want to save changes?', {
    title: 'Unsaved Changes',
    severity: 'warn',
    actions: {yes: 'Yes', no: 'No', cancel: 'Cancel'},
  });
  if (action === 'yes') {
    await saveChanges();
    return true;
  }
  return action === 'no';
});

view.signalReady();
```

---

## `WorkbenchPart`

Context handle injected inside a part microfrontend (`Beans.get(WorkbenchPart)`).

| Member | Type / Signature | Description |
|---|---|---|
| `id` | `readonly PartId` | Identity of this part. |
| `capability` | `readonly WorkbenchPartCapability` | Capability loaded into the part. |
| `params` | `readonly Map<string, unknown>` | Parameters passed to the part. |
| `active$` | `Observable<boolean>` | Emits active state continuously (never completes). |
| `focused$` | `Observable<boolean>` | Emits focus state continuously (never completes). |
| `signalReady()` | `() => void` | Signals readiness, dismissing the splash if `showSplash: true`. |

---

## `WorkbenchDialogService` & `WorkbenchDialog`

### `WorkbenchDialogService`

```ts
abstract class WorkbenchDialogService {
  abstract open<R>(qualifier: Qualifier, options?: WorkbenchDialogOptions): Promise<R | undefined>;
}
```

### `WorkbenchDialogOptions`

| Property | Type | Default | Description |
|---|---|---|---|
| `params` | `Map<string, unknown> \| {[param: string]: unknown}` | — | Capability parameters. |
| `modality` | `'none' \| 'context' \| 'application'` | `'context'` | Area blocked by the dialog. |
| `context` | `ViewId \| PartId \| DialogId \| PopupId \| NotificationId \| null` | Calling context | Lifecycle/visibility binding. `null` opens outside any context. |
| `animate` | `boolean` | `false` | Animates opening of the dialog. |
| `cssClass` | `string \| string[]` | — | CSS class(es) added to the dialog. |

### `WorkbenchDialog` (handle inside dialog microfrontend)

| Member | Type / Signature | Description |
|---|---|---|
| `id` | `readonly DialogId` | Dialog identity. |
| `capability` | `readonly WorkbenchDialogCapability` | Dialog capability. |
| `params` | `readonly Map<string, unknown>` | Parameters passed by opener. |
| `referrer` | `readonly Referrer` | `{appSymbolicName}` of opener. |
| `focused$` | `Observable<boolean>` | Emits focus state. |
| `setTitle(title)` | `(title: Translatable) => void` | Sets dialog header title. |
| `signalReady()` | `() => void` | Dismisses splash if `showSplash: true`. |
| `close(result?)` | `<R>(result?: R \| Error) => void` | Closes dialog. Passing an `Error` rejects the opener's Promise. |

---

## `WorkbenchPopupService` & `WorkbenchPopup`

### `WorkbenchPopupService`

```ts
abstract class WorkbenchPopupService {
  abstract open<T>(qualifier: Qualifier, options: WorkbenchPopupOptions): Promise<T | undefined>;
}
```

### `WorkbenchPopupOptions`

| Property | Type | Default | Description |
|---|---|---|---|
| `anchor` | `Element \| PopupOrigin \| Observable<PopupOrigin>` | **Required** | Element or coordinate (relative to `context`). Passing an `Observable` updates position dynamically. |
| `align` | `'north' \| 'south' \| 'east' \| 'west'` | `'north'` | Preferred alignment relative to anchor. |
| `params` | `Map<string, unknown> \| {[param: string]: unknown}` | — | Capability parameters. |
| `closeStrategy` | `{onFocusLost?: boolean; onEscape?: boolean}` | `{onFocusLost: true, onEscape: true}` | Closing behavior. On focus loss, returns result set via `popup.setResult(...)`. |
| `context` | `ViewId \| PartId \| DialogId \| PopupId \| NotificationId \| null` | Calling context | Lifecycle/visibility binding. `null` opens outside any context. |
| `cssClass` | `string \| string[]` | — | CSS class(es) added to the popup. |

`PopupOrigin` supports coordinate pairs `{x, y}`, `{top, left}`, `{top, right}`, `{bottom, left}`, or `{bottom, right}`, plus optional `{width?: number; height?: number}`.

### `WorkbenchPopup` (handle inside popup microfrontend)

| Member | Type / Signature | Description |
|---|---|---|
| `id` | `readonly PopupId` | Popup identity. |
| `capability` | `readonly WorkbenchPopupCapability` | Popup capability. |
| `params` | `readonly Map<string, unknown>` | Parameters passed by opener. |
| `referrer` | `readonly Referrer` | `{appSymbolicName}` of opener. |
| `focused$` | `Observable<boolean>` | Emits focus state. |
| `signalReady()` | `() => void` | Dismisses splash if `showSplash: true`. |
| `setResult(result?)` | `<R>(result?: R) => void` | Sets result returned if closed via `onFocusLost`. |
| `close(result?)` | `<R>(result?: R \| Error) => void` | Closes popup with optional result or `Error`. |

### Auto-Sizing Popups / Message Boxes / Notifications

When `properties.size` uses `'auto'`, report the microfrontend's intrinsic content size using `PreferredSizeService` from `@scion/microfrontend-platform`:

```ts
import {Beans} from '@scion/toolkit/bean-manager';
import {PreferredSizeService} from '@scion/microfrontend-platform';

Beans.get(PreferredSizeService).fromDimension(hostElement);
```

For content that grows and shrinks (e.g., expandable panels), position the root container `position: absolute` so it can measure its natural size without being constrained by the iframe height.

---

## `WorkbenchMessageBoxService` & `WorkbenchMessageBox`

### `WorkbenchMessageBoxService`

```ts
abstract class WorkbenchMessageBoxService {
  // Built-in text message box (requires intention `{"type": "messagebox"}`)
  abstract open(message: Translatable | null, options?: WorkbenchMessageBoxOptions): Promise<string>;
  // Custom messagebox capability
  abstract open(qualifier: Qualifier, options?: WorkbenchMessageBoxOptions): Promise<string>;
}
```

Resolves to the key of the clicked action button.

### `WorkbenchMessageBoxOptions`

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | `Translatable` | — | Message box title. |
| `actions` | `{[key: string]: Translatable}` | `{ok: 'OK'}` | Action buttons; key `'cancel'` is also bound to the `Escape` keystroke. |
| `severity` | `'info' \| 'warn' \| 'error'` | `'info'` | Message severity. |
| `modality` | `'none' \| 'context' \| 'application'` | `'context'` | Blocking scope. |
| `context` | `ViewId \| PartId \| DialogId \| PopupId \| NotificationId \| null` | Calling context | Lifecycle/visibility binding. |
| `contentSelectable` | `boolean` | `false` | Whether message text is selectable. |
| `params` | `Map<string, unknown> \| {[param: string]: unknown}` | — | Parameters for a custom `messagebox` capability. |
| `cssClass` | `string \| string[]` | — | CSS class(es) added to the message box. |

### `WorkbenchMessageBox` (handle inside custom message box microfrontend)

Exposes `id: DialogId`, `capability: WorkbenchMessageBoxCapability`, `params: Map<string, unknown>`, `referrer: Referrer`, `focused$: Observable<boolean>`, and `signalReady(): void`.

---

## `WorkbenchNotificationService` & `WorkbenchNotification`

### `WorkbenchNotificationService`

```ts
abstract class WorkbenchNotificationService {
  // Built-in text notification (requires intention `{"type": "notification"}`)
  abstract show(message: Translatable | null, options?: WorkbenchNotificationOptions): Promise<void>;
  // Custom notification capability
  abstract show(qualifier: Qualifier, options?: WorkbenchNotificationOptions): Promise<void>;
}
```

### `WorkbenchNotificationOptions`

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | `Translatable` | — | Notification title. |
| `params` | `Map<string, unknown> \| {[param: string]: unknown}` | — | Parameters for a custom `notification` capability. |
| `severity` | `'info' \| 'warn' \| 'error'` | `'info'` | Severity indicator. |
| `duration` | `'short' \| 'medium' \| 'long' \| 'infinite' \| number` | — | Duration alias or milliseconds. |
| `group` | `string` | — | Group key; only the most recent notification per group is shown (can be aggregated via `groupParamsReducer`). |
| `cssClass` | `string \| string[]` | — | CSS class(es) added to the notification. |

### `WorkbenchNotification` (handle inside custom notification microfrontend)

Exposes `id: NotificationId`, `capability: WorkbenchNotificationCapability`, `params: Map<string, unknown>`, `referrer: Referrer`, `focused$: Observable<boolean>`, `signalReady(): void`, and `close(): void`.

---

## `WorkbenchThemeMonitor`

Observes the host workbench theme so micro apps can synchronize styling:

```ts
interface WorkbenchTheme {
  name: string;
  colorScheme: 'light' | 'dark';
}

Beans.get(WorkbenchThemeMonitor).theme$.subscribe(theme => {
  if (theme) {
    document.documentElement.setAttribute('sci-theme', theme.name);
  } else {
    document.documentElement.removeAttribute('sci-theme');
  }
});
```

---

## Localization: `WorkbenchClient.registerTextProvider` & `WorkbenchTextService`

### Providing Texts (in an Activator)

```ts
import {WorkbenchClient} from '@scion/workbench-client';

const disposable = WorkbenchClient.registerTextProvider((key, params) => {
  // Return a string, undefined, or an Observable<string | undefined> that re-emits on language change
  return i18nService.translate$(key, params);
});
```

### Consuming Texts from Another App

Declare the intention in `manifest.json`:

```json
{
  "type": "text-provider",
  "qualifier": {"provider": "other-app"}
}
```

Then request texts via `WorkbenchTextService`:

```ts
const textService = Beans.get(WorkbenchTextService);

// Matrix notation or explicit params option
textService.text$('%product.title;name=Widget', {provider: 'other-app'}).subscribe(console.log);
textService.text$('%product.title', {provider: 'other-app', params: {name: 'Widget'}, ttl: 5000});
```

`Translatable` strings starting with `%` are translated (with `%` stripped); plain strings are returned as-is. Escape literal semicolons in matrix parameter values with `\\;`. If an error occurs, `text$` emits the translation key and completes without propagating the error.
