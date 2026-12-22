/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import type {MatcherResult, MatcherState} from 'vitest';

export function arrayWithExactContents(this: MatcherState, received: unknown, expected: unknown[]): MatcherResult {
  const pass = Array.isArray(received) &&
    received.length === expected.length &&
    this.equals(received, expect.arrayContaining(expected)) &&
    this.equals(expected, expect.arrayContaining(received));

  return {
    pass,
    message: () => `Expected ${this.utils.printReceived(received)} ${pass ? 'not ' : ''}to contain exact contents ${this.utils.printExpected(expected)}`,
  };
}
