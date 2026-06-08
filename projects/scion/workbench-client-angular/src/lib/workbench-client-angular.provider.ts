/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {EnvironmentProviders, inject, InjectionToken, Injector, makeEnvironmentProviders, NgZone, provideAppInitializer} from '@angular/core';
import {WorkbenchClient, WorkbenchDialog, WorkbenchDialogService, WorkbenchMenuService, WorkbenchMessageBox, WorkbenchMessageBoxService, WorkbenchNotification, WorkbenchNotificationService, WorkbenchPart, WorkbenchPopup, WorkbenchPopupService, WorkbenchRouter, WorkbenchTextProviderFn, WorkbenchTextService, WorkbenchThemeMonitor, WorkbenchView, ɵWorkbenchMenuService} from '@scion/workbench-client';
import {MaybeObservable} from '@scion/toolkit/types';
import {text} from '@scion/components/text';
import {Beans} from '@scion/toolkit/bean-manager';
import {APP_IDENTITY, ConnectOptions, ContextService, FocusMonitor, IntentClient, ManifestService, MessageClient, ObservableDecorator, OutletRouter, PlatformPropertyService, PreferredSizeService} from '@scion/microfrontend-platform';
import {NgZoneObservableDecorator} from './ng-zone-observable-decorator';
import {map, Observable} from 'rxjs';
import {toObservable} from '@angular/core/rxjs-interop';
import {ɵcreateDestroyableInjector} from '@scion/components/common';
import {provideWorkbenchMenuAdapter} from './menu/workbench-client-angular-menu-adapter';

/**
 * Enables an Angular micro application to interact with the SCION Workbench and other micro applications.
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
 * The application can browse capabilities using {@link ManifestService}.
 *
 * Refer to the [Developer Guide](https://microfrontend-platform-developer-guide.scion.vercel.app) of the SCION Microfrontend Platform for more information.
 *
 * @example - Open a view
 * ```ts
 * import {inject} from '@angular/core';
 * import {WorkbenchRouter} from '@scion/workbench-client';
 *
 * inject(WorkbenchRouter).navigate({entity: 'Product'}, {params: {id: '123'}});
 * ```
 *
 * @example - Open a dialog
 * ```ts
 * import {WorkbenchDialogService} from '@scion/workbench-client';
 * import {inject} from '@angular/core';
 *
 * inject(WorkbenchDialogService).open({entity: 'Product'}, {params: {id: '123'}});
 * ```
 *
 * @example - Interact with the current view
 * ```ts
 * import {WorkbenchView} from '@scion/workbench-client';
 * import {inject} from '@angular/core';
 *
 * inject(WorkbenchView).markDirty(true);
 * ```
 *
 * The connection to the workbench is established in an Angular app initializer. The application can register initializers to hook into client startup.
 *
 * @example - Register an initializer
 * ```ts
 * import {bootstrapApplication} from '@angular/platform-browser';
 * import {provideAppInitializer} from '@angular/core';
 * import {provideWorkbenchClient} from '@scion/workbench-client-angular';
 *
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideWorkbenchClient('APP_SYMBOLIC_NAME'),
 *     provideAppInitializer(() => Beans.registerInitializer(async () => ...)),
 *   ],
 * });
 * ```
 *
 * To provide texts to the SCION Workbench and other micro applications, register a text provider using the {@link provideTextProvider} function.
 *
 * @example - Register a text provider
 * ```ts
 * import {provideWorkbenchClient} from '@scion/workbench-client-angular';
 * import {provideTextProvider} from '@scion/components/text';
 * import {bootstrapApplication} from '@angular/platform-browser';
 * import {inject} from '@angular/core';
 *
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideWorkbenchClient('APP_SYMBOLIC_NAME'),
 *     provideTextProvider((key, params) => {
 *       return inject(TranslateService).translate(key, params); // The `TranslateService` is illustrative and not part of the Workbench API.
 *     }),
 *   ],
 * });
 * ```
 *
 * @param symbolicName - Specifies the symbolic name of the application as registered in the workbench host application.
 * @param options - Controls how to connect to the SCION Workbench.
 */
