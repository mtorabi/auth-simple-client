import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../../http.service';
import { UserProfile } from '../../../../models/auth.model';
import { AuthenticatedApiEndpoints } from './authenticated-api-endpoints';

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
  public getUsers(): Observable<UserProfile[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<UserProfile[]>('/users', { headers });
  }

  /**
   * Get user by ID
   * @param id - User ID
   * @returns Observable of user profile
   */
  public getUserById(id: number): Observable<UserProfile> {
    const headers = this.getAuthHeaders();
    return this.http.get<UserProfile>(`/users/${id}`, { headers });
  }

  
}
