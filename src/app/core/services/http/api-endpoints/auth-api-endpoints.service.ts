import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../http.service';
import {
  LoginCredentials,
  LoginResponse,
  RefreshTokenResponse,
  UserProfile,
  LogoutResponse
} from '../../../models/auth.model';

/**
 * Authentication service for handling user authentication operations
 */
@Injectable({ providedIn: 'root' })
export class AuthApiEndpointsService {
  constructor(private readonly httpService: HttpService) {}

  /**
   * Login user with email and password
   * @param credentials - User login credentials
   * @returns Observable with access token, refresh token and user data
   */
  public login(credentials: LoginCredentials): Observable<LoginResponse> {
    return this.httpService.post<LoginResponse>('auth/login', credentials);
  }

  /**
   * Logout current user
   * @returns Observable with logout confirmation message
   */
  public logout(): Observable<LogoutResponse> {
    return this.httpService.post<LogoutResponse>('auth/logout', {});
  }

  /**
   * Get current user profile
   * @returns Observable with user profile data
   */
  public getProfile(): Observable<UserProfile> {
    return this.httpService.get<UserProfile>('auth/profile');
  }

  /**
   * Refresh access token using refresh token
   * @param refreshToken - The refresh token string
   * @returns Observable with new access token
   */
  public refreshToken(refreshToken: string): Observable<RefreshTokenResponse> {
    return this.httpService.post<RefreshTokenResponse>('auth/refresh', {
      refreshToken
    }) as Observable<RefreshTokenResponse>;
  }
}
