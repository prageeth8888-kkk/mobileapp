import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Session } from './session';

type AuthState = {
  token: string | null;
  firstName: string | null;
  restored: boolean; // true once we have checked secure storage at startup
};

const initialState: AuthState = { token: null, firstName: null, restored: false };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    sessionRestored(state, action: PayloadAction<Session | null>) {
      state.token = action.payload?.token ?? null;
      state.firstName = action.payload?.firstName ?? null;
      state.restored = true;
    },
    loggedIn(state, action: PayloadAction<Session>) {
      state.token = action.payload.token;
      state.firstName = action.payload.firstName;
    },
    loggedOut(state) {
      state.token = null;
      state.firstName = null;
    },
  },
});

export const { sessionRestored, loggedIn, loggedOut } = authSlice.actions;
export default authSlice.reducer;
