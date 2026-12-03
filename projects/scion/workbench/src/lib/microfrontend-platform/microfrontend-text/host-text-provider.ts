/*
 * Copyright (c) 2018-2025 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {EnvironmentProviders, inject, Injector, makeEnvironmentProviders} from '@angular/core';
import {map, Observable} from 'rxjs';
import {provideMicrofrontendPlatformInitializer} from '../microfrontend-platform-initializer';
import {ɵinstallWorkbenchTextProviderCapability} from '@scion/workbench-client';
import {text} from '../../text/text';
import {ɵcreateDestroyableInjector} from '@scion/components/common';
import {toObservable} from '@angular/core/rxjs-interop';

/**
 * Registers a text provider for micro applications to request texts from the host app.
 */
export function provideHostTextProvider(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMicrofrontendPlatformInitializer(() => {
      const rootInjector = inject(Injector);

      return ɵinstallWorkbenchTextProviderCapability((key, params) => {
        const translatable = Object.entries(params).reduce((translatable, [name, value]) => `${translatable};${name}=${encodeSemicolons(value)}`, `%${key}`);

        // Delegate to text provider registered in @scion/components.
        // Use a wrapper observable to bind `text()` to the lifecycle of the subscription.
        return new Observable(observer => {
          const injector = ɵcreateDestroyableInjector({parent: rootInjector});

          toObservable(text(translatable, {injector}), {injector})
            .pipe(map(text => text !== '' && text !== key ? text : undefined)) // emit `undefined` if not found the text
            .subscribe(observer);

          return () => injector.destroy();
        });
      });
    }),
  ]);
}

/**
 * Encodes semicolons (`;`) as `\\;` to prevent interpretation as interpolation parameter separators.
 *
 * @see Translatable
 */
function encodeSemicolons(value: string): string {
  return value.replaceAll(';', '\\;');
}
