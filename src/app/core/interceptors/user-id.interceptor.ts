import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthStateService } from '../auth-state.service';
import { environment } from '../../../environments/environment';

@Injectable()
export class UserIdInterceptor implements HttpInterceptor {

  constructor(private auth: AuthStateService) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const userId = this.auth.userId;

    // Only apply to our API base
    const isApi = req.url.startsWith(environment.apiBaseUrl);
    if (!isApi) return next.handle(req);

    // Parse path robustly (query-safe)
    let path = '';
    try {
      const u = new URL(req.url);
      path = u.pathname;
    } catch {
      // Fallback best-effort
      path = req.url.replace(environment.apiBaseUrl, '');
    }

    const isTweetCreate  = req.method === 'POST'   && /^\/api\/tweets$/.test(path);
    const isTweetDelete  = req.method === 'DELETE' && /^\/api\/tweets\/[^/]+$/.test(path);
    const isTweetRetweet = req.method === 'POST'   && /^\/api\/tweets\/[^/]+\/retweet$/.test(path);
    const isTweetLike    = req.method === 'POST'   && /^\/api\/tweets\/[^/]+\/like$/.test(path);
    const isFollow       = req.method === 'POST'   && /^\/api\/follow\/[^/]+$/.test(path);
    const isRefresh      = req.method === 'POST'   && /^\/api\/auth\/refresh-token$/.test(path);
    const isLogout       = req.method === 'POST'   && /^\/api\/auth\/logout$/.test(path);
    const isUserUpdate   = req.method === 'PUT'    && /^\/api\/users\/[^/]+$/.test(path);
    const isUserAvatar   = req.method === 'POST'   && /^\/api\/users\/[^/]+\/avatar$/.test(path);
    const isTimelineHome = req.method === 'GET'    && /^\/api\/timeline\/home$/.test(path);

    const needsHeader = isTweetCreate || isTweetDelete || isTweetRetweet || isTweetLike ||
                        isFollow || isRefresh || isLogout || isUserUpdate || isUserAvatar ||
                        isTimelineHome;

    // Always send cookies
    if (!needsHeader || !userId) {
      const withCreds = req.clone({ withCredentials: true });
      return next.handle(withCreds);
    }

    const cloned = req.clone({
      setHeaders: { 'X-User-Id': String(userId) },
      withCredentials: true
    });
    return next.handle(cloned);
  }
}