/*
 * Copyright (c) 2018-2024 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {EnvironmentProviders, inject, makeEnvironmentProviders, provideEnvironmentInitializer} from '@angular/core';
import {WorkbenchService} from './workbench.service';
import {WorkbenchUrlObserver} from './routing/workbench-url-observer.service';
import {WorkbenchConfig} from './workbench-config';
import {WorkbenchViewContextMenuService} from './part/view-context-menu/workbench-view-context-menu.service';
import {ViewMoveHandler} from './view/view-move-handler.service';
import {provideWorkbenchMicrofrontendSupport} from './microfrontend-platform/workbench-microfrontend-support';
import {provideLogging} from './logging';
import {provideWorkbenchInitializer, WorkbenchStartupPhase} from './startup/workbench-initializer';
import {WorkbenchPerspectiveService} from './perspective/workbench-perspective.service';
import {DefaultWorkbenchStorage, WorkbenchStorage} from './storage/workbench-storage';
import {provideLocationPatch} from './routing/ɵlocation';
import {WorkbenchThemeSwitcher} from './theme/workbench-theme-switcher.service';
import {ViewTabDragImageRenderer} from './view-dnd/view-tab-drag-image-renderer.service';
import {provideIconProvider} from '@scion/components/icon';
import {provideWorkbenchViewContext} from './view/workbench-view-context.provider';
import {provideWorkbenchPartContext} from './part/workbench-part-context.provider';
import {provideWorkbenchDialogContext} from './dialog/workbench-dialog-context.provider';
import {provideWorkbenchPopupContext} from './popup/workbench-popup-context.provider';
import {provideWorkbenchNotificationContext} from './notification/workbench-notification-context.provider';
import {provideWorkbenchTypeReferences} from './workbench-type-references.provider';
import {workbenchTextProvider} from './text/workbench-text-provider';
import {provideTextProvider, ɵSCI_TEXT_PROVIDER_AFTER} from '@scion/components/text';

/**
 * Enables and configures the SCION Workbench, returning a set of dependency-injection providers to be registered in Angular.
 *
 * SCION Workbench enables the creation of Angular web applications that require a flexible layout to display content side-by-side
 * or stacked, all personalizable by the user via drag & drop. This type of layout is ideal for applications with non-linear workflows,
 * enabling users to work on content in parallel.
 *
 * An application can have multiple layouts, called perspectives. A perspective defines an arrangement of parts and views.
 * Parts can be docked to the side or positioned relative to each other. Views are stacked in parts and can be dragged to other parts.
 * Content can be displayed in both parts and views.
 *
 * Users can personalize the layout of a perspective and switch between perspectives. The workbench remembers the layout of a perspective,
 * restoring it the next time it is activated.
 *
 * A perspective typically has a main area part and parts docked to the side, providing navigation and context-sensitive assistance to support
 * the user's workflow. Initially empty or displaying a welcome page, the main area is where the workbench opens views by default. Users can split
 * the main area (or any other part) by dragging views side-by-side, vertically and horizontally, even across windows.
 *
 * Unlike any other part, the main area is shared between perspectives, and its layout is not reset when resetting perspectives. Having a main area and
 * multiple perspectives is optional.
 *
 * ### Usage
 * ```ts
 * import {MAIN_AREA, provideWorkbench, WorkbenchLayoutFactory} from '@scion/workbench';
 * import {provideRouter} from '@angular/router';
 * import {provideAnimations} from '@angular/platform-browser/animations';
 * import {bootstrapApplication} from '@angular/platform-browser';
 *
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideWorkbench({
 *       layout: (factory: WorkbenchLayoutFactory) => factory
 *         .addPart(MAIN_AREA)
 *         .addPart('todos', {dockTo: 'left-top'}, {label: 'Todos', icon: 'checklist'})
 *         .navigatePart(MAIN_AREA, ['overview'])
 *         .navigatePart('todos', ['todos'])
 *         .activatePart('todos'),
 *     }),
 *     provideRouter([
 *       {path: 'overview', loadComponent: () => import('./overview/overview.component')},
 *       {path: 'todos', loadComponent: () => import('./todos/todos.component')},
 *     ]),
 *     provideAnimations(),
 *   ],
 * });
 * ```
 *
 * ### Texts and Localization
 * Text providers are used to provide texts to the SCION Workbench. A text provider is a function that returns the text for a translation key.
 *
 * A text provider can be registered using the {@link provideTextProvider} function.
 *
 * ```ts
 * import {bootstrapApplication} from '@angular/platform-browser';
 * import {provideWorkbench} from '@scion/workbench';
 * import {provideTextProvider} from '@scion/components/text';
 *
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideWorkbench(),
 *     provideTextProvider((key, params) => {
 *       return inject(TranslateService).translate(key, params); // The `TranslateService` is illustrative.
 *     }),
 *   ],
 * });
 * ```
 *
 * Multiple text providers can be registered. Providers are called in registration order. Returning `undefined` delegates to the next provider.
 *
 * The SCION Workbench uses the following built-in texts:
 * - scion:workbench:clear.tooltip
 * - scion:workbench:close.action
 * - scion:workbench:close_all_tabs.action
 * - scion:workbench:close_other_tabs.action
 * - scion:workbench:close_tab.action
 * - scion:workbench:close_tab.tooltip
 * - scion:workbench:close_tabs_to_the_left.action
 * - scion:workbench:close_tabs_to_the_right.action
 * - scion:workbench:close.tooltip
 * - scion:workbench:dev_mode_only_hint.tooltip
 * - scion:workbench:minimize.tooltip
 * - scion:workbench:move_tab_down.action
 * - scion:workbench:move_tab_to_new_window.action
 * - scion:workbench:move_tab_to_the_left.action
 * - scion:workbench:move_tab_to_the_right.action
 * - scion:workbench:move_tab_up.action
 * - scion:workbench:no_views_found.message
 * - scion:workbench:null_content.message
 * - scion:workbench:null_view_developer_hint.message
 * - scion:workbench:ok.action
 * - scion:workbench:page_not_found.message
 * - scion:workbench:page_not_found.title
 * - scion:workbench:page_not_found_developer_hint.message
 * - scion:workbench:page_not_found_part.message
 * - scion:workbench:page_not_found_view.message
 * - scion:workbench:reset_perspective.action
 * - scion:workbench:show_open_tabs.tooltip
 *
 * Further Reading: The SCION Workbench uses the text mechanism of `@scion/components`. Refer to https://github.com/SchweizerischeBundesbahnen/scion-toolkit/blob/master/docs/site/scion-localization.md
 * for more information about text providers and related APIs.
 *
 * ### Icons
 * Icon providers are used to provide icons to the SCION Workbench. An icon provider is a function that returns a component for an icon. The component renders the icon.
 *
 * An icon provider can be registered using the {@link provideIconProvider} function.
 *
 * ```ts
 * import {bootstrapApplication} from '@angular/platform-browser';
 * import {inputBinding} from '@angular/core';
 * import {provideWorkbench} from '@scion/workbench';
 * import {provideIconProvider} from '@scion/components/icon';
 *
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideWorkbench(),
 *     provideIconProvider(icon => {
 *       if (icon.startsWith('scion:')) {
 *         return undefined;
 *       }
 *
 *       return {
 *         component: YourIconComponent, // `YourIconComponent` is illustrative
 *         bindings: [inputBinding('icon', () => icon)], // pass inputs to the icon component
 *       };
 *     }),
 *   ],
 * });
 * ```
 *
 * Multiple icon providers can be registered. Providers are called in registration order. Returning `undefined` delegates to the next provider.
 *
 * Further Reading: The SCION Workbench uses the icon mechanism of `@scion/components`. Refer to https://github.com/SchweizerischeBundesbahnen/scion-toolkit/blob/master/docs/site/scion-icons.md
 * for more information about icon providers, self-hosting workbench icons, and related APIs.
 *
 * #### Material Icons
 * If no icon provider provides an icon, SCION interprets the icon as a Material icon font ligature.
 *
 * Refer to https://fonts.google.com/icons for available Material icons and https://developers.google.com/fonts/docs/material_symbols#use_in_web for instructions on including the Material icon font.
 *
 * Example of including the Material icon font in `src/styles.scss`:
 * ```scss
 * @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL@20..24,400,0&display=block');
 * ```
 *
 * #### SCION Icons
 * SCION requires the SCION icon font, which can be loaded from the CDN by importing `scion-icon-font.css` in `src/styles.scss`:
 *
 * ```scss
 * @import url('https://cdn.jsdelivr.net/npm/@scion/icons/scion-icon-font.css');
 * ```
 *
 * SCION icon ligatures start with the `scion:` prefix and can be replaced using an icon provider. Refer to https://icons.scion.vercel.app for available SCION icons.
 *
 *
 * ### Startup
 * The SCION Workbench starts automatically when the `<wb-workbench>` component is added to the DOM. Alternatively, the workbench can be
 * started manually using the {@link WorkbenchLauncher}, such as in an app initializer or a route guard.
 *
 * Example of starting the workbench in an app initializer:
 *
 * ```ts
 * import {provideWorkbench, WorkbenchLauncher} from '@scion/workbench';
 * import {bootstrapApplication} from '@angular/platform-browser';
 * import {inject, provideAppInitializer} from '@angular/core';
 *
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideWorkbench(),
 *     provideAppInitializer(() => inject(WorkbenchLauncher).launch())
 *   ]
 * });
 * ```
 *
 * Starting the workbench in an app initializer will block Angular's app startup until the workbench is ready.
 *
 * ### Startup Hooks
 * The application can hook into the startup process of the SCION Workbench by providing one or more initializers to the `provideWorkbenchInitializer()` function.
 * Initializers execute at defined points during startup, enabling the application's controlled initialization.
 *
 * ```ts
 * import {provideWorkbench, provideWorkbenchInitializer} from '@scion/workbench';
 * import {bootstrapApplication} from '@angular/platform-browser';
 * import {inject} from '@angular/core';
 *
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideWorkbench(),
 *     provideWorkbenchInitializer(() => inject(SomeService).init()),
 *   ],
 * });
 * ```
 */
