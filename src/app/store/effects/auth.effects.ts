import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../../core/services/auth.service';
import * as AuthActions from '../actions/auth.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class AuthEffects {

  private actions$ = inject(Actions);        // ✅
  private authService = inject(AuthService); // ✅

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(action =>
        this.authService.login(action).pipe(
          map(res =>
            AuthActions.loginSuccess({
              user: res.user,
              token: res.token
            })
          ),
          catchError(error =>
            of(AuthActions.loginFailure({ error }))
          )
        )
      )
    )
  );
}