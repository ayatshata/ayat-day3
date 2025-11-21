import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authData = localStorage.getItem('auth');
  let isAuthenticated = false;

  try {
    const parsed = JSON.parse(authData || 'false');
    isAuthenticated = parsed === true || parsed.auth === true;
  } catch {
    isAuthenticated = authData === 'true';
  }

  if (!isAuthenticated) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
