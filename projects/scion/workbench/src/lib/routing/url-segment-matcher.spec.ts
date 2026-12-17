/*
 * Copyright (c) 2018-2024 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {UrlSegmentMatcher} from './url-segment-matcher';
import {segments} from '../testing/testing.util';

describe('UrlSegmentMatcher', () => {

  describe('Flags: {matchMatrixParams: false}', () => {
    it('should match segments (pattern without matrix params)', () => {
      const matcher = new UrlSegmentMatcher(segments(['a', 'b', 'c']), {matchMatrixParams: false, matchWildcardPath: false});
      expect(matcher.matches(segments(['a', 'b', 'c']))).toBe(true);
      expect(matcher.matches(segments(['a', 'b', 'c', {param1: 'value1', param2: 'value2'}]))).toBe(true);
      expect(matcher.matches(segments(['a', 'c', 'b']))).toBe(false);
      expect(matcher.matches(segments(['a', 'b']))).toBe(false);
      expect(matcher.matches(segments(['a', 'b', 'c', 'd']))).toBe(false);
      expect(matcher.matches(segments([]))).toBe(false);
      expect(matcher.matches(segments(['']))).toBe(false);
    });

    it('should match segments (pattern with matrix params)', () => {
      const matcher = new UrlSegmentMatcher(segments(['a', 'b', 'c', {param1: 'value1', param2: 'value2'}]), {matchMatrixParams: false, matchWildcardPath: false});
      expect(matcher.matches(segments(['a', 'b', 'c']))).toBe(true);
      expect(matcher.matches(segments(['a', 'b', 'c', {param1: 'value1', param2: 'value2'}]))).toBe(true);
      expect(matcher.matches(segments(['a', 'c', 'b']))).toBe(false);
      expect(matcher.matches(segments(['a', 'b']))).toBe(false);
      expect(matcher.matches(segments(['a', 'b', 'c', 'd']))).toBe(false);
      expect(matcher.matches(segments([]))).toBe(false);
      expect(matcher.matches(segments(['']))).toBe(false);
    });
  });

  describe('Flags: {matchMatrixParams: true}', () => {
    it('should match segments (pattern without matrix params)', () => {
      const matcher = new UrlSegmentMatcher(segments(['a', 'b', 'c']), {matchMatrixParams: true, matchWildcardPath: false});
      expect(matcher.matches(segments(['a', 'b', 'c']))).toBe(true);
      expect(matcher.matches(segments(['a', 'b', 'c', {param1: 'value1', param2: 'value2'}]))).toBe(false);
    });

    it('should match segments (pattern with matrix params)', () => {
      const matcher = new UrlSegmentMatcher(segments(['a', 'b', 'c', {param1: 'value1', param2: 'value2'}]), {matchMatrixParams: true, matchWildcardPath: false});
      expect(matcher.matches(segments(['a', 'b', 'c']))).toBe(false);
      expect(matcher.matches(segments(['a', 'b', 'c', {param1: 'value1', param2: 'value2'}]))).toBe(true);
      expect(matcher.matches(segments(['a', 'b', 'c', {param1: 'value1'}]))).toBe(false);
      expect(matcher.matches(segments(['a', 'b', 'c', {param1: 'value1', param2: 'value2', param3: 'value3'}]))).toBe(false);
      expect(matcher.matches(segments(['a', 'b', 'c', {param1: 'value1', param2: 'other'}]))).toBe(false);
    });
  });

  describe('Flags: {matchWildcardPath: false}', () => {
    it('should match segments', () => {
      const matcher = new UrlSegmentMatcher(segments(['a', '*', 'c']), {matchMatrixParams: false, matchWildcardPath: false});
      expect(matcher.matches(segments(['a', '*', 'c']))).toBe(true);
      expect(matcher.matches(segments(['a', 'x', 'c']))).toBe(false);
      expect(matcher.matches(segments(['a', 'c']))).toBe(false);
    });
  });

  describe('Flags: {matchWildcardPath: true}', () => {
    it('should match segments', () => {
      const matcher = new UrlSegmentMatcher(segments(['a', '*', 'c']), {matchMatrixParams: false, matchWildcardPath: true});
      expect(matcher.matches(segments(['a', '*', 'c']))).toBe(true);
      expect(matcher.matches(segments(['a', 'x', 'c']))).toBe(true);
      expect(matcher.matches(segments(['a', 'c']))).toBe(false);
    });
  });
});
