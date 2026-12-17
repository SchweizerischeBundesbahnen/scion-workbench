/*
 * Copyright (c) 2018-2023 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import type {MatcherResult} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {DebugElement, DOCUMENT} from '@angular/core';

/**
 * Provides the implementation of {@link Assertion.toBeActive}.
 */
export function toBeActive(element: unknown): MatcherResult {
  if (!(element instanceof DebugElement)) {
    throw Error(`Expected actual to be of type 'DebugElement', but was '${element?.constructor.name}'.`);
  }

  const pass = element.nativeElement === TestBed.inject(DOCUMENT).activeElement;
  return {pass, message: () => `Expected element ${element.nativeElement} ${pass ? 'not ' : ''}to be active.`};
}
