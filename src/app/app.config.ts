import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, Title } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi, withFetch, HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserIdInterceptor } from './core/interceptors/user-id.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(),
    // ↓ Enable HttpClient for API calls (standalone style)
    provideHttpClient(withInterceptorsFromDi(), withFetch()),
    Title,
    { provide: HTTP_INTERCEPTORS, useClass: UserIdInterceptor, multi: true }
  ]
};
