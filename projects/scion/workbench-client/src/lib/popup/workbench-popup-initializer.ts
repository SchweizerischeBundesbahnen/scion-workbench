/*
 * Copyright (c) 2018-2022 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {Beans, Initializer} from '@scion/toolkit/bean-manager';
import {ContextService, MicrofrontendPlatformClient} from '@scion/microfrontend-platform';
import {WorkbenchPopup} from './workbench-popup.model';
import {ɵPOPUP_CONTEXT, ɵPopupContext} from './workbench-popup-context';
import {ɵWorkbenchPopup} from './ɵworkbench-popup.model';
import {WORKBENCH_ELEMENT} from '../workbench.model';

/**
 * Registers {@link WorkbenchPopup} in the bean manager if in the context of a workbench popup.
 *
 * @internal
 */
export class WorkbenchPopupInitializer implements Initializer {

  public async init(): Promise<void> {
    const popupContext = await MicrofrontendPlatformClient.isConnected() && await Beans.get(ContextService).lookup<ɵPopupContext>(ɵPOPUP_CONTEXT);
    if (popupContext) {
      // Handles must be registered with `useFactory` to support the bean manager's PreDestroy lifecycle hook.
      Beans.register(WorkbenchPopup, {useFactory: () => new ɵWorkbenchPopup(popupContext)});
      Beans.register(WORKBENCH_ELEMENT, {useExisting: WorkbenchPopup});
    }
  }
}
