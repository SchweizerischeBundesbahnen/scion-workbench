# Manifest Capabilities & Intentions Reference

Micro applications declare workbench capabilities and intentions in their `manifest.json` (or register them dynamically at runtime via `ManifestService.registerCapability` / `registerIntention`).

All capability types are defined in the `WorkbenchCapabilities` enum from `@scion/workbench-client`:
`'view' | 'part' | 'perspective' | 'dialog' | 'popup' | 'messagebox' | 'notification' | 'text-provider'`.

By default, capabilities are `private: true` (only usable by the declaring app). Set `"private": false` to allow other apps (that declare a matching intention) to use them.

---

## Common Patterns

### Parameter Substitution (`:param`)
Declare parameters in `params: [{name, required}]`. Reference them with `:paramName` in:
- `properties.path` (e.g., `"products/:id"`, `"tasks?read=:read"`)
- `properties.title`, `properties.heading`, `properties.extras.label`, `properties.extras.tooltip`
- `properties.resolve` topic segments (e.g., `"products/:id/name"`)

### Translatable Strings (`%key`)
Any `Translatable` field accepts plain text or a translation key starting with `%`:
- `"%product.title"`
- `"%product.title;name=:productName;count=3"` (matrix notation; escape literal `;` with `\\;`)

The workbench automatically resolves `%key` strings using the capability provider's registered `WorkbenchClient.registerTextProvider(...)`.

### Dynamic Resolvers (`properties.resolve`)
Supported on **`view`**, **`part`**, and **`dialog`** capabilities. A resolver maps a placeholder name to a messaging topic; the workbench sends a request (`retain: true`) to that topic and substitutes `:name` in `title`/`heading`/`label`/`tooltip` (and translates the result if it starts with `%`).

```json
{
  "type": "view",
  "qualifier": {"entity": "product"},
  "params": [{"name": "id", "required": true}],
  "properties": {
    "path": "products/:id",
    "title": "%product.title;name=:productName",
    "resolve": {
      "productName": "products/:id/name"
    }
  }
}
```

Respond in the app's Activator:

```ts
import {Beans} from '@scion/toolkit/bean-manager';
import {MessageClient} from '@scion/microfrontend-platform';

Beans.get(MessageClient).onMessage('products/:id/name', message => {
  const id = message.params.get('id');
  return `Product ${id}`; // or return a '%...' translatable or an Observable
});
```

---

## Capability Schemas

### 1. View (`type: "view"` — `WorkbenchViewCapability`)

```json
{
  "type": "view",
  "qualifier": {"entity": "product"},
  "private": false,
  "params": [
    {"name": "id", "required": true},
    {"name": "tab", "required": false}
  ],
  "properties": {
    "path": "products/:id",
    "title": "%product.title;name=:productName",
    "heading": ":productCategory",
    "resolve": {
      "productName": "products/:id/name",
      "productCategory": "products/:id/category"
    },
    "lazy": true,
    "closable": true,
    "showSplash": true,
    "cssClass": ["product-view"]
  }
}
```

| Property | Type | Default | Notes |
|---|---|---|---|
| `qualifier` | `Qualifier` | **Required** | Non-empty object. |
| `properties.path` | `string` | **Required** | Relative to `baseUrl` (or manifest origin). Must be `""` for host capabilities. |
| `properties.lazy` | `boolean` | `true` | Loads microfrontend only when tab is activated. Not supported for host capabilities. |
| `properties.title` | `Translatable` | — | Tab title; supports `:param` and `:resolver`. |
| `properties.heading` | `Translatable` | — | Tab subtitle; supports `:param` and `:resolver`. |
| `properties.resolve` | `{[name: string]: string}` | — | Topic resolvers for `title` / `heading`. |
| `properties.closable` | `boolean` | `true` | Displays close button in tab. |
| `properties.showSplash` | `boolean` | `false` | Shows splash until `WorkbenchView.signalReady()`. Not supported for host capabilities. |
| `properties.cssClass` | `string \| string[]` | — | CSS class(es) on the view. |

---

### 2. Part (`type: "part"` — `WorkbenchPartCapability`)

A part can contribute a microfrontend (`path`), a stack of views (`views`), or both (if both, the microfrontend is shown only when the view stack is empty).

```json
{
  "type": "part",
  "qualifier": {"part": "navigator"},
  "private": false,
  "params": [{"name": "filter", "required": false}],
  "properties": {
    "path": "navigator",
    "title": "%navigator.title",
    "extras": {
      "icon": "folder",
      "label": "%navigator.label",
      "tooltip": "%navigator.tooltip"
    },
    "views": [
      {
        "qualifier": {"entity": "product"},
        "params": {"id": "1"},
        "active": true,
        "cssClass": "initial-view"
      }
    ],
    "resolve": {},
    "showSplash": true,
    "cssClass": "navigator-part"
  }
}
```

