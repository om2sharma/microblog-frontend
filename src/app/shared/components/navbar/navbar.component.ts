import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthStateService } from '../../../core/auth-state.service';
import { UserResponse } from '../../../models/user.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  dropdownOpen = false;

  constructor(
    public auth: AuthStateService,
    private router: Router
  ) {}

  get authUser(): UserResponse | null {
    return this.auth.authUser;
  }

  get initials(): string {
    const name = this.authUser?.fullName || this.authUser?.username || '';
    if (!name) return 'MB';
    const parts = (name || '').trim().split(/\s+/);
    const first = parts[0]?.[0] ?? '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
    return (first + last).toUpperCase() || 'MB';
  }

  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  closeDropdown(): void {
    this.dropdownOpen = false;
  }

  // Direct logout from Navbar (no logout page)
  onLogout(e: Event): void {
    e.preventDefault();
    this.closeDropdown();

    // Optimistically clear client state so UI updates instantly
    this.auth.logout();
    this.router.navigateByUrl('/login');

    // Notify server (cookies + X-User-Id handled by your interceptor)
    // this.api.logout().subscribe({
    //   next: () => this.router.navigateByUrl('/login'),
    //   error: () => this.router.navigateByUrl('/login')
    // });
  }

  // Close dropdown when clicking outside the menu/session area
  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    // Some browsers don't support composedPath on MouseEvent directly; cast defensively
    const path = (e.composedPath?.() ?? []) as Array<HTMLElement | EventTarget>;

    // Keep dropdown open if the click occured within .nav__session or .nav__menu
    const targetInside = path.some((el: any) =>
      el?.classList?.contains?.('nav__session') || el?.classList?.contains?.('nav__menu')
    );

    if (!targetInside && this.dropdownOpen) {
      this.dropdownOpen = false;
    }
  }
}
