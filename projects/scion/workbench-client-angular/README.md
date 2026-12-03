SCION Workbench Client for Angular
==================================

Enables an Angular micro application to interact with the SCION Workbench and other micro applications.

### Installation

Install `@scion/workbench-client-angular` and required dependencies from NPM:

```console
npm install @scion/workbench-client-angular @scion/workbench-client @scion/toolkit @scion/components @scion/microfrontend-platform --save
```

Add `provideWorkbenchClient()` to the list of providers in `app.config.ts`. Pass the symbolic name of the application as registered in the workbench host application.

```ts
import {provideWorkbenchClient} from '@scion/workbench-client-angular';
import {ApplicationConfig} from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideWorkbenchClient('APP_SYMBOLIC_NAME'),
  ],
};
```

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
import {inject} from '@angular/core';
import {WorkbenchRouter} from '@scion/workbench-client';

inject(WorkbenchRouter).navigate({entity: 'Product'}, {params: {id: '123'}});
```

**Open a dialog**

```ts
import {WorkbenchDialogService} from '@scion/workbench-client';
import {inject} from '@angular/core';

inject(WorkbenchDialogService).open({entity: 'Product'}, {params: {id: '123'}});
```

**Interact with the current view**

```ts
import {WorkbenchView} from '@scion/workbench-client';
import {inject} from '@angular/core';

inject(WorkbenchView).markDirty(true);
```

**Register an initializer**

The connection to the workbench is established in an Angular app initializer. The application can register initializers to hook into client startup.

```ts
import {provideWorkbenchClient} from '@scion/workbench-client-angular';
import {ApplicationConfig, provideAppInitializer} from '@angular/core';
import {Beans} from '@scion/toolkit/bean-manager';

export const appConfig: ApplicationConfig = {
  providers: [
    provideWorkbenchClient('APP_SYMBOLIC_NAME'),
    provideAppInitializer(() => Beans.registerInitializer(async () => {
      // Put your code here.
    })),
  ],
};
```

**Register a text provider**

To provide texts to the SCION Workbench and other micro applications, register a text provider using the `provideTextProvider` function.

```ts
import {provideWorkbenchClient} from '@scion/workbench-client-angular';
import {ApplicationConfig, inject} from '@angular/core';
import {provideTextProvider} from '@scion/components/text';

export const appConfig: ApplicationConfig = {
  providers: [
    provideWorkbenchClient('APP_SYMBOLIC_NAME'),
    provideTextProvider((key, params) => {
      return inject(TranslateService).translate(key, params); // The `TranslateService` is illustrative and not part of the Workbench API.
    }),
  ],
};
```

---

The sources for this package are in [SCION Workbench](https://github.com/SchweizerischeBundesbahnen/scion-workbench) repo. Please file issues and pull requests against that repo.

License: EPL-2.0
