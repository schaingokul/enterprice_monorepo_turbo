import { responsiveValue } from '../utils/responsive-value.utils';

describe('Responsive Value', () => {
  test('returns mobile value', () => {
    const value = responsiveValue(
      {
        mobile: 10,
        tablet: 20,
        desktop: 30,
      },
      'mobile',
    );

    expect(value).toBe(10);
  });
});
