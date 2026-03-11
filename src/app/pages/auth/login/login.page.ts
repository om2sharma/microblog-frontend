import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormControl,
  NonNullableFormBuilder
} from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService, LoginRequest } from '../../../core/api.service';
import { AuthStateService } from '../../../core/auth-state.service';
import { finalize } from 'rxjs';

type LoginForm = FormGroup<{
  usernameOrEmail: FormControl<string>;
  password: FormControl<string>;
}>;

@Component({
  standalone: true,
  selector: 'app-login-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.css']
})
export class LoginPage {
  form: LoginForm;
  loading = false;
  serverError = '';

  constructor(
    private fb: NonNullableFormBuilder,   // non-nullable, typed controls
    private api: ApiService,
    private router: Router,
    private authState: AuthStateService
  ) {
    this.form = this.fb.group({
      usernameOrEmail: this.fb.control('', {
        validators: [Validators.required, Validators.minLength(3), Validators.maxLength(255)]
      }),
      password: this.fb.control('', {
        validators: [Validators.required, Validators.minLength(8), Validators.maxLength(64)]
      })
    });
  }

  get f() { return this.form.controls; }

  submit(): void {
    this.serverError = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    // Strongly-typed form snapshot
    const raw = this.form.getRawValue();
    const payload: LoginRequest = {
      usernameOrEmail: raw.usernameOrEmail,
      password: raw.password
    };

    this.api.login(payload).pipe(
      finalize(() => { this.loading = false; })
    ).subscribe({
      next: (user) => {
        this.authState.setUser(user);
        this.router.navigateByUrl('/');
      },
      error: (err) => {
        this.serverError = err?.error?.message || 'Signup failed. Please try again.';
      }
    });
  }
}