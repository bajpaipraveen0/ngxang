import { Component } from '@angular/core';
import { selectIsAuthenticated } from '../../../../store/selectors/auth.selectors';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard-home',
  standalone: false,
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.scss'
})
export class DashboardHomeComponent {
  isLoggedIn$!: Observable<boolean>; // ✅ typed

  constructor(private store: Store) {
    this.isLoggedIn$ = this.store.select(selectIsAuthenticated); // ✅ init here
  }
}
