import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { Store } from '@ngrx/store';
import { UserListComponent } from './user-list.component';
import { UserService } from '../user.service';
import { MessageService, ConfirmationService } from 'primeng/api';
import { User } from '../../../core/models/user.model';
import { UserProfile } from '../../../core/models/auth.model';
import { provideZonelessChangeDetection, signal } from '@angular/core';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let userService: jasmine.SpyObj<UserService>;
  let messageService: jasmine.SpyObj<MessageService>;
  let confirmationService: jasmine.SpyObj<ConfirmationService>;
  let store: jasmine.SpyObj<Store>;

  const mockUsers: User[] = [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      role: 'ADMIN',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      credential: { email: 'john.doe@example.com' }
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      role: 'USER',
      createdAt: '2024-01-02T00:00:00Z',
      updatedAt: '2024-01-02T00:00:00Z',
      credential: { email: 'jane.smith@example.com' }
    }
  ];

  const mockAdminUser: UserProfile = {
    id: 1,
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'ADMIN'
  };

  const mockRegularUser: UserProfile = {
    id: 2,
    email: 'jane.smith@example.com',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'USER'
  };

  beforeEach(async () => {
    const userServiceSpy = jasmine.createSpyObj('UserService', [
      'getUsers',
      'getUserById',
      'createUser',
      'updateUser',
      'deleteUser'
    ]);
    const messageServiceSpy = jasmine.createSpyObj('MessageService', ['add']);
    const confirmationServiceSpy = jasmine.createSpyObj('ConfirmationService', ['confirm']);
    const storeSpy = jasmine.createSpyObj('Store', ['select']);

    // Set default return value for getUsers before configuring TestBed
    userServiceSpy.getUsers.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [UserListComponent, ReactiveFormsModule],
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        { provide: UserService, useValue: userServiceSpy },
        { provide: MessageService, useValue: messageServiceSpy },
        { provide: ConfirmationService, useValue: confirmationServiceSpy },
        { provide: Store, useValue: storeSpy }
      ]
    }).compileComponents();

    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    messageService = TestBed.inject(MessageService) as jasmine.SpyObj<MessageService>;
    confirmationService = TestBed.inject(ConfirmationService) as jasmine.SpyObj<ConfirmationService>;
    store = TestBed.inject(Store) as jasmine.SpyObj<Store>;

    // Default store behavior
    store.select.and.returnValue(of(mockAdminUser));
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Component Initialization', () => {
    it('should initialize form with required validators', () => {
      expect(component.userForm.get('firstName')?.hasError('required')).toBe(true);
      expect(component.userForm.get('lastName')?.hasError('required')).toBe(true);
      expect(component.userForm.get('email')?.hasError('required')).toBe(true);
      expect(component.userForm.get('password')?.hasError('required')).toBe(true);
    });

    it('should validate email format', () => {
      const emailControl = component.userForm.get('email');
      emailControl?.setValue('invalid-email');
      expect(emailControl?.hasError('email')).toBe(true);

      emailControl?.setValue('valid@email.com');
      expect(emailControl?.hasError('email')).toBe(false);
    });

    it('should validate password minimum length', () => {
      const passwordControl = component.userForm.get('password');
      passwordControl?.setValue('12345');
      expect(passwordControl?.hasError('minlength')).toBe(true);

      passwordControl?.setValue('123456');
      expect(passwordControl?.hasError('minlength')).toBe(false);
    });

    it('should subscribe to current user from store', () => {
      expect(store.select).toHaveBeenCalled();
      expect(component.currentUser$()).toEqual(mockAdminUser);
    });

    it('should set isAdmin to true when user role is ADMIN', () => {
      store.select.and.returnValue(of(mockAdminUser));
      fixture = TestBed.createComponent(UserListComponent);
      component = fixture.componentInstance;
      expect(component.isAdmin()).toBe(true);
    });

    it('should set isAdmin to false when user role is not ADMIN', () => {
      store.select.and.returnValue(of(mockRegularUser));
      fixture = TestBed.createComponent(UserListComponent);
      component = fixture.componentInstance;
      expect(component.isAdmin()).toBe(false);
    });
  });

  describe('Opening New User Dialog', () => {
    it('should open dialog for new user when user is admin', () => {
      component.openNew();

      expect(component.userDialog()).toBe(true);
      expect(component.userForm.value).toEqual({
        firstName: null,
        lastName: null,
        email: null,
        password: null
      });
    });

    it('should enable email and password fields for new user', () => {
      component.openNew();

      expect(component.userForm.get('email')?.enabled).toBe(true);
      expect(component.userForm.get('password')?.enabled).toBe(true);
    });
  });

  describe('Editing User', () => {
    it('should open dialog with user data when editing', () => {
      const userToEdit = mockUsers[0];
      
      component.editUser(userToEdit);

      expect(component.userDialog()).toBe(true);
      expect(component.userForm.get('firstName')?.value).toBe(userToEdit.firstName);
      expect(component.userForm.get('lastName')?.value).toBe(userToEdit.lastName);
    });

    it('should disable email and password fields when editing', () => {
      component.editUser(mockUsers[0]);

      expect(component.userForm.get('email')?.disabled).toBe(true);
      expect(component.userForm.get('password')?.disabled).toBe(true);
    });

    it('should return true when creating new user', () => {
      component.openNew();
      expect(component.isCreatingNewUser()).toBe(true);
    });

    it('should return false when editing existing user', () => {
      component.editUser(mockUsers[0]);
      expect(component.isCreatingNewUser()).toBe(false);
    });
  });

  describe('Saving User', () => {
    it('should mark all fields as touched when form is invalid', () => {
      component.saveUser();

      expect(component.userForm.get('firstName')?.touched).toBe(true);
      expect(component.userForm.get('lastName')?.touched).toBe(true);
      expect(component.userForm.get('email')?.touched).toBe(true);
      expect(component.userForm.get('password')?.touched).toBe(true);
    });
  });

  describe('Hide Dialog', () => {
    it('should hide dialog and reset form', () => {
      component.userDialog.set(true);
      component.userForm.patchValue({
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: 'password123'
      });

      component.hideDialog();

      expect(component.userDialog()).toBe(false);
      expect(component.userForm.value).toEqual({
        firstName: null,
        lastName: null,
        email: null,
        password: null
      });
    });
  });

  describe('Get Role Severity', () => {
    it('should return danger for ADMIN role', () => {
      expect(component.getRoleSeverity('ADMIN')).toBe('danger');
    });

    it('should return info for USER role', () => {
      expect(component.getRoleSeverity('USER')).toBe('info');
    });

    it('should return undefined for unknown role', () => {
      expect(component.getRoleSeverity('UNKNOWN')).toBeUndefined();
    });
  });
});
