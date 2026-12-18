/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {defineConfig} from 'vitest/config';

// Use local browser installed by postinstall for both IDE and with npm run scripts.
process.env['PLAYWRIGHT_BROWSERS_PATH'] ??= '0';

export default defineConfig({
  test: {
    globals: true,
    restoreMocks: true,
    environment: 'node', // Scan specs in Node so that browser mode (see angular.json) doesn't reuse preParse's transform.
    experimental: {
      // Opt in to cross-file .only without affecting the IDE's exact test-name filters.
      // Note: experimental flag, does not work reliably when re-building tests (https://github.com/angular/angular/issues/72471).
      // https://vitest.dev/config/experimental#experimental-preparse
      preParse: process.env['PRE_PARSE'] === '1',
    },
  },
});
