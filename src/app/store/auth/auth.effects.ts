import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, tap } from 'rxjs/operators';
import { AuthApiEndpointsService } from '../../core/services/http/api-endpoints/auth-api-endpoints.service';
import * as AuthActions from './auth.actions';

const LOCAL_STORAGE_KEY = 'deskbird_auth';
const TOKEN_STORAGE_KEY = LOCAL_STORAGE_KEY + '_token';
const REFRESH_TOKEN_STORAGE_KEY = LOCAL_STORAGE_KEY + '_refresh_token';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authEndpoints = inject(AuthApiEndpointsService);
  private router = inject(Router);

  /**
   * Login effect
   */
  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      switchMap(({ email, password }) =>
        this.authEndpoints.login({ email, password }).pipe(
          map((response) => AuthActions.loginSuccess({ response })),
          catchError((error) =>
            of(AuthActions.loginFailure({ 
              error: error.message || 'Login failed. Please check your credentials.' 
            }))
          )
        )
      )
    )
  );

  /**
   * Login success effect - save to localStorage and navigate
   */
  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(({ response }) => {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(response.user));
          localStorage.setItem(TOKEN_STORAGE_KEY, response.access_token);
          localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, response.refresh_token);
          this.router.navigate(['/users']);
        })
      ),
    { dispatch: false }
  );

  /**
   * Logout effect - clear localStorage
   */
  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      tap(() => {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
        this.router.navigate(['/login']);
      }),
      map(() => AuthActions.logoutSuccess())
    )
  );

  /**
   * Load user from storage effect
   */
  loadUserFromStorage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loadUserFromStorage),
      map(() => {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (raw && raw !== 'undefined') {
          try {
            const user = JSON.parse(raw);
            return AuthActions.loadUserFromStorageSuccess({ user });
          } catch (error) {
            console.error('Failed to parse stored user data:', error);
            localStorage.removeItem(LOCAL_STORAGE_KEY);
          }
        }
        return AuthActions.logoutSuccess();
      })
    )
  );
}
