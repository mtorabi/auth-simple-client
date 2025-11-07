import { createAction, props } from '@ngrx/store';
import { LoginResponse, UserProfile } from '../../core/models/auth.model';

/**
 * Login actions
 */
export const login = createAction(
  '[Auth] Login',
  props<{ email: string; password: string }>()
);

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ response: LoginResponse }>()
);

export const loginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: string }>()
);

/**
 * Logout actions
 */
export const logout = createAction('[Auth] Logout');

export const logoutSuccess = createAction('[Auth] Logout Success');

/**
 * Load user from storage on app init
 */
export const loadUserFromStorage = createAction('[Auth] Load User From Storage');

export const loadUserFromStorageSuccess = createAction(
  '[Auth] Load User From Storage Success',
  props<{ user: UserProfile }>()
);

/**
 * Clear error action
 */
export const clearError = createAction('[Auth] Clear Error');
