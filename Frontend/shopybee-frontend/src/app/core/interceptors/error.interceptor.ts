import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthStateService } from '../services/auth-state.service';
import { NotificationService } from '../services/notification.service';
import { ApiError } from '../models/api-error.model';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authState = inject(AuthStateService);
  const notification = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authState.logout();
        router.navigate(['/auth/login']);
        notification.error('Session expired. Please login again.');
      } else if (error.status === 0) {
        notification.error('Server is unreachable. Check your connection.');
      } else if (error.error && typeof error.error === 'object') {
        const apiError = error.error as ApiError;
        notification.error(apiError.error || 'An error occurred');
      } else if (typeof error.error === 'string') {
        notification.error(error.error);
      }

      return throwError(() => error);
    })
  );
};
