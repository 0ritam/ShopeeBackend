import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStateService } from '../services/auth-state.service';

export const adminGuard: CanActivateFn = () => {
  const authState = inject(AuthStateService);
  const router = inject(Router);
  const user = authState.currentUserValue;

  if (user?.email === 'admin@shopybee.com') return true;
  router.navigate(['/']);
  return false;
};
