import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from '../reducers/auth.reducer';

export const selectAuthState =
  createFeatureSelector<AuthState>('auth');

export const selectUser =
  createSelector(selectAuthState, state => state.user);

export const selectToken =
  createSelector(selectAuthState, state => state.token);

export const selectUserRole = createSelector(
  selectAuthState,
  state => state.user?.role
);

export const selectIsAuthenticated =
  createSelector(selectToken, token => !!token);