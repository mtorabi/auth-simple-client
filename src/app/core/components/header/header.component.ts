import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { Store } from '@ngrx/store';
import * as AuthActions from '../../../store/auth/auth.actions';
import { selectCurrentUser } from '../../../store/auth/auth.selectors';
import { Observable } from 'rxjs';
import { UserProfile } from '../../models/auth.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  public currentUser$: Observable<UserProfile | null>;
  public isMobileMenuOpen = signal(false);

  constructor(private store: Store) {
    this.currentUser$ = this.store.select(selectCurrentUser);
  }

  public logout(): void {
    this.store.dispatch(AuthActions.logout());
    this.isMobileMenuOpen.set(false); // Close menu on logout
  }

  public toggleMobileMenu(): void {
    this.isMobileMenuOpen.set(!this.isMobileMenuOpen());
  }
}