| Property | Type | Notes |
|---|---|---|
| `qualifier` | `Qualifier` | **Required**, non-empty. |
| `properties.path` | `string` | Optional. Must be `""` if provided by host app. |
| `properties.views` | `WorkbenchViewRef[]` | Optional. Each `WorkbenchViewRef` has `{qualifier, params?, active?, cssClass?}`. Qualifiers must NOT contain wildcards (`*`). Views that cannot be resolved are omitted (supports conditional display). |
| `properties.title` | `Translatable \| false` | Part bar title. Defaults to `extras.label` for docked parts; set `false` to hide. |
| `properties.extras` | `{icon: string; label: Translatable; tooltip?: Translatable}` | **Required** (`icon` and `label`) when the part is docked in a perspective. |
| `properties.resolve` | `{[name: string]: string}` | Topic resolvers for `title`, `extras.label`, `extras.tooltip`. |
| `properties.showSplash` | `boolean` | Only allowed if `path` is defined and NOT a host capability. |
| `properties.cssClass` | `string \| string[]` | CSS class(es) on the part. |

---

### 3. Perspective (`type: "perspective"` — `WorkbenchPerspectiveCapability`)

Defines an arrangement of parts referencing `part` capabilities.

```json
{
  "type": "perspective",
  "qualifier": {"perspective": "workspace"},
  "private": false,
  "properties": {
    "data": {
      "label": "Workspace",
      "icon": "dashboard"
    },
    "parts": [
      {
        "id": "main-area",
        "qualifier": {"part": "main-area"}
      },
      {
        "id": "navigator",
        "qualifier": {"part": "navigator"},
        "position": "left-top",
        "active": true
      },
      {
        "id": "details",
        "qualifier": {"part": "details"},
        "position": {"align": "bottom", "relativeTo": "navigator", "ratio": 0.4},
        "params": {"mode": "compact"}
      }
    ]
  }
}
```

| Property | Type | Notes |
|---|---|---|
| `qualifier` | `Qualifier` | **Required**, non-empty. |
| `properties.parts` | `[Omit<WorkbenchPartRef, 'position'>, ...WorkbenchPartRef[]]` | **Required**, non-empty. Every part needs a unique `id` and an explicit `qualifier` (no `*` wildcards). |
| `parts[0]` | Initial part | Must NOT specify `position`. Typically `id: "main-area"` (`MAIN_AREA`). Main area part must NOT define `views`. |
| `parts[1..n].position` | `DockingArea \| RelativeTo` | **Required**. `DockingArea`: `'left-top' \| 'left-bottom' \| 'right-top' \| 'right-bottom' \| 'bottom-left' \| 'bottom-right'`. `RelativeTo`: `{align: 'left' \| 'right' \| 'top' \| 'bottom', relativeTo?: string, ratio?: number}`. |
| `parts[i].params` | `{[name: string]: unknown}` | Passed to the referenced part capability. |
| `parts[i].active` | `boolean` | Activates the part. |
| `parts[i].cssClass` | `string \| string[]` | Merged with the part capability's `cssClass`. |
| `properties.data` | `{[key: string]: unknown}` | Arbitrary metadata exposed on `WorkbenchPerspective.data` in the host. |

---

### 4. Dialog (`type: "dialog"` — `WorkbenchDialogCapability`)

```json
{
  "type": "dialog",
  "qualifier": {"dialog": "edit-product"},
  "private": false,
  "params": [{"name": "id", "required": true}],
  "properties": {
    "path": "dialogs/edit-product/:id",
    "title": "%edit_product.title;id=:id",
    "size": {
      "width": "600px",
      "height": "400px",
      "minWidth": "400px",
      "maxWidth": "900px",
      "minHeight": "300px",
      "maxHeight": "700px"
    },
    "closable": true,
    "resizable": true,
    "padding": false,
    "showSplash": true,
    "cssClass": "edit-product-dialog"
  }
}
```

- **Non-host dialogs MUST specify `properties.size.width` and `properties.size.height`** and render their own footer inside the microfrontend.
- Host dialogs resize to fit content, have padding by default (`padding: true`), and support host footer actions.
- Supports `resolve` for `title`.

---

### 5. Popup (`type: "popup"` — `WorkbenchPopupCapability`)

```json
{
  "type": "popup",
  "qualifier": {"popup": "date-picker"},
  "private": false,
  "properties": {
    "path": "popups/date-picker",
    "size": {
      "width": "auto",
      "height": "auto",
      "minWidth": "250px",
      "maxHeight": "400px"
    },
    "showSplash": true,
    "cssClass": "date-picker-popup"
  }
}
```

