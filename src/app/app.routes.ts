import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login').then(m => m.LoginComponent)
  },
  {
    path: 'users',
    loadComponent: () => import('./features/user/user-list').then(m => m.UserListComponent),
    canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: '/users',
    pathMatch: 'full'
  }
];
