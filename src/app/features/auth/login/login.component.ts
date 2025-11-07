import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { MessageModule } from 'primeng/message';
import { Store } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
import * as AuthActions from '../../../store/auth/auth.actions';
import { selectAuthLoading, selectAuthError } from '../../../store/auth/auth.selectors';
import { BaseComponent } from '../../../core/components/base.component';

/**
 * LoginComponent handles user authentication by providing a login form.
 * It includes form validation for email and password fields, and manages
 * loading and error states during the login process.
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    CardModule,
    InputTextModule,
    PasswordModule,
    MessageModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent extends BaseComponent implements OnInit, OnDestroy {
  public loginForm: FormGroup;
  public isLoading$;
  public errorMessage$;


  public constructor(
    private fb: FormBuilder,
    private store: Store
  ) {
    super();
    this.isLoading$ = this.store.select(selectAuthLoading);
    this.errorMessage$ = this.store.select(selectAuthError);

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

  }

  public ngOnInit(): void {
    // Clear errors on form value changes
    this.loginForm.valueChanges
      .pipe(takeUntil(this.destroyNotifier$))
      .subscribe(() => {
        this.store.dispatch(AuthActions.clearError());
      });
  }

  public get email() {
    return this.loginForm.get('email');
  }

  public get password() {
    return this.loginForm.get('password');
  }

  public onSubmit(): void {
    if (!this.loginForm.valid) {
      return;
    }

    const { email, password } = this.loginForm.value;
    this.store.dispatch(AuthActions.login({ email, password }));
  }

  public onForgotPassword(event: Event): void {
    event.preventDefault();
    // TODO: Navigate to forgot password page or show modal
    console.log('Forgot password clicked');
  }
}