`WorkbenchPopupSize`: `{width?: string | 'auto', height?: string | 'auto', minWidth?, maxWidth?, minHeight?, maxHeight?}`. When using `'auto'`, report size via `PreferredSizeService`.

---

### 6. Message Box (`type: "messagebox"` — `WorkbenchMessageBoxCapability`)

```json
{
  "type": "messagebox",
  "qualifier": {"messagebox": "delete-confirm"},
  "private": false,
  "params": [{"name": "itemName", "required": true}],
  "properties": {
    "path": "message-boxes/delete-confirm",
    "size": {
      "width": "400px",
      "height": "auto"
    },
    "showSplash": true,
    "cssClass": "delete-confirm-box"
  }
}
```

`WorkbenchMessageBoxSize`: `{width?: string | 'auto', height?: string | 'auto', minWidth?, maxWidth?, minHeight?, maxHeight?}`.

---

### 7. Notification (`type: "notification"` — `WorkbenchNotificationCapability`)

```json
{
  "type": "notification",
  "qualifier": {"notification": "upload-progress"},
  "private": false,
  "params": [{"name": "count", "required": false}],
  "properties": {
    "path": "notifications/upload-progress",
    "size": {
      "height": "auto",
      "minHeight": "48px",
      "maxHeight": "200px"
    },
    "groupParamsReducer": "notifications/upload-progress/reduce",
    "showSplash": true,
    "cssClass": "upload-notification"
  }
}
```

- **Non-host notifications MUST specify `properties.size.height`** (fixed CSS length or `'auto'` with `PreferredSizeService`).
- `groupParamsReducer`: topic that receives `{prevParams: Record<string, unknown>, currParams: Record<string, unknown>}` when a notification with the same `group` is already displayed, and returns the merged params for the replacement notification:

```ts
Beans.get(MessageClient).onMessage<{
  prevParams: Record<string, unknown>;
  currParams: Record<string, unknown>;
}>('notifications/upload-progress/reduce', request => {
  const {prevParams, currParams} = request.body!;
  const count = ((prevParams['count'] as number) ?? 0) + 1;
  return {...currParams, count};
});
```

---

### 8. Text Provider (`type: "text-provider"`)

Do not hand-write this capability in `manifest.json` (its internal `WorkbenchTextProviderCapability` interface is not part of the public exports of `@scion/workbench-client`). Instead, call `WorkbenchClient.registerTextProvider(fn)` in the app's Activator. It automatically registers:

```json
{
  "type": "text-provider",
  "qualifier": {"provider": "<appSymbolicName>"},
  "private": false,
  "params": [
    {"name": "key", "required": true},
    {"name": "params", "required": false}
  ]
}
```

---

## Intentions

An application must declare an intention in `manifest.json` to open any public capability of another application:

```json
"intentions": [
  {"type": "messagebox"},
  {"type": "notification"},
  {"type": "view", "qualifier": {"entity": "customer"}},
  {"type": "dialog", "qualifier": {"dialog": "*"}},
  {"type": "popup", "qualifier": {"popup": "date-picker"}},
  {"type": "part", "qualifier": {"part": "navigator"}},
  {"type": "text-provider", "qualifier": {"provider": "other-app"}}
]
```

Note: Built-in text message boxes (`WorkbenchMessageBoxService.open('text', ...)`) and text notifications (`WorkbenchNotificationService.show('text', ...)`) are provided by the host with an empty qualifier `{}`, so they require `{"type": "messagebox"}` and `{"type": "notification"}` respectively.

---

## Validation Rules Summary

The workbench host validates all capabilities via `CapabilityInterceptor`s on startup/registration:

| Capability | Validation Rules |
|---|---|
| All (except built-in text messagebox/notification) | Non-empty `qualifier` required. |
| `view`, `dialog`, `popup`, `messagebox`, `notification` | `properties` and `properties.path` required (`""` required for host capabilities; non-null string for micro apps). |
| `part` | If `properties.path` is set, host requires `""`. If `properties.extras` is set, both `icon` and `label` are required (and required whenever docked in a perspective). `views[*].qualifier` must be non-empty without `*` wildcards. `showSplash` only allowed when `path` is set. |
| `perspective` | `properties.parts` non-empty; unique `id` per part; `parts[0]` must NOT have `position`; `parts[1..n]` must have valid `DockingArea` or `RelativeTo` (`align` in `left\|right\|top\|bottom`, `relativeTo` if set must reference an existing part `id`); part qualifiers must be non-empty and not contain `*`. Main area part must not define `views` (validated during perspective installation). |
| `dialog` | Non-host requires `properties.size.width` AND `properties.size.height`. |
| `notification` | Non-host requires `properties.size.height`. |
| Host capabilities (all types) | `properties.path` must be `""`; `showSplash` is forbidden; `lazy` is forbidden on host `view` capabilities. |
