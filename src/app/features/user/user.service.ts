import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserApiEndpointsService } from '../../core/services/http/api-endpoints/authenticated/user-api-endpoints.service';
import { User } from '../../core/models/user.model';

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
  public getUsers(): Observable<User[]> {
    return this.userApiEndpoints.getUsers();
  }

  /**
   * Get user by ID
   * @param id - User ID
   * @returns Observable of user profile
   */
  public getUserById(id: number): Observable<User> {
    return this.userApiEndpoints.getUserById(id);
  }

  /**
   * Create a new user
   * @param userData - User data to create
   * @returns Observable of created user
   */
  public createUser(userData: Partial<User>): Observable<User> {
    return this.userApiEndpoints.createUser(userData);
  }

  /**
   * Update user by ID
   * @param id - User ID
   * @param userData - User data to update
   * @returns Observable of updated user
   */
  public updateUser(id: number, userData: Partial<User>): Observable<User> {
    return this.userApiEndpoints.updateUser(id, userData);
  }

  /**
   * Delete user by ID
   * @param id - User ID
   * @returns Observable of void
   */
  public deleteUser(id: number): Observable<void> {
    return this.userApiEndpoints.deleteUser(id);
  }
}
