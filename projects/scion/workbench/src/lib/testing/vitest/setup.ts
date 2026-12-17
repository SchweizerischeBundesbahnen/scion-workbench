/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

// Setup is loaded before each test file via the workbench test target's setupFiles in angular.json.

import {expect} from 'vitest';
import {toBeActive} from './matcher/to-be-active.matcher';
import {toBeRegistered} from './matcher/to-be-registered.matcher';
import {type ExpectedWorkbenchLayout, toEqualWorkbenchLayout} from './matcher/to-equal-workbench-layout.matcher';
import {toHaveComponentState} from './matcher/to-have-component-state.matcher';
import {toShow} from './matcher/to-show.matcher';
import {toBePending} from './matcher/to-be-pending.matcher';
import {arrayWithExactContents} from './matcher/array-with-exact-contents.ts';
import type {DebugElement, Predicate, Type} from '@angular/core';
import type {PartId} from '../../workbench.identifiers';

// Extend Vitest's types for type checking and IDE autocomplete.
declare module 'vitest' {
  // Assertions called as expect(actual).toX(...).
  interface Matchers {
    /** Assert the specified layout model and, when given a fixture, its DOM representation. */
    toEqualWorkbenchLayout(expected: ExpectedWorkbenchLayout): void;

    /** Assert that a fixture or debug element shows a visible component or matching descendant. */
    toShow(expected: Type<unknown> | Predicate<DebugElement>): void;

    /** Assert that a debug element is the active element. */
    toBeActive(): void;

    /** Assert that a view is registered in the specified part and has the expected active state. */
    toBeRegistered(expected: {partId: PartId; active: boolean}): void;

    /** Assert the value of the component-state input in the specified view. */
    toHaveComponentState(expected: string): void;

    /** Assert that a promise has not settled at the current microtask checkpoint. */
    toBePending(): Promise<void>;
  }

  // Matchers called as expect.arrayWithExactContents(...) within expected values.
  interface AsymmetricMatchersContaining {
    arrayWithExactContents<T = unknown>(expected: readonly T[]): T[];
  }
}

// Register the matcher implementations at runtime.
expect.extend({toBeActive, toBeRegistered, toEqualWorkbenchLayout, toHaveComponentState, toShow, toBePending, arrayWithExactContents});
