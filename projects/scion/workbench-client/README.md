SCION Workbench Client
======================

Enables a micro application to interact with the SCION Workbench and other micro applications.

This is a pure TypeScript library built on the framework-agnostic `@scion/microfrontend-platform` library and works with any web stack.

> [!TIP]
> Angular applications should use `provideWorkbenchClient` from `@scion/workbench-client-angular` instead.

### Installation

Install `@scion/workbench-client` and required dependencies from NPM:

```console
npm install @scion/workbench-client @scion/toolkit @scion/microfrontend-platform --save
```

Connect to the workbench using the `MicrofrontendPlatformClient.connect` method. Pass the symbolic name of the application as registered in the workbench host application.

```ts
import {MicrofrontendPlatformClient} from '@scion/microfrontend-platform';

await MicrofrontendPlatformClient.connect('APP_SYMBOLIC_NAME')
```

Typically, the micro application connects to the workbench during the bootstrapping.

### Workbench Services

The application can inject the following services to interact with the SCION Workbench:

- `WorkbenchRouter` for opening a microfrontend in a workbench view.
- `WorkbenchDialogService` for displaying a microfrontend in a dialog.
- `WorkbenchPopupService` for displaying a microfrontend in a popup.
- `WorkbenchMessageBoxService` for displaying a message box.
- `WorkbenchNotificationService` for displaying a notification.

### Workbench Element Handles

A microfrontend can inject the following handles to interact with its workbench element (part, view, dialog, popup, message box, or notification):

- `WorkbenchPart` for interacting with the workbench part.
- `WorkbenchView` for interacting with the workbench view.
- `WorkbenchDialog` for interacting with the workbench dialog.
- `WorkbenchPopup` for interacting with the workbench popup.
- `WorkbenchMessageBox` for interacting with the workbench message box.
- `WorkbenchNotification` for interacting with the workbench notification.

### Inter-Application Communication

The application can inject the following services to interact with other micro applications:

- `MessageClient` for sending or receiving messages between micro applications.
- `IntentClient` for issuing or receiving intents between micro applications.

### Documentation of SCION Workbench and SCION Microfrontend Platform

- https://github.com/SchweizerischeBundesbahnen/scion-workbench
- https://github.com/SchweizerischeBundesbahnen/scion-microfrontend-platform

### Usage Examples

**Open a view**

```ts
import {WorkbenchRouter} from '@scion/workbench-client';
import {Beans} from '@scion/toolkit/bean-manager';

Beans.get(WorkbenchRouter).navigate({entity: 'Product'}, {params: {id: '123'}});
```

**Open a dialog**

```ts
import {WorkbenchDialogService} from '@scion/workbench-client';
import {Beans} from '@scion/toolkit/bean-manager';

Beans.get(WorkbenchDialogService).open({entity: 'Product'}, {params: {id: '123'}});
```

**Interact with the current view**

```ts
import {WorkbenchView} from '@scion/workbench-client';
import {Beans} from '@scion/toolkit/bean-manager';

Beans.get(WorkbenchView).markDirty(true);
```

---

The sources for this package are in [SCION Workbench](https://github.com/SchweizerischeBundesbahnen/scion-workbench) repo. Please file issues and pull requests against that repo.

License: EPL-2.0
