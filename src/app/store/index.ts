import { ActionReducerMap } from '@ngrx/store';
import { AuthState, authReducer } from './auth';

/**
 * Application state interface
 */
export interface AppState {
  auth: AuthState;
}

/**
 * Root reducers
 */
export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer
};

export * from './auth';
