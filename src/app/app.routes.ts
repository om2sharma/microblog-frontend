import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    canMatch: [authGuard],
    loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage),
    data: { title: 'Home' }
  },

  // Auth (guest-only)
  {
    path: 'login',
    canMatch: [guestGuard],
    loadComponent: () => import('./pages/auth/login/login.page').then(m => m.LoginPage),
    data: { title: 'Login' }
  },
  {
    path: 'signup',
    canMatch: [guestGuard],
    loadComponent: () => import('./pages/auth/signup/signup.page').then(m => m.SignupPage),
    data: { title: 'Signup' }
  },
  // {
  //   path: 'refresh',
  //   canMatch: [guestGuard],
  //   loadComponent: () => import('./pages/auth/refresh/refresh.page').then(m => m.RefreshPage),
  //   data: { title: 'Refresh' }
  // },

  // Profile & Settings (auth-only)
  {
    path: 'users/:userId',
    canMatch: [authGuard],
    loadComponent: () => import('./pages/profile/view/view.page').then(m => m.ViewPage),
    data: { title: 'Profile' }
  },
  {
    path: 'settings/profile',
    canMatch: [authGuard],
    loadComponent: () => import('./pages/profile/edit/edit.page').then(m => m.EditPage),
    data: { title: 'Edit Profile' }
  },
  {
    path: 'settings/avatar',
    canMatch: [authGuard],
    loadComponent: () => import('./pages/profile/avatar/avatar.page').then(m => m.AvatarPage),
    data: { title: 'Change Avatar' }
  },

  // Tweets / Explore / Hashtag (auth-only)
  {
    path: 'tweets/:tweetId',
    canMatch: [authGuard],
    loadComponent: () => import('./pages/tweet/view/view.page').then(m => m.ViewPage),
    data: { title: 'Tweet' }
  },
  {
    path: 'explore',
    canMatch: [authGuard],
    loadComponent: () => import('./pages/explore/explore.page').then(m => m.ExplorePage),
    data: { title: 'Explore' }
  },
  {
    path: 'hashtag/:tag',
    canMatch: [authGuard],
    loadComponent: () => import('./pages/hashtag/hashtag.page').then(m => m.HashtagPage),
    data: { title: 'Hashtag' }
  },

  // Wildcard: redirect unknown routes to home (will be gated by authGuard)
  { path: '**', redirectTo: '' }
];