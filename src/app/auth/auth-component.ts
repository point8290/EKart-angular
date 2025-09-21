import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-auth',
  templateUrl: './auth-component.html',
  styleUrls: ['./auth-component.scss'],
})
export class AuthComponent {
  isLoginMode = true;
  isLoading = false;
  errorMessage: string | null = null;

  authForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
  });

  onSwitchMode() {
    this.isLoginMode = !this.isLoginMode;
  }

  onSubmit() {
    if (this.authForm.invalid) return;

    const email = this.authForm.get('email')?.value;
    const password = this.authForm.get('password')?.value;

    if (this.isLoginMode) {
      // Handle login
    } else {
      // Handle sign up
    }
  }

  constructor() {}
}
