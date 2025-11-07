import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { UserService } from '../user.service';
import { UserProfile } from '../../../core/models/auth.model';
import { BaseComponent } from '../../../core/components/base.component';
import { MessageService } from 'primeng/api';
import { Tag } from 'primeng/tag';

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
    ToastModule,
    ToolbarModule,
    Tag
  ],
  providers: [UserService, MessageService],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent extends BaseComponent implements OnInit {
  public users = signal<UserProfile[]>([]);
  public isLoading = signal(false);
  public errorMessage = signal<string | null>(null);

  constructor(private userService: UserService) {
    super();
  }

  public ngOnInit(): void {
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

  public openNew(): void {
    // Placeholder for creating a new user
  }
  public getRoleSeverity(role: string): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' | undefined | null {
    switch (role) {
      case 'ADMIN':
        return 'danger';
      case 'USER':
        return 'info';
      default:
        return undefined;
    }   
  }
}
