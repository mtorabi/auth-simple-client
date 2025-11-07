import { createReducer, on } from '@ngrx/store';
import { AuthState, initialAuthState } from './auth.state';
import * as AuthActions from './auth.actions';

export const authReducer = createReducer(
  initialAuthState,
  
  // Login
  on(AuthActions.login, (state): AuthState => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(AuthActions.loginSuccess, (state, { response }): AuthState => ({
    ...state,
    user: response.user,
    loading: false,
    error: null
  })),
  
  on(AuthActions.loginFailure, (state, { error }): AuthState => ({
    ...state,
    loading: false,
    error
  })),
  
  // Logout
  on(AuthActions.logout, (state): AuthState => ({
    ...state,
    loading: true
  })),
  
  on(AuthActions.logoutSuccess, (): AuthState => ({
    ...initialAuthState
  })),
  
  // Load user from storage
  on(AuthActions.loadUserFromStorageSuccess, (state, { user }): AuthState => ({
    ...state,
    user
  })),
  
  // Clear error
  on(AuthActions.clearError, (state): AuthState => ({
    ...state,
    error: null
  }))
);
