import { mergeModalNavigationOptions, toModalOptions } from '../ModalOptionsMapper';

describe('ModalOptionsMapper', () => {
  it('maps shared header and title options and defaults screens to modal presentation', () => {
    expect(toModalOptions({
      header: { visible: false },
      title: 'Details',
    })).toMatchObject({
      presentation: 'modal',
      headerShown: false,
      title: 'Details',
    });
  });

  it('maps typed modal options and leaves presentation optional for navigator defaults', () => {
    const options = {
      title: 'Dialog',
      modal: { animation: 'fade' as const, gestureEnabled: false },
    };

    expect(toModalOptions(options, false)).toMatchObject({
      title: 'Dialog',
      animation: 'fade',
      gestureEnabled: false,
    });
    expect(toModalOptions(options, false).presentation).toBeUndefined();
  });

  it('merges nested route options with node-level values taking precedence', () => {
    expect(mergeModalNavigationOptions(
      { header: { visible: true }, title: 'Nested' },
      { header: { visible: false }, title: 'Override' },
    )).toEqual({
      header: { visible: false },
      title: 'Override',
    });
  });
});
