# Views, Parts, Actions, Context Menus, and Overlays (`@scion/workbench`)

## Table of Contents
- [WorkbenchView](#workbenchview)
- [WorkbenchPart](#workbenchpart)
- [Part Actions (`wbPartAction` & `registerPartAction`)](#part-actions-wbpartaction--registerpartaction)
- [View Context Menu Items (`wbViewMenuItem` & `registerViewMenuItem`)](#view-context-menu-items-wbviewmenuitem--registerviewmenuitem)
- [Dialogs (`WorkbenchDialogService` & `WorkbenchDialog`)](#dialogs-workbenchdialogservice--workbenchdialog)
- [Message Boxes (`WorkbenchMessageBoxService`)](#message-boxes-workbenchmessageboxservice)
- [Popups (`WorkbenchPopupService` & `WorkbenchPopup`)](#popups-workbenchpopupservice--workbenchpopup)
- [Notifications (`WorkbenchNotificationService` & `WorkbenchNotification`)](#notifications-workbenchnotificationservice--workbenchnotification)
- [Context DI Tokens](#context-di-tokens)

---

## WorkbenchView

Inject `WorkbenchView` inside a routed view component (or custom `viewTabComponent`) to control the view:

| Member | Type / Signature | Description |
|---|---|---|
| `id` / `alternativeId` | `ViewId` / `string \| undefined` | Unique ID and optional meaningful alternative ID. |
| `title` | getter `Signal<Translatable \| null>` / setter `Translatable \| null` | View tab title. |
| `heading` | getter `Signal<Translatable \| null>` / setter `Translatable \| null` | View tab subtitle. |
| `dirty` | getter `Signal<boolean>` / setter `boolean` | Shows unsaved-changes indicator in tab. |
| `closable` | getter `Signal<boolean>` / setter `boolean` | Controls whether view can be closed (default `true`). |
| `cssClass` | getter `Signal<string[]>` / setter `string \| string[]` | CSS classes applied to the view. |
| `part` | `Signal<WorkbenchPart>` | Containing part (updates if dragged to another part). |
| `navigation` | `Signal<WorkbenchViewNavigation \| undefined>` | `{path, hint?, data?, state?}` of current navigation. |
| `active` / `focused` | `Signal<boolean>` | Whether view is active in its part / currently focused. |
| `position` / `first` / `last` | `Signal<number>` / `Signal<boolean>` | Tabbar position signals. |
| `scrolledIntoView` | `Signal<boolean>` | Whether tab is visible in the tabbar viewport. |
| `menuItems` | `Signal<WorkbenchMenuItem[]>` | Context menu items for this view. |
| `bounds` | `Signal<DOMRect \| undefined>` | Size and position of the view. |
| `activate()` | `Promise<boolean>` | Activates this view. |
| `close(target?)` | `Promise<boolean>` | Closes `'self'` (default), `'all-views'`, `'other-views'`, `'views-to-the-right'`, or `'views-to-the-left'`. |
| `move(target)` | `void` | `'new-window'` or `(partId, {region?: 'north' \| 'south' \| 'west' \| 'east'; workbenchId?: string})`. |
| `canClose(fn)` | `CanCloseRef` | Registers a close confirmation guard (`() => boolean \| Promise<boolean> \| Observable<boolean>`), replacing any previous guard. Can call `inject()`. Dispose via `ref.dispose()`. |

---

## WorkbenchPart

Inject `WorkbenchPart` inside a routed part component (or part action):

| Member | Type / Signature | Description |
|---|---|---|
| `id` / `alternativeId` | `PartId` / `string \| undefined` | Unique ID and optional alternative ID. |
| `title` | getter `Signal<Translatable \| undefined>` / setter `Translatable \| undefined` | Part bar title (immutable on the top-leftmost part of a docked part). |
| `isInMainArea` | `boolean` | Whether part is inside `MAIN_AREA`. |
| `peripheral` | `Signal<boolean>` | Whether part is in the peripheral area. |
| `topLeft` / `topRight` | `Signal<boolean>` | Corner position signals. |
| `active` / `focused` | `Signal<boolean>` | Active / focused state. |
| `activeView` / `views` | `Signal<WorkbenchView \| null>` / `Signal<WorkbenchView[]>` | Active view and all views stacked in this part. |
| `actions` | `Signal<WorkbenchPartAction[]>` | Actions contributed to this part's bar. |
| `cssClass` | getter `Signal<string[]>` / setter `string \| string[]` | CSS classes applied to the part. |
| `navigation` | `Signal<WorkbenchPartNavigation \| undefined>` | `{path, hint?, data?, state?}`. |
| `bounds` | `Signal<DOMRect \| undefined>` | Size and position of the part. |
| `activate()` | `Promise<boolean>` | Activates this part. |

---

## Part Actions (`wbPartAction` & `registerPartAction`)

Part actions render in the part bar (`align: 'start' | 'end'`, default `'end'`).

### Declarative (`WorkbenchPartActionDirective`)

```html
<!-- Inside a part: shown only in that part -->
<!-- Inside a view: shown only when that view is active -->
<!-- Inside <wb-workbench>: shown in every part (filter with [canMatch]) -->
<ng-template wbPartAction align="end" [canMatch]="isMainArea" let-part>
  <button (click)="onRefresh(part)">Refresh</button>
</ng-template>
```

### Programmatic (`WorkbenchService.registerPartAction`)

```ts
const disposable = inject(WorkbenchService).registerPartAction(part => {
  if (!part.isInMainArea) {
    return null;
  }
  return {
    content: RefreshButtonComponent,
    inputs: {label: 'Refresh'},
    align: 'end',
    cssClass: 'refresh-action',
  };
});
// disposable.dispose() to unregister
```

The factory runs in a reactive context (re-runs when tracked signals change) and can call `inject()`.

---

## View Context Menu Items (`wbViewMenuItem` & `registerViewMenuItem`)

Right-clicking a view tab opens its context menu.

### Declarative (`WorkbenchViewMenuItemDirective`)

```html
<ng-template wbViewMenuItem
             [accelerator]="['ctrl', 'alt', 'd']"
             group="custom"
             [disabled]="false"
             [canMatch]="canMatchView"
             (action)="onDuplicate($event)"
             let-view>
  Duplicate {{view.title()}}
</ng-template>
```

### Programmatic (`WorkbenchService.registerViewMenuItem`)

```ts
const disposable = inject(WorkbenchService).registerViewMenuItem(view => ({
  content: MenuItemComponent,
  inputs: {label: 'Duplicate'},
  accelerator: ['ctrl', 'alt', 'd'],
  group: 'custom',
  onAction: () => duplicate(view),
}));
```

### Customizing Built-in Menu Items (`WorkbenchConfig.viewMenuItems`)

Built-in keys: `close`, `closeOthers`, `closeAll`, `closeToTheRight`, `closeToTheLeft`, `moveUp`, `moveRight`, `moveDown`, `moveLeft`, `moveToNewWindow`.

```ts
provideWorkbench({
  viewMenuItems: {
    close: {accelerator: ['F4'], group: 'close'},
    closeAll: false, // hide item
  },
});
```

---

## Dialogs (`WorkbenchDialogService` & `WorkbenchDialog`)

### Opening a Dialog

```ts
const result = await inject(WorkbenchDialogService).open<string>(EditUserDialogComponent, {
  inputs: {userId: 42},
  modality: 'context', // 'none' | 'context' (default) | 'application'
  context: undefined,  // defaults to calling context; pass ViewId/PartId/... or null
  animate: true,
  cssClass: 'edit-user-dialog',
  providers: [{provide: MY_TOKEN, useValue: 'value'}],
});
```

### Inside the Dialog Component

Inject `WorkbenchDialog` (`id`, `title`, `size`, `padding`, `closable`, `resizable`, `cssClass`, `focused`, `bounds`, `close(resultOrError?)`).

Customize header and footer with directives:
- `WorkbenchDialogHeaderDirective` (`ng-template[wbDialogHeader]`) — custom header
- `WorkbenchDialogActionDirective` (`ng-template[wbDialogAction]`, `align="start" | "end"`) — actions in the default footer
- `WorkbenchDialogFooterDirective` (`ng-template[wbDialogFooter]`) — completely custom footer

```ts
@Component({
  selector: 'app-edit-user-dialog',
  imports: [WorkbenchDialogActionDirective],
  template: `
    <p>Editing user {{userId()}}</p>

    <ng-template wbDialogAction align="end">
      <button (click)="dialog.close('saved')">Save</button>
    </ng-template>
    <ng-template wbDialogAction align="end">
      <button (click)="dialog.close()">Cancel</button>
    </ng-template>
  `,
})
export class EditUserDialogComponent {
  readonly userId = input.required<number>();
  readonly dialog = inject(WorkbenchDialog);

  constructor() {
    this.dialog.title = 'Edit User';
    this.dialog.size.width = '420px';
  }
}
```

---

## Message Boxes (`WorkbenchMessageBoxService`)

Standardized confirmation/alert dialog returning the clicked action key (`Promise<string>`). Pressing `Escape` triggers the `'cancel'` action if defined.

```ts
const action = await inject(WorkbenchMessageBoxService).open('Delete this item?', {
  title: 'Confirm Deletion',
  severity: 'warn', // 'info' (default) | 'warn' | 'error'
  actions: {
    delete: 'Delete',
    cancel: 'Cancel',
  },
  modality: 'context', // 'none' | 'context' (default) | 'application'
  contentSelectable: true,
});
```

You can also pass a `ComponentType<unknown>` instead of a text message, with `inputs`, `injector`, and `providers`.

---

## Popups (`WorkbenchPopupService` & `WorkbenchPopup`)

Displays a component anchored to an HTML element or coordinate. Moves with its anchor and closes on focus loss / `Escape` by default.

```ts
const result = await inject(WorkbenchPopupService).open<string>(ColorPickerComponent, {
  anchor: buttonElementRef, // ElementRef | Element | PopupOrigin | Observable<PopupOrigin>
  align: 'south',           // 'north' (default) | 'south' | 'east' | 'west'
  inputs: {initialColor: '#ff0000'},
  closeStrategy: {onFocusLost: true, onEscape: true},
  context: undefined,       // defaults to calling context; pass null for unbound
});
```

Supported `PopupOrigin` coordinate shapes (relative to `context` by default; pass `relativeTo: 'viewport'` for page viewport coordinates):
- `{x, y, width?, height?}` (`Point`)
- `{top, left, width?, height?}` (`TopLeftPoint`)
- `{top, right, width?, height?}` (`TopRightPoint`)
- `{bottom, left, width?, height?}` (`BottomLeftPoint`)
- `{bottom, right, width?, height?}` (`BottomRightPoint`)

Inside the popup component, inject `WorkbenchPopup`:
- `id`, `size` (`width`, `height`, `minWidth`, `maxWidth`, `minHeight`, `maxHeight`), `cssClass`, `focused`, `bounds`
- `setResult(result)` — result returned when closed via `onFocusLost`
- `close(resultOrError?)` — closes popup immediately

---

## Notifications (`WorkbenchNotificationService` & `WorkbenchNotification`)

Closable toast notifications in the upper-right corner (auto-dismiss unless hovered/focused; `Escape` closes).

```ts
inject(WorkbenchNotificationService).show('Changes saved.', {
  title: 'Success',
  severity: 'info',    // 'info' (default) | 'warn' | 'error'
  duration: 'medium',  // 'short' | 'medium' | 'long' | 'infinite' | number (ms)
  group: 'save-status',
});
```

Component notifications support `inputs`, `injector`, `providers`, and `groupInputReduceFn(prevInput, currInput)` to aggregate inputs when multiple notifications arrive in the same `group`. Inside the component, inject `WorkbenchNotification` (`id`, `title`, `size`, `severity`, `duration`, `cssClass`, `focused`, `bounds`, `close()`).

---

## Context DI Tokens

| Token | Type | Description |
|---|---|---|
| `WORKBENCH_ID` | `InjectionToken<string>` | Unique ID of this workbench instance (used when moving views across windows). |
| `WORKBENCH_VIEW_CONTEXT` | `InjectionToken<WorkbenchView>` | Resolves the contextual `WorkbenchView` (even inside overlays opened from a view). |
| `WORKBENCH_PART_CONTEXT` | `InjectionToken<WorkbenchPart>` | Resolves the contextual `WorkbenchPart`. |
| `WORKBENCH_DIALOG_CONTEXT` | `InjectionToken<WorkbenchDialog>` | Resolves the contextual `WorkbenchDialog`. |
| `WORKBENCH_POPUP_CONTEXT` | `InjectionToken<WorkbenchPopup>` | Resolves the contextual `WorkbenchPopup`. |
| `VIEW_TAB_RENDERING_CONTEXT` | `InjectionToken<ViewTabRenderingContext>` | `'tab' \| 'list-item' \| 'drag-image'` inside a custom `viewTabComponent`. |
