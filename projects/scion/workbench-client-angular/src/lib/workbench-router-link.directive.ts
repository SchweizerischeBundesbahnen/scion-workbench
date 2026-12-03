/*
 * Copyright (c) 2018-2019 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 *  SPDX-License-Identifier: EPL-2.0
 */

import {Directive, inject, input} from '@angular/core';
import {Qualifier} from '@scion/microfrontend-platform';
import {WorkbenchNavigationExtras, WorkbenchRouter, WorkbenchView} from '@scion/workbench-client';

/**
 * Navigates a workbench view when clicking the host element.
 *
 * Clicking the host element navigates a workbench view to the microfrontend of a view capability matching the specified qualifier.
 * Navigating to a view capability of another application requires an intention.
 *
 * By default, navigates the current view if inside a workbench view context. Pressing CTRL or META (Mac: ⌘, Windows: ⊞) opens the microfrontend in a new view.
 *
 * Set a different `target` in {@link wbRouterLinkExtras} to control which view to navigate:
 * - `auto`:   Navigates existing views that match the qualifier and required params, or opens a new view otherwise. Optional parameters do not affect view resolution.
 * - `blank`:  Opens a new view and navigates it.
 * - `<viewId>`: Navigates the specified view. If already opened, replaces it, or opens a new view otherwise.
 *
 * Usage:
 *
 * ```html
 * <a [wbRouterLink]="{entity: 'product'}" [wbRouterLinkExtras]="{params: {id: '123'}, target: 'auto'}">
 *  Open Product
 * </a>
 * ```
 */
@Directive({
  selector: '[wbRouterLink]',
  host: {
    '(click)': 'onClick($event)',
    'attr.href': '',
  },
})
export class WorkbenchRouterLinkDirective {

  public readonly qualifier = input.required<Qualifier>({alias: 'wbRouterLink'});
  public readonly extras = input({}, {alias: 'wbRouterLinkExtras', transform: (extras: Omit<WorkbenchNavigationExtras, 'close'> | undefined) => extras ?? {}});

  private readonly _workbenchRouter = inject(WorkbenchRouter);
  private readonly _view = inject(WorkbenchView, {optional: true});

  protected onClick(event: PointerEvent): boolean {
    if (event.button !== 0) { // not primary mouse button pressed
      return true;
    }

    const extras = this.computeNavigationExtras(event.ctrlKey, event.metaKey);
    void this._workbenchRouter.navigate(this.qualifier(), extras);
    return false;
  }

  /**
   * Computes navigation extras based on the given extras and this directive's injection context.
   */
  private computeNavigationExtras(ctrlKey: boolean, metaKey: boolean): WorkbenchNavigationExtras {
    const controlPressed = ctrlKey || metaKey;
    const extras = this.extras();

    return {
      ...extras,
      target: controlPressed ? 'blank' : extras.target ?? this._view?.id,
      activate: extras.activate ?? !controlPressed, // by default, the view is not activated if CTRL or META modifier key is pressed (same behavior as for browser links)
      close: false, // do not support closing a view using this directive.
    };
  }
}
