import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { Store } from '@ngrx/store';
import { UserService } from '../user.service';
import { UserProfile } from '../../../core/models/auth.model';
import * as AuthActions from '../../../store/auth/auth.actions';
import { selectCurrentUser } from '../../../store/auth/auth.selectors';

/**
 * UserListComponent displays a list of all users in a table format.
 * It includes loading and error states during data fetching.
 * Only accessible to authenticated users.
 */
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    CardModule,
    ButtonModule,
    MessageModule,
  ],
  providers: [UserService],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  users = signal<UserProfile[]>([]);
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);
  currentUser$;

  constructor(
    private userService: UserService,
    private store: Store,
    private router: Router
  ) {
    this.currentUser$ = this.store.select(selectCurrentUser);
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  /**
   * Load all users from the API
   */
  private loadUsers(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(error.message || 'Failed to load users');
        this.isLoading.set(false);
      }
    });
  }

  /**
   * Logout the current user and redirect to login page
   */
  public logout(): void {
    this.store.dispatch(AuthActions.logout());
  }
}
