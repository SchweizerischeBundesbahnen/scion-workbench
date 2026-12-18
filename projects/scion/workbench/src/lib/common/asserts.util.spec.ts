/*
 * Copyright (c) 2018-2022 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {assertNotNullish, assertType} from './asserts.util';

describe('Asserts', () => {

  describe('assertType', () => {

    it('should throw for `null` values', () => {
      expect(() => assertType(null, {toBeOneOf: []})).toThrow(/AssertError/);
    });

    it('should throw for `undefined` values', () => {
      expect(() => assertType(undefined, {toBeOneOf: []})).toThrow(/AssertError/);
    });

    it('should throw for values not of the given type', () => {
      class Type1 {
      }

      class Type2 {
      }

      class Type3 {
      }

      expect(() => assertType(new Type1(), {toBeOneOf: [Type2, Type3]})).toThrow(/AssertError/);
    });

    it('should not throw for values of the given type', () => {
      class Type1 {
      }

      class Type2 {
      }

      expect(() => assertType(new Type1(), {toBeOneOf: [Type1, Type2]})).not.toThrow();
    });
  });

  describe('assertNotNullish', () => {

    it('should throw for `null` values', () => {
      expect(() => assertNotNullish(null)).toThrow(/AssertError/);
      expect(() => assertNotNullish(null, () => Error('ERROR'))).toThrow(/ERROR/);
    });

    it('should throw for `undefined` values', () => {
      expect(() => assertNotNullish(undefined)).toThrow(/AssertError/);
      expect(() => assertNotNullish(undefined, () => Error('ERROR'))).toThrow(/ERROR/);
    });

    it('should not throw for falsy values', () => {
      expect(() => assertNotNullish(0)).not.toThrow();
      expect(() => assertNotNullish('')).not.toThrow();
      expect(() => assertNotNullish(false)).not.toThrow();
    });

    it('should not throw for truthy values', () => {
      expect(() => assertNotNullish(1)).not.toThrow();
      expect(() => assertNotNullish('some value')).not.toThrow();
      expect(() => assertNotNullish(true)).not.toThrow();
    });
  });
});
