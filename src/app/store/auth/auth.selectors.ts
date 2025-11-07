import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth.state';

/**
 * Feature selector for auth state
 */
export const selectAuthState = createFeatureSelector<AuthState>('auth');

/**
 * Select current user
 */
export const selectCurrentUser = createSelector(
  selectAuthState,
  (state: AuthState) => state.user
);

/**
 * Select loading state
 */
export const selectAuthLoading = createSelector(
  selectAuthState,
  (state: AuthState) => state.loading
);

/**
 * Select error state
 */
export const selectAuthError = createSelector(
  selectAuthState,
  (state: AuthState) => state.error
);

/**
 * Select if user is authenticated
 */
export const selectIsAuthenticated = createSelector(
  selectCurrentUser,
  (user) => !!user
);

/**
 * Select if user is admin
 */
export const selectIsAdmin = createSelector(
  selectCurrentUser,
  (user) => !!user && user.role === 'admin'
);
