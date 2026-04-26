import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectIsAuthenticated } from '../../../store/selectors/auth.selectors';
import { logout } from '../../../store/actions/auth.actions';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  isLoggedIn$!: Observable<boolean>; // ✅ proper typing

  constructor(private store: Store) {
    this.isLoggedIn$ = this.store.select(selectIsAuthenticated); // ✅ moved here
  }

  logout() {
    this.store.dispatch(logout());
  }
}
