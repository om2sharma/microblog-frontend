import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/api.service';
import { AuthStateService } from '../../../core/auth-state.service';

@Component({
  standalone: true,
  selector: 'app-refresh-page',
  imports: [CommonModule],
  templateUrl: './refresh.page.html',
  styleUrls: ['./refresh.page.css']
})
export class RefreshPage {
  loading = false;
  serverError = '';
  resultJson = '';

  constructor(
    private api: ApiService,
    private authState: AuthStateService
  ) {}

  refresh(): void {
    this.serverError = '';
    this.resultJson = '';
    this.loading = true;

    this.api.refreshToken().subscribe({
      next: (user) => {
        this.authState.setUser(user);  // keep in sync
        this.resultJson = JSON.stringify(user, null, 2);
        this.loading = false;
      },
      error: (err) => {
        this.serverError = err?.error?.message || 'Refresh failed.';
        this.loading = false;
      }
    });
  }
}