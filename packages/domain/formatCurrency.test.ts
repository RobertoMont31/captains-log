import { describe, expect, it } from 'vitest';

import { formatCurrency } from './formatCurrency';

describe('formatCurrency', () => {
  it('formats an amount', () => {
    expect(formatCurrency()).toBe('MXN');
  });
});
