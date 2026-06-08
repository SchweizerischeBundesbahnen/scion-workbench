/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {SciMenuAdapter, SciMenubarContributionLocation, SciMenubarFactoryFn, SciMenuContributionLocation, SciMenuContributionLocationLike, SciMenuContributionOptions, SciMenuFactoryFn, SciMenuFactoryFnLike, SciMenuFilterConfig, SciMenuItemLike, SciMenuOptions, SciMenuOrigin, SciMenuRef, SciToolbarContributionLocation, SciToolbarFactoryFn, ɵinjectMenuInjectionContextProviders} from '@scion/components/menu';
import {Disposable, RequireOne} from '@scion/toolkit/types';
import {assertNotInReactiveContext, effect, ElementRef, EnvironmentProviders, inject, Injector, linkedSignal, makeEnvironmentProviders, runInInjectionContext, signal, Signal, untracked} from '@angular/core';
import {WorkbenchMenubarFactory, WorkbenchMenuFactory, WorkbenchMenuFilterConfig, WorkbenchMenuOrigin, WorkbenchToolbarFactory, ɵWorkbenchMenuService} from '@scion/workbench-client';
import {coerceElement} from '@angular/cdk/coercion';
import {WorkbenchClientMenuFactoryDelegate} from './workbench-client-menu-factory-delegate';
import {WorkbenchClientToolbarFactoryDelegate} from './workbench-client-toolbar-factory-delegate';
import {SciMenuItems} from './workbench-client-menu-transform';
import {toLazyObservable, ɵassertInInjectionContext, ɵcreateDestroyableInjector} from '@scion/components/common';
import {map} from 'rxjs/operators';
import {WorkbenchClientMenubarFactoryDelegate} from './workbench-client-menubar-factory-delegate';

/**
 * Delegates menu contribution to `@scion/workbench`, enabling rendering of menu popover in the workbench host application and federation of menu items contributed by different micro apps.
 */
export class WorkbenchClientAngularMenuAdapter implements SciMenuAdapter {

  private readonly _workbenchMenuService = inject(ɵWorkbenchMenuService);
  private readonly _injector = inject(Injector);

  /** @inheritDoc */
  public contributeMenu(location: SciMenuContributionLocationLike, factoryFn: SciMenuFactoryFnLike, options: SciMenuContributionOptions): Disposable {
    // Delegate to `WorkbenchMenuService.contributeMenu` of `@scion/workbench-client`.
    switch (parseMenuLocationType(location.location)) {
      case 'menu': {
        return this._workbenchMenuService.contributeMenu(location as SciMenuContributionLocation, (menu, context) => {
          const menuFactoryFn = factoryFn as SciMenuFactoryFn;
          const menuEnvironmentInjectionContextProviders = ɵinjectMenuInjectionContextProviders(context, {injector: this._injector});
          const menuEnvironmentInjectionContext = ɵcreateDestroyableInjector({parent: this._injector, providers: menuEnvironmentInjectionContextProviders});

          runInInjectionContext(menuEnvironmentInjectionContext, () => tracked(() => menuFactoryFn(new WorkbenchClientMenuFactoryDelegate(menu), context), menu));
        }, {requiredContext: options.requiredContext, metadata: options.metadata, contributionInstant: options.contributionInstant});
      }
      case 'toolbar': {
        return this._workbenchMenuService.contributeMenu(location as SciToolbarContributionLocation, (toolbar, context) => {
          const toolbarFactoryFn = factoryFn as SciToolbarFactoryFn;
          const menuEnvironmentInjectionContextProviders = ɵinjectMenuInjectionContextProviders(context, {injector: this._injector});
          const menuEnvironmentInjectionContext = ɵcreateDestroyableInjector({parent: this._injector, providers: menuEnvironmentInjectionContextProviders});

          runInInjectionContext(menuEnvironmentInjectionContext, () => tracked(() => toolbarFactoryFn(new WorkbenchClientToolbarFactoryDelegate(toolbar), context), toolbar));
        }, {requiredContext: options.requiredContext, metadata: options.metadata, contributionInstant: options.contributionInstant});
      }
      case 'menubar': {
        return this._workbenchMenuService.contributeMenu(location as SciMenubarContributionLocation, (menubar, context) => {
          const menubarFactoryFn = factoryFn as SciMenubarFactoryFn;
          const menuEnvironmentInjectionContextProviders = ɵinjectMenuInjectionContextProviders(context, {injector: this._injector});
          const menuEnvironmentInjectionContext = ɵcreateDestroyableInjector({parent: this._injector, providers: menuEnvironmentInjectionContextProviders});

          runInInjectionContext(menuEnvironmentInjectionContext, () => tracked(() => menubarFactoryFn(new WorkbenchClientMenubarFactoryDelegate(menubar), context), menubar));
        }, {requiredContext: options.requiredContext, metadata: options.metadata, contributionInstant: options.contributionInstant});
      }
    }

    /**
     * Runs given function in a reactive context.
     */
    function tracked(fn: () => void, factory: WorkbenchMenuFactory | WorkbenchToolbarFactory | WorkbenchMenubarFactory): void {
      const injector = ɵcreateDestroyableInjector({parent: inject(Injector)});

      // The menu factory function must be called synchronously. Since an effect runs asynchronously, we wrap the function call in a signal that we invoke immediately.
      // We then pass the signal to an effect to track changes. When tracked dependencies change, we only invalidate the menu, causing the re-creating of the menu.
      const executeFn = linkedSignal({
        source: () => undefined,
        computation: (_source, previous) => {
          // Create the menu if called for the first time.
          if (!previous) {
            console.warn('>>> [ClientAngularAdapter] instantiate menu factory', location);
            fn();
          }
          else {
            // If 'previous' is set, this is a reactive update, not the initial call.
            untracked(() => factory.invalidate());
          }
        },
      });

      // Execute immediately for synchronous menu creation.
      executeFn();

      // Bind signal to a reactive context.
      effect(() => executeFn(), {injector});
      factory.onCleanup(() => {
        console.warn('>>> [ClientAngularAdapter] destroy (previous) menu instance (onCleanup)', location);
        injector.destroy();
      });
    }
  }

