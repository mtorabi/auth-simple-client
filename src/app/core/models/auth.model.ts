/**
 * Login credentials interface
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Refresh token request interface
 */
export interface RefreshTokenRequest {
  refreshToken: string;
}

/**
 * User profile interface
 */
export interface UserProfile {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

/**
 * Login response interface
 */
export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  user: UserProfile;
}

/**
 * Refresh token response interface
 */
export interface RefreshTokenResponse {
  access_token: string;
}

/**
 * Logout response interface
 */
export interface LogoutResponse {
  message: string;
}
