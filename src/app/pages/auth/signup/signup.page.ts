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
import { ApiService, SignupRequest } from '../../../core/api.service';
import { AuthStateService } from '../../../core/auth-state.service';
import { finalize } from 'rxjs/operators';

type SignupForm = FormGroup<{
  fullName: FormControl<string>;
  username: FormControl<string>;
  email: FormControl<string>;
  password: FormControl<string>;
}>;

@Component({
  standalone: true,
  selector: 'app-signup-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.css']
})
export class SignupPage {
  form: SignupForm;
  loading = false;
  serverError = '';

  constructor(
    private fb: NonNullableFormBuilder,  // ensures controls are typed non-null
    private api: ApiService,
    private router: Router,
    private authState: AuthStateService
  ) {
    this.form = this.fb.group({
      fullName: this.fb.control('', {
        validators: [Validators.required, Validators.minLength(2), Validators.maxLength(100)]
      }),
      username: this.fb.control('', {
        validators: [Validators.required, Validators.minLength(3), Validators.maxLength(30)]
      }),
      email: this.fb.control('', {
        validators: [Validators.required, Validators.email, Validators.maxLength(255)]
      }),
      password: this.fb.control('', {
        validators: [Validators.required, Validators.minLength(8), Validators.maxLength(64)]
      })
    });
  }

  // Shorthand accessor for template
  get f() { return this.form.controls; }

  submit(): void {
    this.serverError = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    // getRawValue gives you a strongly typed object matching the form definition
    const raw = this.form.getRawValue();

    const payload: SignupRequest = {
      fullName: raw.fullName,
      username: raw.username,
      email: raw.email,
      password: raw.password
    };

    this.api.signup(payload).pipe(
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
