/*
 * Copyright (c) 2018-2024 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {Beans} from '@scion/toolkit/bean-manager';
import {WorkbenchViewInitializer} from './view/workbench-view-initializer';
import {ConnectOptions, MicrofrontendPlatformClient} from '@scion/microfrontend-platform';
import {WorkbenchRouter} from './routing/workbench-router.service';
import {WorkbenchPopupService} from './popup/workbench-popup.service';
import {WorkbenchPopupInitializer} from './popup/workbench-popup-initializer';
import {WorkbenchMessageBoxService} from './message-box/workbench-message-box.service';
import {WorkbenchNotificationService} from './notification/workbench-notification.service';
import {WorkbenchThemeMonitor} from './theme/workbench-theme-monitor';
import {ɵWorkbenchThemeMonitor} from './theme/ɵworkbench-theme-monitor';
import {WorkbenchDialogInitializer} from './dialog/workbench-dialog-initializer';
import {WorkbenchDialogService} from './dialog/workbench-dialog.service';
import {ɵWorkbenchDialogService} from './dialog/ɵworkbench-dialog.service';
import {WorkbenchMessageBoxInitializer} from './message-box/workbench-message-box-initializer';
import {ɵWorkbenchMessageBoxService} from './message-box/ɵworkbench-message-box.service';
import {StyleSheetInstaller} from './style-sheet-installer';
import {ɵinstallWorkbenchTextProviderCapability} from './text/ɵworkbench-text-provider-capability-installer';
import {WorkbenchTextProviderFn} from './text/workbench-text-provider.model';
import {WorkbenchTextService} from './text/workbench-text.service';
import {ɵWorkbenchTextService} from './text/ɵworkbench-text.service';
import {WorkbenchPartInitializer} from './part/workbench-part-initializer';
import {ɵWorkbenchPopupService} from './popup/ɵworkbench-popup.service';
import {ɵWorkbenchRouter} from './routing/ɵworkbench-router.service';
import {ɵWorkbenchNotificationService} from './notification/ɵworkbench-notification.service';
import {WORKBENCH_ELEMENT, WorkbenchElement} from './workbench.model';
import {WorkbenchNotificationInitializer} from './notification/workbench-notification-initializer';
import {WorkbenchThemeSwitcher} from './theme/workbench-theme-switcher';
import {WorkbenchMenuService} from './menu/workbench-menu.service';
import {ɵWorkbenchMenuService} from './menu/ɵworkbench-menu.service';

/**
 * Enables a micro application to interact with the SCION Workbench and other micro applications.
 *
 * This is a pure TypeScript library built on the framework-agnostic `@scion/microfrontend-platform` library and works with any web stack.
 * Angular applications should use `provideWorkbenchClient` from `@scion/workbench-client-angular` instead.
 *
 * The application can inject the following services to interact with the SCION Workbench:
 * - {@link WorkbenchRouter} for opening a microfrontend in a workbench view.
 * - {@link WorkbenchDialogService} for displaying a microfrontend in a dialog.
 * - {@link WorkbenchPopupService} for displaying a microfrontend in a popup.
 * - {@link WorkbenchMessageBoxService} for displaying a message box.
 * - {@link WorkbenchNotificationService} for displaying a notification.
 *
 * A microfrontend can inject the following handles to interact with its workbench element (part, view, dialog, popup, message box, or notification):
 * - {@link WorkbenchPart} for interacting with the workbench part.
 * - {@link WorkbenchView} for interacting with the workbench view.
 * - {@link WorkbenchDialog} for interacting with the workbench dialog.
 * - {@link WorkbenchPopup} for interacting with the workbench popup.
 * - {@link WorkbenchMessageBox} for interacting with the workbench message box.
 * - {@link WorkbenchNotification} for interacting with the workbench notification.
 *
 * The application can inject the following services to interact with other micro applications:
 * - {@link MessageClient} for sending or receiving messages between micro applications.
 * - {@link IntentClient} for issuing or receiving intents between micro applications.
 *
 * The application can browse capabilities using the {@link ManifestService} bean.
 *
 * Refer to the [Developer Guide](https://microfrontend-platform-developer-guide.scion.vercel.app) of the SCION Microfrontend Platform for more information.
 *
 * @example - Open a view.
 * ```ts
 * import {WorkbenchRouter} from '@scion/workbench-client';
 * import {Beans} from '@scion/toolkit/bean-manager';
 *
 * Beans.get(WorkbenchRouter).navigate({entity: 'Product'}, {params: {id: '123'}});
 * ```
 *
 * @example - Open a dialog.
 * ```ts
 * import {WorkbenchDialogService} from '@scion/workbench-client';
 * import {Beans} from '@scion/toolkit/bean-manager';
 *
 * Beans.get(WorkbenchDialogService).open({entity: 'Product'}, {params: {id: '123'}});
 * ```
 *
 * @example - Interact with the current view.
 * ```ts
 * import {WorkbenchView} from '@scion/workbench-client';
 * import {Beans} from '@scion/toolkit/bean-manager';
 *
 * Beans.get(WorkbenchView).markDirty(true);
 * ```
 */
