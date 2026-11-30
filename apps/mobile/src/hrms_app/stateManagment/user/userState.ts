import {
  StateDefinition,
} from '../../../platform/phase_2_Core_Platform_Services/state/contracts/StateDefinition';

export interface UserState {
  id: number | null;
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export const userState: StateDefinition<UserState> = {

  name: 'user',

  initialState: {
    id: null,
    name: '',
    email: '',
    isLoggedIn: false,
  },

  actions: {

    setUser: (
      state,
      payload: Partial<UserState>,
    ) => ({
      ...state,
      ...payload,
    }),

    logout: () => ({
      id: null,
      name: '',
      email: '',
      isLoggedIn: false,
    }),

  },

  metadata: {
    feature: 'authentication',
    description: 'Stores current logged-in user state',
  },
};