export function provideWorkbench(config?: WorkbenchConfig): EnvironmentProviders {
  config ??= {};

  return makeEnvironmentProviders([
    {
      provide: WorkbenchConfig,
      useValue: config,
    },
    {
      provide: WorkbenchStorage,
      useClass: config.storage ?? DefaultWorkbenchStorage,
    },
    provideWorkbenchInitializer(() => void inject(WorkbenchThemeSwitcher), {phase: WorkbenchStartupPhase.PreStartup}),
    provideWorkbenchInitializer(() => inject(WorkbenchViewContextMenuService).registerBuiltInMenuItems()),
    provideWorkbenchInitializer(() => void inject(ViewMoveHandler)),
    provideWorkbenchInitializer(() => void inject(ViewTabDragImageRenderer)),
    provideWorkbenchInitializer(() => inject(WorkbenchPerspectiveService).init(), {phase: WorkbenchStartupPhase.PostStartup}),
    provideEnvironmentInitializer(() => inject(WorkbenchUrlObserver)),
    provideEnvironmentInitializer(() => rejectIfNotRootEnvironment()),
    provideLogging(config),
    provideLocationPatch(),
    provideIconProvider(config.iconProvider),
    provideTextProvider(config.textProvider),
    {
      provide: ɵSCI_TEXT_PROVIDER_AFTER,
      useValue: workbenchTextProvider,
      multi: true,
    },
    provideWorkbenchTypeReferences(),
    provideWorkbenchPartContext(),
    provideWorkbenchViewContext(),
    provideWorkbenchDialogContext(),
    provideWorkbenchPopupContext(),
    provideWorkbenchNotificationContext(),
    provideWorkbenchMicrofrontendSupport(config),
  ]);
}

function rejectIfNotRootEnvironment(): string {
  if (inject(WorkbenchService, {optional: true, skipSelf: true})) {
    throw Error('[ProvideWorkbenchError] SCION Workbench must be provided in root environment.');
  }
  return 'root';
}
