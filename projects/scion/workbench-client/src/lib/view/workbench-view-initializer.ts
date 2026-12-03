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
import {WorkbenchView} from './workbench-view.model';
import {ɵVIEW_ID_CONTEXT_KEY, ɵWorkbenchView} from './ɵworkbench-view.model';
import {WORKBENCH_ELEMENT} from '../workbench.model';
import {ViewId} from '../workbench.identifiers';

/**
 * Registers {@link WorkbenchView} in the bean manager if in the context of a workbench view.
 *
 * @internal
 */
export class WorkbenchViewInitializer implements Initializer {

  public async init(): Promise<void> {
    const viewId = await MicrofrontendPlatformClient.isConnected() && await Beans.get(ContextService).lookup<ViewId>(ɵVIEW_ID_CONTEXT_KEY);
    if (viewId) {
      // Handles must be registered with `useFactory` to support the bean manager's PreDestroy lifecycle hook.
      Beans.register(WorkbenchView, {useFactory: () => new ɵWorkbenchView(viewId)});
      Beans.register(WORKBENCH_ELEMENT, {useExisting: WorkbenchView});
      // Wait until initialized the view, supporting synchronous access to view properties in microfrontend constructor.
      await Beans.get<ɵWorkbenchView>(WorkbenchView).whenProperties;
    }
  }
}
