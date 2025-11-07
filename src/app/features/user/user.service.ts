import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserApiEndpointsService } from '../../core/services/http/api-endpoints/authenticated/user-api-endpoints.service';
import { UserProfile } from '../../core/models/auth.model';

/**
 * User service for managing user-related operations
 */
@Injectable()
export class UserService {
  constructor(private userApiEndpoints: UserApiEndpointsService) {}

  /**
   * Get all users
   * @returns Observable of user profiles array
   */
  public getUsers(): Observable<UserProfile[]> {
    return this.userApiEndpoints.getUsers();
  }

  /**
   * Get user by ID
   * @param id - User ID
   * @returns Observable of user profile
   */
  public getUserById(id: number): Observable<UserProfile> {
    return this.userApiEndpoints.getUserById(id);
  }
}
