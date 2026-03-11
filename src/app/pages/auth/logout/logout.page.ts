import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/api.service';
import { AuthStateService } from '../../../core/auth-state.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-logout-page',
  imports: [CommonModule],
  templateUrl: './logout.page.html',
  styleUrls: ['./logout.page.css']
})
export class LogoutPage {
  loading = false;
  serverError = '';
  message = '';

  constructor(
    private api: ApiService,
    private authState: AuthStateService,
    private router: Router
  ) {}

  logout(): void {
    this.serverError = '';
    this.message = '';
    this.loading = true;

    // Optimistic logout for instant UI update
    this.authState.logout();

    this.api.logout().subscribe({
      next: (text) => {
        // Clear client session
        this.authState.logout();
        this.message = text || 'Logout Successfull';
        this.loading = false;
        // Optionally navigate to home
        this.router.navigateByUrl('/');
      },
      error: (err) => {
        // Client is already logged out; keep user on home
        this.message = 'Logout Successfull';
        this.loading = false;
        this.router.navigateByUrl('/');
      }
    });
  }
}
