import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/api.service';
import { AuthStateService } from '../../../core/auth-state.service';
import { Router } from '@angular/router';
import { UserResponse } from '../../../models/user.model';

@Component({
  standalone: true,
  selector: 'app-avatar-page',
  imports: [CommonModule],
  templateUrl: './avatar.page.html',
  styleUrls: ['./avatar.page.css']
})
export class AvatarPage {
  file?: File;
  previewUrl = '';
  loading = false;
  serverError = '';

  constructor(
    public auth: AuthStateService,
    private api: ApiService,
    private router: Router
  ) { }

  get authUser(): UserResponse | null {
    return this.auth.authUser;
  }

  onFileChange(evt: Event) {
    const input = evt.target as HTMLInputElement;
    const f = input.files?.[0];
    if (!f) return;
    this.file = f;

    const reader = new FileReader();
    reader.onload = () => this.previewUrl = reader.result as string;
    reader.readAsDataURL(f);
  }

  upload(): void {
    this.serverError = '';
    if (!this.file) return;
    if (!this.auth.userId) {
      this.serverError = 'You must be logged in.';
      return;
    }
    this.loading = true;

    this.api.uploadAvatar(this.auth.userId, this.file).subscribe({
      next: () => {
        // Update session with new avatar
        // this.auth.setUser({
        //   ...(this.auth.authUser as any),
        //   profileImage
        // });
        this.loading = false;
        this.router.navigate(['/users/', this.auth.userId]);
      },
      error: (err) => {
        this.serverError = err?.error?.message || 'Upload failed.';
        this.loading = false;
      }
    });
  }

}