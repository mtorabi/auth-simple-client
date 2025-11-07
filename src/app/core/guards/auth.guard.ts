import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';

/**
 * Auth guard to protect routes from unauthenticated access
 * Redirects to login page if user is not authenticated
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if user is authenticated (has a token)
  if (authService.token && authService.currentUser) {
    return true;
  }

  // Redirect to login page if not authenticated
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url }
  });
};
