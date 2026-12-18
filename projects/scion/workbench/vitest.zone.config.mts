/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {mergeConfig, defineConfig} from 'vitest/config';
import common from './vitest.config.mts';

export default mergeConfig(common, defineConfig({
  optimizeDeps: {
    rolldownOptions: {
      // Angular's Vitest builder leaves external dependencies out of the test bundle, so they miss Angular's Zone.js transform for async/await.
      // Lower async/await when Vite prebundles dependencies; otherwise native promises fail `instanceof Promise` after Zone.js replaces the global Promise.
      transform: {target: 'es2016'},
    },
  },
}));
