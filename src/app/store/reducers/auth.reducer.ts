import { createReducer, on } from '@ngrx/store';
import * as AuthActions from '../actions/auth.actions';

export interface AuthState {
  user: any;
  token: string | null;
  role: string | null;   // ✅ ADD THIS
  loading: boolean;
  error: any;
}

export const initialState: AuthState = {
  user: null,
  token: null,
  role: null, // ✅ ADD
  loading: false,
  error: null
};

export const authReducer = createReducer(
  initialState,

  on(AuthActions.login, state => ({
    ...state,
    loading: true
  })),

  on(AuthActions.loginSuccess, (state, { user, token }) => ({
  ...state,
  user,
  token,
  role: user?.role || 'user', // ✅ set role
  loading: false,
  error: null
})),

on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(AuthActions.logout, () => initialState)
);