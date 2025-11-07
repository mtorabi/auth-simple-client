import { UserProfile } from '../../core/models/auth.model';

/**
 * Authentication state interface
 */
export interface AuthState {
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
}

/**
 * Initial authentication state
 */
export const initialAuthState: AuthState = {
  user: null,
  loading: false,
  error: null
};
