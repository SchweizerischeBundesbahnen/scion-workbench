import {map, MonoTypeOperatorFunction} from 'rxjs';
import {ACTIVATION_CONTEXT, APP_IDENTITY, ContextService, MessageClient, MicrofrontendPlatformClient} from '@scion/microfrontend-platform';
import {computed, EnvironmentProviders, inject, makeEnvironmentProviders, provideAppInitializer} from '@angular/core';
import {SESSION_STORAGE} from '../session.storage';
import {take} from 'rxjs/operators';
import {Beans} from '@scion/toolkit/bean-manager';
import {toSignal} from '@angular/core/rxjs-interop';
import {provideTextProvider} from '@scion/components/text';

/**
 * Provides texts from session storage.
 *
 * Storage key: `textprovider.texts.<KEY>`
 *
 * Used in `text-provider.e2e-spec.ts` to control texts of the client app.
 */
export function provideTextFromStorage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideTextProvider((key, params) => {
      const text = toSignal(inject(SESSION_STORAGE).observe$<string | undefined>(`textprovider.texts.${key}`).pipe(substituteParams(params)));
      return computed(() => text() ?? '');
    }),
  ]);
}

/**
 * Registers a message listener that replies with values from session storage.
 *
 * Request topic: `textprovider/<APP_SYMBOLIC_NAME>/values/:id`
 * Replies with the value associated with key `textprovider.values.<KEY>` from session storage.
 *
 * Used in `text-provider.e2e-spec.ts` to control resolved values in texts of the client app.
 */
export function provideValueFromStorage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideAppInitializer(() => {
      const sessionStorage = inject(SESSION_STORAGE);

      Beans.registerInitializer(async () => {
        // Install only if connected to the host.
        if (!await MicrofrontendPlatformClient.isConnected()) {
          return;
        }

        // Install only if running in the context of an activator.
        if (!await Beans.get(ContextService).isPresent(ACTIVATION_CONTEXT)) {
          return;
        }

        const appSymbolicName = Beans.get(APP_IDENTITY);

        // Register message listener that replies with values from session storage.
        Beans.get(MessageClient).onMessage(`textprovider/${appSymbolicName}/values/:id`, request => {
          const id = request.params!.get('id');
          console.debug(`[TextProvider][${appSymbolicName}] Requesting value: ${id}`);
          return sessionStorage.observe$<string | undefined>(`textprovider.values.${id}`);
        });

        // Register message listener that replies with values from session storage, completing requests after responding.
        Beans.get(MessageClient).onMessage(`textprovider/${appSymbolicName}/values/:id/complete`, request => {
          const id = request.params!.get('id');
          console.debug(`[TextProvider][${appSymbolicName}] Requesting value: ${id}`);
          return sessionStorage.observe$<string | undefined>(`textprovider.values.${id}`).pipe(take(1));
        });

        // Register message listener that errors.
        Beans.get(MessageClient).onMessage(`textprovider/${appSymbolicName}/values/:id/error`, request => {
          const id = request.params!.get('id');
          console.debug(`[TextProvider][${appSymbolicName}] Requesting value: ${id}`);
          throw Error('TEXT_PROVIDER_ERROR');
        });
      });
    }),
  ]);
}

function substituteParams(params: {[name: string]: string}): MonoTypeOperatorFunction<string | undefined> {
  return map(text => text?.replace(/{{(?<param>[^}]+)}}/g, (match: string, param: string) => params[param] ?? match));
}
