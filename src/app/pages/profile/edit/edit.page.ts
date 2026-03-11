import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
  FormGroup,
  FormControl
} from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../core/api.service';
import { AuthStateService } from '../../../core/auth-state.service';

@Component({
  standalone: true,
  selector: 'app-profile-edit-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit.page.html',
  styleUrls: ['./edit.page.css']
})
export class EditPage {
  loading = false;
  serverError = '';

  // Declare first; initialize later in ngOnInit()
  form!: FormGroup<{
    fullName: FormControl<string>;
    bio: FormControl<string>;
  }>;

  get f() {
    return this.form.controls;
  }

  constructor(
    private fb: NonNullableFormBuilder,
    private api: ApiService,
    private router: Router,
    public auth: AuthStateService
  ) {
    // Create the form after DI has set fb
    this.form = this.fb.group({
      fullName: this.fb.control('', {
        validators: [Validators.minLength(2), Validators.maxLength(100)]
      }),
      bio: this.fb.control('', {
        validators: [Validators.maxLength(160)]
      })
    });

    // Pre-fill with current values if we have a session
    if (this.auth.authUser) {
      this.form.patchValue({
        fullName: this.auth.authUser.fullName ?? '',
        bio: this.auth.authUser.bio ?? ''
      });
    }
  }

  submit(): void {
    this.serverError = '';

    // If you added `userId` getter in AuthStateService, this works:
    if (!this.auth.userId) {
      this.serverError = 'You must be logged in.';
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    const raw = this.form.getRawValue();

    this.api.updateUser(this.auth.userId, {
      fullName: raw.fullName ?? undefined,
      bio: raw.bio ?? undefined
    }).subscribe({
      next: (updated) => {
        // Keep auth state in sync
        this.auth.setUser({
          ...(this.auth.authUser as any),
          fullName: updated.fullName,
          bio: updated.bio
        });
        this.loading = false;
        this.router.navigate(['/users', updated.id]);
      },
      error: (err) => {
        this.serverError = err?.error?.message || 'Update failed.';
        this.loading = false;
      }
    });
  }
}