export class WorkbenchClient {

  private constructor() {
  }

  /**
   * Connects this application to the SCION Workbench and SCION Microfrontend Platform.
   *
   * NOTE: Angular applications should use `provideWorkbenchClient` from `@scion/workbench-client-angular` instead.
   *
   * After connected, the micro application can interact with the SCION Workbench and other micro applications.
   *
   * Typically, the micro application connects to the workbench during the bootstrapping.
   *
   * @param symbolicName - Specifies the symbolic name of the application as registered in the workbench host application.
   * @param options - Controls how to connect to the SCION Workbench.
   * @return A Promise that resolves once connected to the workbench, or that rejects otherwise.
   */
  public static async connect(symbolicName: string, options?: WorkbenchClientOptions & ConnectOptions): Promise<void> {
    Beans.registerIfAbsent(WorkbenchRouter, {useClass: ɵWorkbenchRouter});
    Beans.registerIfAbsent(WorkbenchDialogService, {useFactory: () => new ɵWorkbenchDialogService(Beans.opt<WorkbenchElement>(WORKBENCH_ELEMENT)?.id)});
    Beans.registerIfAbsent(WorkbenchMessageBoxService, {useFactory: () => new ɵWorkbenchMessageBoxService(Beans.opt<WorkbenchElement>(WORKBENCH_ELEMENT)?.id)});
    Beans.registerIfAbsent(WorkbenchPopupService, {useFactory: () => new ɵWorkbenchPopupService(Beans.opt<WorkbenchElement>(WORKBENCH_ELEMENT)?.id)});
    Beans.registerIfAbsent(WorkbenchNotificationService, {useClass: ɵWorkbenchNotificationService});
    Beans.registerIfAbsent(WorkbenchThemeMonitor, {useClass: ɵWorkbenchThemeMonitor});
    Beans.registerIfAbsent(WorkbenchTextService, {useClass: ɵWorkbenchTextService});
    Beans.registerIfAbsent(WorkbenchMenuService, {useExisting: ɵWorkbenchMenuService});
    Beans.registerIfAbsent(ɵWorkbenchMenuService);
    Beans.registerInitializer({useClass: WorkbenchPartInitializer});
    Beans.registerInitializer({useClass: WorkbenchViewInitializer});
    Beans.registerInitializer({useClass: WorkbenchPopupInitializer});
    Beans.registerInitializer({useClass: WorkbenchDialogInitializer});
    Beans.registerInitializer({useClass: WorkbenchMessageBoxInitializer});
    Beans.registerInitializer({useClass: WorkbenchNotificationInitializer});
    Beans.registerInitializer({useClass: StyleSheetInstaller});
    Beans.registerInitializer({useClass: WorkbenchThemeSwitcher});
    Beans.registerInitializer(() => ɵinstallWorkbenchTextProviderCapability(options?.textProvider));
    await MicrofrontendPlatformClient.connect(symbolicName, options);
  }
}

/**
 * Controls how to connect to the workbench.
 */
export interface WorkbenchClientOptions {
  /**
   * Provides texts to the SCION Workbench and other micro applications.
   *
   * A text provider is a function that returns the text for a translation key.
   *
   * Applications can use {@link WorkbenchTextService} to get texts from other micro applications.
   *
   * @param textProvider - Function to provide the text for a translation key.
   * @see WorkbenchTextProviderFn
   */
  textProvider?: WorkbenchTextProviderFn;
}
