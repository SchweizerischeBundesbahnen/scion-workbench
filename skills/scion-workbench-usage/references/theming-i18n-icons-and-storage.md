# Theming, Localization, Icons, Storage, and Logging (`@scion/workbench`)

## Table of Contents
- [Theming & Design Tokens](#theming--design-tokens)
- [Workbench Settings](#workbench-settings)
- [Localization (`textProvider`, `Translatable`, `text()`, `wbText`)](#localization-textprovider-translatable-text-wbtext)
- [Icons (`iconProvider`, `wb-icon`, Icon Font Setup)](#icons-iconprovider-wb-icon-icon-font-setup)
- [Persistent Storage (`WorkbenchStorage`)](#persistent-storage-workbenchstorage)
- [Logging](#logging)

---

## Theming & Design Tokens

Load `@scion/workbench` in `styles.scss`:

```scss
@use '@scion/workbench';
```

Built-in themes: **`scion-light`** and **`scion-dark`**.

### Customizing or Defining Themes

Pass `$themes` when using `@scion/workbench` (replaces the built-in theme map, so include both light and dark themes if you want both). Unspecified tokens inherit from the built-in theme matching `color-scheme` (`light` or `dark`).

```scss
@use '@scion/workbench' with (
  $themes: (
    scion-light: (
      color-scheme: light,
      --sci-color-accent: #1976d2,
      --sci-workbench-tab-height: 3rem,
      --sci-workbench-tab-border-radius: 0,
    ),
    scion-dark: (
      color-scheme: dark,
      --sci-color-accent: #90caf9,
      --sci-workbench-tab-height: 3rem,
      --sci-workbench-tab-border-radius: 0,
    ),
  )
);
```

### Selecting a Theme

1. **OS preference** (default if no theme is set).
2. **HTML attribute**: `<html sci-theme="scion-light">`.
3. **Runtime setting** (persisted via `WorkbenchStorage`):
   ```ts
   inject(WorkbenchService).settings.theme.set('scion-dark');
   ```

### Commonly Customized Design Tokens

- **Colors & corners**: `--sci-color-accent`, `--sci-color-gray-50` .. `--sci-color-gray-900`, `--sci-corner`, `--sci-corner-small`
- **Views & parts**: `--sci-workbench-view-background-color`, `--sci-workbench-view-peripheral-background-color`, `--sci-workbench-part-bar-background-color`, `--sci-workbench-part-peripheral-bar-background-color`
- **Tabs**: `--sci-workbench-tab-height`, `--sci-workbench-tab-min-width`, `--sci-workbench-tab-max-width`, `--sci-workbench-tab-border-radius`
- **Dialogs**: `--sci-workbench-dialog-padding`, `--sci-workbench-dialog-header-height`, `--sci-workbench-dialog-header-background-color`, `--sci-workbench-dialog-title-font-family`, `--sci-workbench-dialog-title-font-weight`, `--sci-workbench-dialog-title-font-size`, `--sci-workbench-dialog-title-align`
- **Message boxes**: `--sci-workbench-messagebox-max-width`, `--sci-workbench-messagebox-severity-indicator-size`, `--sci-workbench-messagebox-padding`, `--sci-workbench-messagebox-text-align`, `--sci-workbench-messagebox-title-align`
- **Docked panels**: `--sci-workbench-layout-panel-align`, `--sci-workbench-layout-panel-animate`

---

## Workbench Settings

`WorkbenchService.settings` exposes persistent `WritableSignal`s stored in `WorkbenchStorage`:

```ts
const settings = inject(WorkbenchService).settings;
settings.theme.set('scion-dark');          // string | null
settings.panelAlignment.set('center');     // 'left' | 'right' | 'center' | 'justify'
settings.panelAnimation.set(true);         // boolean
```

---

## Localization (`textProvider`, `Translatable`, `text()`, `wbText`)

### `Translatable` Syntax

Any workbench text typed as `Translatable` (`string | \`%${string}\``) is translated if and only if it starts with `%`:
- `'%orders.title'` → key `'orders.title'`, params `{}`
- `'%orders.greeting;user=Alice;count=3'` → key `'orders.greeting'`, params `{user: 'Alice', count: '3'}`
- `'Plain text'` → returned as-is
- Escape literal semicolons inside parameter values as `\\;`.

### Registering a `textProvider`

```ts
import {inject, Signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {provideWorkbench} from '@scion/workbench';

provideWorkbench({
  textProvider: (key: string, params: Record<string, string>): Signal<string> | string | undefined => {
    if (key.startsWith('workbench.')) {
      return undefined; // keep built-in English workbench texts
    }
    return toSignal(inject(MyTranslateService).stream(key, params), {initialValue: key});
  },
});
```

- Can call `inject()` and `toSignal()`.
- Return a `Signal<string>` so translations update reactively on language switch.
- Return `undefined` to fall back to the built-in English text (for `workbench.*` keys).

### Translating in Application Code (`text()` & `TextPipe`)

- `text(translatable, {injector?}?)` (experimental): returns a `Signal<string>` (must be called in an injection context and **non-reactive** context).
- `TextPipe` (`wbText`, experimental): returns a `Signal<string>` in templates: `{{ ('%orders.title' | wbText)() }}`.

### Built-in `workbench.*` Translation Keys

| Key | Default Text |
|---|---|
| `workbench.clear.tooltip` | Clear |
| `workbench.close.action` / `workbench.close.tooltip` | Close |
| `workbench.close_all_tabs.action` | Close All Tabs |
| `workbench.close_other_tabs.action` | Close Other Tabs |
| `workbench.close_tab.action` | Close |
| `workbench.close_tab.tooltip` | Close. {{close_others_modifier}}+Click to Close Others. |
| `workbench.close_tabs_to_the_left.action` | Close Tabs to the Left |
| `workbench.close_tabs_to_the_right.action` | Close Tabs to the Right |
| `workbench.dev_mode_only_hint.tooltip` | This hint is only displayed in dev mode. |
| `workbench.minimize.tooltip` | Minimize |
| `workbench.move_tab_down.action` / `workbench.move_tab_up.action` / `workbench.move_tab_to_the_left.action` / `workbench.move_tab_to_the_right.action` | Move Down / Up / Left / Right |
| `workbench.move_tab_to_new_window.action` | Move to New Window |
| `workbench.null_content.message` | Nothing to show. |
| `workbench.null_view_developer_hint.message` | This view has not been navigated.<br>Navigate the view "{{view}}" to display content. |
| `workbench.ok.action` | OK |
| `workbench.page_not_found.title` | Page Not Found |
| `workbench.page_not_found.message` / `workbench.page_not_found_part.message` / `workbench.page_not_found_view.message` / `workbench.page_not_found_developer_hint.message` | Page Not Found messages (note underscores before `part`, `view`, `developer_hint`) |
| `workbench.reset_perspective.action` | Reset Perspective |
| `workbench.show_open_tabs.tooltip` | Show Open Tabs |

---

## Icons (`iconProvider`, `wb-icon`, Icon Font Setup)

### Built-in Icons & Default Provider

- **Built-in workbench icon keys**: `workbench.clear`, `workbench.close`, `workbench.dirty`, `workbench.menu_down`, `workbench.minimize`, `workbench.pin`, `workbench.search`.
- **Default icon provider**: treats non-`workbench.*` icon names as Material Symbols ligatures. Include the font in `styles.scss`:
  ```scss
  @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded');
  ```

### Custom `iconProvider`

```ts
import {provideWorkbench, WorkbenchIconDescriptor} from '@scion/workbench';

provideWorkbench({
  iconProvider: (icon: string): WorkbenchIconDescriptor | undefined => {
    if (icon.startsWith('workbench.')) {
      return undefined; // keep built-in workbench icons
    }
    return {
      component: AppIconComponent,
      inputs: {name: icon},
    };
  },
});
```

`iconProvider` can also return a `ComponentType<unknown>` directly when no `inputs` or custom `injector` are needed, and can call `inject()`. Render any registered icon in templates with `IconComponent` (`<wb-icon [icon]="'folder'"/>`, experimental).

### Icon Font Path & Subdirectory Deployments (`$icon-font`)

Place the workbench icon font files in `/public/fonts` (default). Configure `$icon-font` in `styles.scss` when serving from a custom path or subdirectory:

```scss
// @angular/build:application (esbuild, default since Angular 20)
@use '@scion/workbench' with (
  $icon-font: (
    directory: 'fonts', // relative (no leading slash) for subdirectory deployments
    filename: 'scion-workbench-icons',
    version: '1.0.0',   // optional cache-busting query param
  )
);
```

When using a relative directory with `@angular/build:application`, add `"externalDependencies": ["fonts/scion-workbench-icons.*"]` in `angular.json`. (For legacy webpack `@angular-devkit/build-angular:browser`, prefix with `^`, e.g., `directory: '^fonts'`.)

---

## Persistent Storage (`WorkbenchStorage`)

By default, layouts and settings persist in `localStorage`. Provide a custom `WorkbenchStorage` in `provideWorkbench({storage: MyWorkbenchStorage})`:

```ts
import {Injectable} from '@angular/core';
import {WorkbenchStorage} from '@scion/workbench';

@Injectable()
export class MyWorkbenchStorage implements WorkbenchStorage {
  async load(key: string): Promise<string | null> {
    // Load persisted value from backend or custom store
    return localStorage.getItem(key);
  }

  store(key: string, value: string): void {
    // May be invoked during page unload; use navigator.sendBeacon() for HTTP calls
    localStorage.setItem(key, value);
  }
}
```

---

## Logging

Configure log level and custom appenders via `WorkbenchConfig.logging`:

```ts
import {LogLevel, provideWorkbench} from '@scion/workbench';

provideWorkbench({
  logging: {
    logLevel: LogLevel.DEBUG, // DEBUG | INFO | WARN | ERROR
    logAppenders: [MyLogAppender],
  },
});
```

At runtime, override the log level via the `loglevel` URL query parameter (e.g., `?loglevel=debug`).
