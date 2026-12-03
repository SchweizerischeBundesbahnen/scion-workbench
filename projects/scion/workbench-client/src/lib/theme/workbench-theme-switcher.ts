/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {Beans, PreDestroy} from '@scion/toolkit/bean-manager';
import {Subscription} from 'rxjs';
import {finalize} from 'rxjs/operators';
import {WorkbenchThemeMonitor} from './workbench-theme-monitor';

/**
 * Switches the theme when changed in the workbench.
 *
 * @internal
 */
export class WorkbenchThemeSwitcher implements PreDestroy {

  private readonly _subscription: Subscription;

  constructor() {
    const workbenchThemeMonitor = Beans.get(WorkbenchThemeMonitor);
    const documentRoot = document.documentElement;

    this._subscription = workbenchThemeMonitor.theme$
      .pipe(finalize(() => documentRoot.removeAttribute('sci-theme')))
      .subscribe(theme => {
        if (theme) {
          documentRoot.setAttribute('sci-theme', theme.name);
        }
        else {
          documentRoot.removeAttribute('sci-theme');
        }
      });
  }

  public preDestroy(): void {
    this._subscription.unsubscribe();
  }
}
