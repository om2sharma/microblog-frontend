import { CanMatchFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStateService } from '../../core/auth-state.service';

export const authGuard: CanMatchFn = () => {
  const auth = inject(AuthStateService);
  const router = inject(Router);
  // If logged in -> allow; else -> redirect to /login
  return auth.authUser ? true : router.parseUrl('/login');
};