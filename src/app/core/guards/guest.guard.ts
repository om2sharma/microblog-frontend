import { CanMatchFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStateService } from '../../core/auth-state.service';

export const guestGuard: CanMatchFn = () => {
  const auth = inject(AuthStateService);
  const router = inject(Router);
  // If not logged in -> allow (guest pages); else -> redirect to home
  return !auth.authUser ? true : router.parseUrl('/');
};