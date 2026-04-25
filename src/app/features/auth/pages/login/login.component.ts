import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import * as AuthActions from '../../../../store/actions/auth.actions';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private store = inject(Store); // ✅ no constructor, no generic

  email = '';
  password = '';

  login() {
    this.store.dispatch(
      AuthActions.login({
        email: this.email,
        password: this.password
      })
    );
  }
   form: FormGroup = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
  });

  submit() {
    if (this.form.valid) {
      this.store.dispatch(
      AuthActions.login({
        email: this.email,
        password: this.password
      })
    );
    }
  }
  // @Input() error: string | null;

  @Output() submitEM = new EventEmitter();
}