import { inject, Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { selectUserRole } from '../../store/selectors/auth.selectors';
@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  private store$ = inject(Store);
  private router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot) {
    const expectedRole = route.data['role'];

    return this.store$.select(selectUserRole).pipe(
      take(1),
      map(role => {
        if (role !== expectedRole) {
          this.router.navigate(['/']);
          return false;
        }
        return true;
      })
    );
  }
}