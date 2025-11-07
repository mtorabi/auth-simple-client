import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../../http.service';
import { AuthenticatedApiEndpoints } from './authenticated-api-endpoints';
import { User } from '../../../../models/user.model';

/**
 * User API endpoints service for handling user-related operations
 */
@Injectable({ providedIn: 'root' })
export class UserApiEndpointsService extends AuthenticatedApiEndpoints {
  constructor(
    protected override readonly http: HttpService
  ) {
    super(http);
  }

  /**
   * Get all users
   * @returns Observable of user profiles array
   */
  public getUsers(): Observable<User[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<User[]>('/users', { headers });
  }

  /**
   * Get user by ID
   * @param id - User ID
   * @returns Observable of user profile
   */
  public getUserById(id: number): Observable<User> {
    const headers = this.getAuthHeaders();
    return this.http.get<User>(`/users/${id}`, { headers });
  }

  /**
   * Create a new user
   * @param userData - User data to create
   * @returns Observable of created user
   */
  public createUser(userData: Partial<User>): Observable<User> {
    const headers = this.getAuthHeaders();
    return this.http.post<User>('/users', userData, { headers });
  }

  /**
   * Update user by ID
   * @param id - User ID
   * @param userData - User data to update
   * @returns Observable of updated user
   */
  public updateUser(id: number, userData: Partial<User>): Observable<User> {
    const headers = this.getAuthHeaders();
    return this.http.patch<User>(`/users/${id}`, userData, { headers });
  }

  /**
   * Delete user by ID
   * @param id - User ID
   * @returns Observable of void
   */
  public deleteUser(id: number): Observable<void> {
    const headers = this.getAuthHeaders();
    return this.http.delete<void>(`/users/${id}`, { headers });
  }
}
