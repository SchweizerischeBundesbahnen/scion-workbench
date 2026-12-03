/*
 * Copyright (c) 2018-2024 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {Beans, Initializer} from '@scion/toolkit/bean-manager';
import {ContextService, MicrofrontendPlatformClient} from '@scion/microfrontend-platform';
import {ɵDIALOG_CONTEXT, ɵDialogContext} from './ɵworkbench-dialog-context';
import {WorkbenchDialog} from './workbench-dialog.model';
import {ɵWorkbenchDialog} from './ɵworkbench-dialog.model';
import {WORKBENCH_ELEMENT} from '../workbench.model';

/**
 * Registers {@link WorkbenchDialog} in the bean manager if in the context of a workbench dialog.
 *
 * @internal
 */
export class WorkbenchDialogInitializer implements Initializer {

  public async init(): Promise<void> {
    const dialogContext = await MicrofrontendPlatformClient.isConnected() && await Beans.get(ContextService).lookup<ɵDialogContext>(ɵDIALOG_CONTEXT);
    if (dialogContext) {
      // Handles must be registered with `useFactory` to support the bean manager's PreDestroy lifecycle hook.
      Beans.register(WorkbenchDialog, {useFactory: () => new ɵWorkbenchDialog(dialogContext)});
      Beans.register(WORKBENCH_ELEMENT, {useExisting: WorkbenchDialog});
    }
  }
}
