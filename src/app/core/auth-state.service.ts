import { Injectable, signal, computed, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';
import { UserResponse } from '../models/user.model';

const STORAGE_KEY = 'mb_user';

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private _userSig = signal<UserResponse | null>(null);
  private readonly isBrowser: boolean;

  // Derived/computed values
  readonly userSig = computed(() => this._userSig());
  readonly isAuthenticatedSig = computed(() => !!this._userSig());

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);

    // Only touch storage on the browser
    if (this.isBrowser && environment.rememberSession) {
      this.loadFromStorage();
    } else if (this.isBrowser) {
      // In dev, clear any prior persisted user when not remembering
      try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    }
  }

  // Non-signal getters
  get authUser(): UserResponse | null { return this._userSig(); }
  get isAuthenticated(): boolean { return !!this._userSig(); }

  get userId(): number | null {
    return this._userSig()?.id ?? null;
  }

  setUser(user: UserResponse | null): void {
    this._userSig.set(user);
    if (!this.isBrowser) return;

    try {
      if (environment.rememberSession && user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch { /* ignore storage errors (quota, privacy, etc.) */ }
  }

  logout(): void {
    this._userSig.set(null);
    if (!this.isBrowser) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  }

  private loadFromStorage(): void {
    if (!this.isBrowser) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.id === 'number') {
        this._userSig.set(parsed as UserResponse);
      }
    } catch { /* ignore parse/storage errors */ }
  }
}