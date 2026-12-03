/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {Beans, Initializer} from '@scion/toolkit/bean-manager';
import {finalize} from 'rxjs/operators';
import {WorkbenchThemeMonitor} from './workbench-theme-monitor';
import {ACTIVATION_CONTEXT, ContextService, MicrofrontendPlatform, MicrofrontendPlatformClient, PlatformState} from '@scion/microfrontend-platform';

/**
 * Switches the theme when changed in the workbench.
 *
 * @internal
 */
export class WorkbenchThemeSwitcher implements Initializer {

  public async init(): Promise<void> {
    if (!await MicrofrontendPlatformClient.isConnected()) {
      return;
    }

    if (await Beans.get(ContextService).isPresent(ACTIVATION_CONTEXT)) {
      return;
    }

    const documentRoot = document.documentElement;
    if (documentRoot.hasAttribute('sci-theme')) {
      return; // manually set theme takes precedence
    }

    const subscription = Beans.get(WorkbenchThemeMonitor).theme$
      .pipe(finalize(() => documentRoot.removeAttribute('sci-theme')))
      .subscribe(theme => {
        if (theme) {
          documentRoot.setAttribute('sci-theme', theme.name);
        }
        else {
          documentRoot.removeAttribute('sci-theme');
        }
      });

    MicrofrontendPlatform.onState(PlatformState.Stopped, () => subscription.unsubscribe());
  }
}
