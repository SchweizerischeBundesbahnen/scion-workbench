/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {ACTIVATION_CONTEXT, ActivationContext, APP_IDENTITY, ContextService, ManifestService, MessageClient, MicrofrontendPlatformClient} from '@scion/microfrontend-platform';
import {EnvironmentProviders, makeEnvironmentProviders, provideAppInitializer} from '@angular/core';
import {Beans} from '@scion/toolkit/bean-manager';
import {WorkbenchCapabilities} from '@scion/workbench-client';

/**
 * Registers a message listener to register/unregister `WorkbenchTextProviderCapability`.
 *
 * Register topic:   `textprovider/<APP_SYMBOLIC_NAME>/register`
 * Unregister topic: `textprovider/<APP_SYMBOLIC_NAME>/unregister`
 *
 * Used in `text-provider.e2e-spec.ts` to simulate a delayed `WorkbenchTextProviderCapability`.
 */
export function provideTextProviderCapabilityInstaller(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideAppInitializer(() => Beans.registerInitializer(async () => {
      // Install only if connected to the host.
      if (!await MicrofrontendPlatformClient.isConnected()) {
        return;
      }

      // Install only if an activator.
      if (!await isActivator()) {
        return;
      }

      const appSymbolicName = Beans.get<string>(APP_IDENTITY);

      // Register message handler to register `WorkbenchTextProviderCapability`.
      Beans.get(MessageClient).onMessage(`textprovider/${appSymbolicName}/register`, () => {
        void Beans.get(ManifestService).registerCapability({
          type: WorkbenchCapabilities.TextProvider,
          qualifier: {provider: appSymbolicName},
          private: false,
          params: [
            {name: 'key', required: true},
            {name: 'params', required: false},
          ],
        });
      });

      // Register message handler to unregister `WorkbenchTextProviderCapability`.
      Beans.get(MessageClient).onMessage(`textprovider/${appSymbolicName}/unregister`, () => {
        void Beans.get(ManifestService).unregisterCapabilities({type: WorkbenchCapabilities.TextProvider, appSymbolicName});
      });
    })),
  ]);
}

/**
 * Tests if running in the context of an activator.
 */
async function isActivator(): Promise<boolean> {
  return (await Beans.get(ContextService).lookup<ActivationContext>(ACTIVATION_CONTEXT))?.primary ?? false;
}
