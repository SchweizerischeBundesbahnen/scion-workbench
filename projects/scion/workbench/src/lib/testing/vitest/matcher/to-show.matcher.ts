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
import {ComponentFixture} from '@angular/core/testing';
import {DebugElement, Predicate, Type} from '@angular/core';
import {By} from '@angular/platform-browser';

/**
 * Provides the implementation of {@link Assertion.toShow}.
 */
export function toShow(fixture: unknown, expected: Type<unknown> | Predicate<DebugElement>): MatcherResult {
  const predicate = isPredicate(expected) ? expected : By.directive(expected);
  const element = (coerceDebugElement(fixture).query(predicate) as DebugElement | undefined)?.nativeElement as HTMLElement | undefined;
  if (element?.checkVisibility({visibilityProperty: true})) {
    return pass();
  }
  else {
    return fail(`Expected ${isPredicate(expected) ? `${expected}` : expected.name} to show`);
  }

  function pass(): MatcherResult {
    return {pass: true, message: () => `Expected ${isPredicate(expected) ? `${expected}` : expected.name} not to show.`};
  }

  function fail(message: string): MatcherResult {
    return {pass: false, message: () => message};
  }
}

function isPredicate(expected: Type<unknown> | Predicate<DebugElement>): expected is Predicate<DebugElement> {
  return !expected.prototype;
}

function coerceDebugElement(element: unknown): DebugElement {
  if (element instanceof DebugElement) {
    return element;
  }
  if (element instanceof ComponentFixture) {
    return element.debugElement;
  }
  throw Error(`Expected actual to be of type 'ComponentFixture' or 'DebugElement', but was '${element?.constructor.name}'.`);
}
