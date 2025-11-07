import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';

/**
 * Admin guard to protect routes that require admin privileges
 * Redirects to login if not authenticated, or to home/unauthorized if not an admin
 */
export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if user has admin role
  if (authService.isAdmin()) {
    return true;
  }

  // Redirect to home
  return router.createUrlTree(['/']);
};
