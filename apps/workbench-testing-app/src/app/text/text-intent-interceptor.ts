/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {Handler, IntentInterceptor, IntentMessage, MessageClient, MessageHeaders, ResponseStatusCodes} from '@scion/microfrontend-platform';
import {EnvironmentProviders, makeEnvironmentProviders} from '@angular/core';
import {MicrofrontendPlatformStartupPhase, provideMicrofrontendPlatformInitializer} from '@scion/workbench';
import {Beans} from '@scion/toolkit/bean-manager';
import {WorkbenchCapabilities} from '@scion/workbench-client';
import {Maps} from '@scion/toolkit/util';
import {take} from 'rxjs/operators';

/**
 * Intercepts {@link WorkbenchCapabilities.TextProvider} intents to simulate request failure or completion
 * based on passed text interpolation parameters.
 *
 * Supported parameters:
 * - `options.error`: Rejects the request.
 * - `options.complete`: Terminates the request after the first response.
 *
 * Used in `text-provider.e2e-spec.ts` to control request failure and completion.
 */
class TextIntentIntentInterceptor implements IntentInterceptor {

  public async intercept(intent: IntentMessage, next: Handler<IntentMessage>): Promise<void> {
    if (intent.intent.type === WorkbenchCapabilities.TextProvider) {
      await this.interceptTextIntent(intent, next);
    }
    else {
      await next.handle(intent);
    }
  }

  private interceptTextIntent(intent: IntentMessage, next: Handler<IntentMessage>): Promise<void> | void {
    const intentParams = intent.intent.params!;
    const replyTo = intent.headers.get(MessageHeaders.ReplyTo) as string;
    const textKey = intentParams.get('key');
    const textParams = Maps.coerce((intentParams.get('params') ?? {}) as Record<string, unknown>);
    const translatable = [...textParams].reduce((translatable, [name, value]) => `${translatable};${name}=${value}`, `%${textKey}`);

    console.debug(`[TextProvider][${intent.capability.metadata?.appSymbolicName}] Requesting text: ${translatable}`);

    // Reject request if 'options.error' is set.
    if (textParams.has('options.error')) {
      throw Error('TEXT_PROVIDER_ERROR');
    }

    // Terminate request after the first response if 'options.complete' is set.
    if (textParams.has('options.complete')) {
      Beans.get(MessageClient).observe$(replyTo)
        .pipe(take(1))
        .subscribe(() => void Beans.get(MessageClient).publish(replyTo, undefined, {
          headers: new Map().set(MessageHeaders.Status, ResponseStatusCodes.TERMINAL),
        }));
    }

    return next.handle(intent);
  }
}

/**
 * Intercepts {@link WorkbenchCapabilities.TextProvider} intents to simulate request failure or completion.
 */
export function provideTextIntentInterceptor(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMicrofrontendPlatformInitializer(() => {
      Beans.register(IntentInterceptor, {useClass: TextIntentIntentInterceptor, multi: true});
    }, {phase: MicrofrontendPlatformStartupPhase.PreStartup}),
  ]);
}