export function provideWorkbenchClient(symbolicName: string, options?: ConnectOptions): EnvironmentProviders {
  return makeEnvironmentProviders([
    // Connect to the SCION Workbench.
    provideAppInitializer(() => connectToWorkbenchFn(symbolicName, options)),

    // Render menu popovers in the workbench host application and enable federation of menu items contributed by different micro apps.
    provideWorkbenchMenuAdapter(),

    // Provide beans for dependency injection.
    {provide: APP_SYMBOLIC_NAME, useFactory: () => Beans.get(APP_IDENTITY)},
    {provide: MessageClient, useFactory: () => Beans.get(MessageClient)},
    {provide: IntentClient, useFactory: () => Beans.get(IntentClient)},
    {provide: OutletRouter, useFactory: () => Beans.get(OutletRouter)},
    {provide: ContextService, useFactory: () => Beans.get(ContextService)},
    {provide: ManifestService, useFactory: () => Beans.get(ManifestService)},
    {provide: FocusMonitor, useFactory: () => Beans.get(FocusMonitor)},
    {provide: PlatformPropertyService, useFactory: () => Beans.get(PlatformPropertyService)},
    {provide: PreferredSizeService, useFactory: () => Beans.get(PreferredSizeService)},
    {provide: WorkbenchRouter, useFactory: () => Beans.get(WorkbenchRouter)},
    {provide: WorkbenchDialogService, useFactory: () => Beans.get(WorkbenchDialogService)},
    {provide: WorkbenchMessageBoxService, useFactory: () => Beans.get(WorkbenchMessageBoxService)},
    {provide: WorkbenchPopupService, useFactory: () => Beans.get(WorkbenchPopupService)},
    {provide: WorkbenchNotificationService, useFactory: () => Beans.get(WorkbenchNotificationService)},
    {provide: WorkbenchTextService, useFactory: () => Beans.get(WorkbenchTextService)},
    {provide: WorkbenchPart, useFactory: () => Beans.opt(WorkbenchPart)},
    {provide: WorkbenchView, useFactory: () => Beans.opt(WorkbenchView)},
    {provide: WorkbenchDialog, useFactory: () => Beans.opt(WorkbenchDialog)},
    {provide: WorkbenchMessageBox, useFactory: () => Beans.opt(WorkbenchMessageBox)},
    {provide: WorkbenchPopup, useFactory: () => Beans.opt(WorkbenchPopup)},
    {provide: WorkbenchNotification, useFactory: () => Beans.opt(WorkbenchNotification)},
    {provide: WorkbenchThemeMonitor, useFactory: () => Beans.get(WorkbenchThemeMonitor)},
    {provide: WorkbenchMenuService, useFactory: () => Beans.get(WorkbenchMenuService)},
    {provide: ɵWorkbenchMenuService, useFactory: () => Beans.get(ɵWorkbenchMenuService)},
  ]);
}

async function connectToWorkbenchFn(symbolicName: string, connectOptions?: ConnectOptions): Promise<void> {
  const zone = inject(NgZone);
  const textProvider = applicationTextProvider();

  // Wait a microtask for other app initializers to start executing before connecting to the workbench, also if provided
  // after `provideWorkbenchClient()`, enabling the registration of platform initializers after `provideWorkbenchClient()`.
  //
  // Example:
  // ```ts
  // bootstrapApplication(AppComponent, {
  //   providers: [
  //     provideWorkbenchClient('APP_SYMBOLIC_NAME'),
  //     provideAppInitializer(() => Beans.registerInitializer(async () => ...)),
  //   ],
  // });
  // ```
  await Promise.resolve();

  // Register zone decorator only for zone-based applications.
  if ('Zone' in window) {
    Beans.register(ObservableDecorator, {useValue: new NgZoneObservableDecorator(zone)});
  }

  await zone.runOutsideAngular(() => WorkbenchClient.connect(symbolicName, {...connectOptions, textProvider}));
}

/**
 * Provides texts of this application to the SCION Workbench and other micro applications.
 */
function applicationTextProvider(): WorkbenchTextProviderFn {
  const rootInjector = inject(Injector);

  return (key: string, params: {[name: string]: string}): MaybeObservable<string | undefined> => {
    // Delegate to text provider registered in @scion/components.
    // Use a wrapper observable to bind `text()` to the lifecycle of the subscription.
    return new Observable(observer => {
      const injector = ɵcreateDestroyableInjector({parent: rootInjector});

      toObservable(text(`%${key}`, {params, injector}), {injector})
        .pipe(map(text => text !== '' && text !== `%${key}` ? text : undefined)) // emit `undefined` if not found the text
        .subscribe(observer);

      return () => injector.destroy();
    });
  };
}

/**
 * Enables injection of the application's symbolic name.
 */
export const APP_SYMBOLIC_NAME = new InjectionToken<string>('APP_SYMBOLIC_NAME');
