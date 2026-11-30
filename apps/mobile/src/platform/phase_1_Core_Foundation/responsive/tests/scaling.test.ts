import { scale } from '../utils/scaling.utils';

describe('Scaling', () => {
  test('base width scaling', () => {
    const result = scale(20, 375);

    expect(result).toBe(20);
  });
});
