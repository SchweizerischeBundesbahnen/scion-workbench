/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import type {MatcherResult} from 'vitest';

export async function toBePending(actual: unknown): Promise<Awaited<MatcherResult>> {
  if (!(actual instanceof Promise)) {
    throw new TypeError('toBePending expects a Promise.');
  }

  const pending = Symbol('pending');
  try {
    // Race the promise directly: mapping its result with .then() would add a microtask and hide already-settled promises.
    const pass = await Promise.race([actual, Promise.resolve(pending)]) === pending;
    return {pass, message: () => pass ? 'Expected the promise to be settled, but it was pending.' : 'Expected the promise to be pending, but it was fulfilled.'};
  }
  catch (error) {
    return {pass: false, message: () => `Expected the promise to be pending, but it was rejected: ${error}`};
  }
}