  /** @inheritDoc */
  public menuItems(location: Signal<`menu:${string}` | `toolbar:${string}` | `menubar:${string}`>, context: Signal<Map<string, unknown>>, options: {injector?: Injector; metadata?: {[key: string]: unknown}}): Signal<SciMenuItemLike[]> {
    assertNotInReactiveContext(this.menuItems, 'Call menuItems() in a non-reactive (non-tracking) context. Each invocation creates a new subscription, asynchronously setting the signal\'s value, leading to an infinite loop if called in a reactive context.');
    if (!options.injector) {
      ɵassertInInjectionContext(this.menuItems, 'Call menuItems() in an injection context, as it allocates resources that are not released until the injection context is destroyed.');
    }
    const injector = options.injector ?? inject(Injector);
    const menuContributions = signal<SciMenuItemLike[]>([]);

    effect(onCleanup => {
      const tracked = {location: location(), context: context()};

      untracked(() => {
        const subscription = this._workbenchMenuService.menuItems$(tracked.location, tracked.context)
          .pipe(map(menuItemProxies => SciMenuItems.fromWorkbenchMenuItemProxies(menuItemProxies, {injector: this._injector})))
          .subscribe(menuItems => menuContributions.set(menuItems));
        onCleanup(() => subscription.unsubscribe());
      });
    }, {injector});

    return menuContributions;
  }

  /** @inheritDoc */
  public openMenu(menuLike: `menu:${string}` | SciMenuItemLike[], options: SciMenuOptions): SciMenuRef {
    const menu = Array.isArray(menuLike) ? SciMenuItems.toWorkbenchMenuItems(menuLike, {injector: this._injector}) : menuLike;
    const filter = coerceFilterConfig(options.filter);
    const menuRef = this._workbenchMenuService.open(menu, {
      anchor: coerceAnchor(options.anchor),
      align: options.align,
      width: options.width,
      minWidth: options.minWidth,
      maxWidth: options.maxWidth,
      maxHeight: options.maxHeight,
      filter: filter && {
        placeholder: toLazyObservable(filter.placeholder, {injector: this._injector}),
        notFoundMessage: toLazyObservable(filter.notFoundMessage, {injector: this._injector}),
        focus: filter.focus,
      } as RequireOne<WorkbenchMenuFilterConfig> | undefined,
      cssClass: options.cssClass,
      attributes: options.attributes,
      context: options.context ?? new Map(),
      metadata: (options as unknown as Record<string, unknown>)['metadata'] as {[key: string]: unknown}, // TODO [dwie] Remove once removed @internal in @scion/components/menu
    });

    return {
      close: () => menuRef.close(),
      onClose: onClose => menuRef.onClose(onClose),
    };
  }

  /** @inheritDoc */
  public closeMenus(): void {
    this._workbenchMenuService.closeAll();
  }
}

function coerceAnchor(anchor: HTMLElement | ElementRef<HTMLElement> | SciMenuOrigin | MouseEvent): HTMLElement | WorkbenchMenuOrigin | MouseEvent {
  if (anchor instanceof ElementRef) {
    return coerceElement(anchor);
  }
  return anchor;
}

function coerceFilterConfig(filter: SciMenuOptions['filter'] | undefined): SciMenuFilterConfig | undefined {
  if (typeof filter === 'object') {
    return {
      placeholder: filter.placeholder,
      notFoundMessage: filter.notFoundMessage,
      focus: filter.focus,
    };
  }
  return filter === true ? {} : undefined;
}

/**
 * Parses the type of given location. One of `menu`, `toolbar`,`menubar`.
 */
function parseMenuLocationType(location: `menu:${string}` | `toolbar:${string}` | `menubar:${string}`): 'menu' | 'toolbar' | 'menubar' {
  const regex = /^(?<type>(menu|toolbar|menubar)):(?<name>.+)$/;
  return regex.exec(location)!.groups!['type'] as 'menu' | 'toolbar' | 'menubar';
}

/**
 * Enables rendering of menu popover in the workbench host application and federation of menu items contributed by different micro apps.
 */
export function provideWorkbenchMenuAdapter(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {provide: SciMenuAdapter, useClass: WorkbenchClientAngularMenuAdapter, multi: true},
  ]);
}
