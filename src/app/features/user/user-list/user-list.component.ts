import { Component, OnInit, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { InputTextModule } from 'primeng/inputtext';
import { Store } from '@ngrx/store';
import { UserService } from '../user.service';
import { BaseComponent } from '../../../core/components/base.component';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Tag } from 'primeng/tag';
import { Dialog } from 'primeng/dialog';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { User } from '../../../core/models/user.model';
import { UserProfile } from '../../../core/models/auth.model';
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
    ReactiveFormsModule,
    TableModule,
    CardModule,
    ButtonModule,
    MessageModule,
    ToastModule,
    ToolbarModule,
    InputTextModule,
    Tag,
    Dialog,
    ConfirmDialog
  ],
  providers: [UserService, MessageService, ConfirmationService],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserListComponent extends BaseComponent implements OnInit {
  public users = signal<User[]>([]);
  public isLoading = signal(false);
  public errorMessage = signal<string | null>(null);
  public userDialog = signal(false);
  public userForm!: FormGroup;
  public currentUser$ = signal<UserProfile | null>(null);
  public isAdmin = computed(() => this.currentUser$()?.role === 'ADMIN');
  private selectedUser: User | null = null;

  public constructor(
    private userService: UserService,
    private fb: FormBuilder,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private store: Store
  ) {
    super();
    this.initializeForm();

    // Subscribe to current user from store
    this.store.select(selectCurrentUser).subscribe(user => {
      this.currentUser$.set(user);
    });
  }

  public ngOnInit(): void {
    this.loadUsers();
  }

  /**
   * Initialize the user form with validators
   */
  private initializeForm(): void {
    this.userForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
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
   * Open dialog to create a new user
   * @returns 
   */
  public openNew(): void {
    if (!this.isAdmin()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Access Denied',
        detail: 'Only administrators can create users'
      });
      return;
    }

    this.selectedUser = null;
    this.userForm.reset();
    // Enable email and password fields for new users
    this.userForm.get('email')?.enable();
    this.userForm.get('password')?.enable();
    this.userDialog.set(true);
  }

  /**
   * Get the severity level for a user role
   * @param role - User role
   * @returns Severity level
   */
  public getRoleSeverity = (role: string): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' | undefined | null => {
    switch (role) {
      case 'ADMIN':
        return 'danger';
      case 'USER':
        return 'info';
      default:
        return undefined;
    }
  }

  /**
   * Open dialog to edit an existing user
   * @param user 
   * @returns 
   */
  public editUser(user: User): void {
    if (!this.isAdmin()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Access Denied',
        detail: 'Only administrators can edit users'
      });
      return;
    }

    this.selectedUser = user;
    this.userForm.patchValue({
      firstName: user.firstName,
      lastName: user.lastName
    });
    // Disable email and password fields when editing existing users
    this.userForm.get('email')?.disable();
    this.userForm.get('password')?.disable();
    this.userDialog.set(true);
  }

  /**
   * Check if creating a new user
   * @returns 
   */
  public isCreatingNewUser(): boolean {
    return this.selectedUser === null;
  }

  /**
   * delete user with confirmation
   * @param user 
   * @returns 
   */
  public confirmDeleteUser(user: User): void {
    if (!this.isAdmin()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Access Denied',
        detail: 'Only administrators can delete users'
      });
      return;
    }

    // Prevent deleting yourself
    if (this.currentUser$()?.id === user.id) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Cannot Delete',
        detail: 'You cannot delete your own account'
      });
      return;
    }

    this.confirmationService.confirm({
      message: `Are you sure you want to delete ${user.firstName} ${user.lastName}?`,
      header: 'Delete Confirmation',
      icon: 'pi pi-exclamation-triangle',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteUser(user.id);
      }
    });
  }

  /**
   * call service to delete user
   * @param userId 
   */
  private deleteUser(userId: number): void {
    this.userService.deleteUser(userId).subscribe({
      next: () => {
        // Remove the user from the list
        const currentUsers = this.users();
        this.users.set(currentUsers.filter(u => u.id !== userId));

        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'User deleted successfully'
        });
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: error.message || 'Failed to delete user'
        });
      }
    });
  }

  /**
   * Hide user detail dialog
   */
  public hideDialog(): void {
    this.userDialog.set(false);
    this.selectedUser = null;
    this.userForm.reset();
  }

  /**
   * save user (create or update)
   * @returns 
   */
  public saveUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.messageService.add({
        severity: 'error',
        summary: 'Validation Error',
        detail: 'Please fill in all required fields'
      });
      return;
    }

    const formData = this.userForm.value;

    if (this.selectedUser) {
      this.updateUser(this.selectedUser.id, formData);
    } else {
      // Create new user
      this.createUser(formData);
    }
  }
  createUser(formData: any) {
    this.userService.createUser(formData).subscribe({
      next: (newUser) => {
        // Add the new user to the list
        this.users.set([...this.users(), newUser]);

        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'User created successfully'
        });
        this.hideDialog();
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: error.message || 'Failed to create user'
        });
      }
    });
  }
  /**
   * call service to update user
   * @param id 
   * @param formData 
   */
  private updateUser(id: number, formData: any) {
    // Update existing user
    this.userService.updateUser(id, formData).subscribe({
      next: (updatedUser) => {
        // Update the user in the list
        const currentUsers = this.users();
        const index = currentUsers.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
          currentUsers[index] = updatedUser;
          this.users.set([...currentUsers]);
        }

        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'User updated successfully'
        });
        this.hideDialog();
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: error.message || 'Failed to update user'
        });
      }
    });
  }
}
