import type { InitialState } from '@react-navigation/native';

import {
  NavigationStatePersistence,
  type NavigationStatePersistenceAdapter,
} from '../NavigationStatePersistence';

const savedState = {
  index: 0,
  routes: [{ name: 'EditedScreen' }],
} as InitialState;

const globalState = globalThis as typeof globalThis & {
  __hrmsNavigationStateV1__?: InitialState;
};

describe('NavigationStatePersistence', () => {
  let adapter: jest.Mocked<NavigationStatePersistenceAdapter>;

  beforeEach(() => {
    delete globalState.__hrmsNavigationStateV1__;
    adapter = {
      load: jest.fn(),
      save: jest.fn().mockResolvedValue(undefined),
      clear: jest.fn().mockResolvedValue(undefined),
    };
  });

  afterEach(() => {
    delete globalState.__hrmsNavigationStateV1__;
  });

  it('restores durable state before the container is mounted', async () => {
    adapter.load.mockResolvedValue(savedState);
    const persistence = new NavigationStatePersistence(adapter);

    await expect(persistence.restore()).resolves.toEqual(savedState);
    expect(persistence.getState()).toEqual(savedState);
    expect(globalState.__hrmsNavigationStateV1__).toEqual(savedState);
  });

  it('keeps the current state in globalThis for Fast Refresh', async () => {
    const persistence = new NavigationStatePersistence(adapter);

    await persistence.setState(savedState);

    expect(globalState.__hrmsNavigationStateV1__).toEqual(savedState);
    expect(adapter.save).toHaveBeenCalledWith(savedState);
  });

  it('clears state that is incompatible with the current route tree', async () => {
    globalState.__hrmsNavigationStateV1__ = savedState;
    const persistence = new NavigationStatePersistence(adapter);

    await expect(persistence.restore(() => false)).resolves.toBeUndefined();

    expect(globalState.__hrmsNavigationStateV1__).toBeUndefined();
    expect(adapter.clear).toHaveBeenCalledTimes(1);
  });
});
