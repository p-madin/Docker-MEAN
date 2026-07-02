import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { ApiService } from '../services/api.service';
import { map, take } from 'rxjs/operators';

export const AuthGuard: CanActivateFn = (route, state) => {
  const apiService = inject(ApiService);
  const router = inject(Router);

  return apiService.session$.pipe(
    take(1),
    map(session => {
      if (session.loggedIn) {
        return true;
      }
      return router.createUrlTree(['/']);
    })
  );
};
