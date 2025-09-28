import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  loginForm: FormGroup;
  submitted = false;
  loginMessage = '';

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [false]
    });
  }

  // easy access for form fields
  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      this.loginMessage = 'Please fill the form correctly.';
      return;
    }

    const { email, password, remember } = this.loginForm.value;
    console.log('Login Data:', { email, password, remember });

    // demo login check
    if (email === 'admin@test.com' && password === '123456') {
      this.loginMessage = 'Login successful!';
    } else {
      this.loginMessage = ' Invalid credentials!';
    }
  }
}
