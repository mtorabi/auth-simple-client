import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map } from 'rxjs/operators';
import { selectIsAdmin } from '../../store/auth/auth.selectors';

/**
 * Admin guard to protect routes that require admin privileges
 * Redirects to login if not authenticated, or to home/unauthorized if not an admin
 */
export const adminGuard: CanActivateFn = (route, state) => {
  const store = inject(Store);
  const router = inject(Router);

  // Check if user has admin role using the store
  return store.select(selectIsAdmin).pipe(
    map(isAdmin => {
      if (isAdmin) {
        return true;
      }

      // Redirect to home
      return router.createUrlTree(['/']);
    })
  );
};
