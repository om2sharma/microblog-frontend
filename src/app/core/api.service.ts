import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { UserResponse } from '../models/user.model';
import {
  PageResponse,
  TweetRequest,
  TweetResponse,
  LikeToggleResponse,
  FollowResponse
} from '../models/tweet.model';

export interface SignupRequest {
  fullName: string;
  username: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
}

export interface UpdateUserRequest {
  fullName?: string;
  bio?: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  // ---- Health ----
  authHealth(): Observable<string> {
    return this.http.get(`${this.base}/api/auth`, { responseType: 'text' });
  }

  // ---- Auth ----
  signup(body: SignupRequest): Observable<UserResponse> {
    return this.http.post<UserResponse>(`${this.base}/api/auth/signup`, body);
  }

  login(body: LoginRequest): Observable<UserResponse> {
    return this.http.post<UserResponse>(`${this.base}/api/auth/login`, body);
  }

  refreshToken(): Observable<UserResponse> {
    return this.http.post<UserResponse>(`${this.base}/api/auth/refresh-token`, {});
  }

  // logout(): Observable<string> {
  //   return this.http.post(`${this.base}/api/auth/logout`, {}, { responseType: 'text' });
  // }

  // ---- Users ----
  getUser(userId: number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.base}/api/users/${userId}`);
  }

  updateUser(userId: number, req: UpdateUserRequest) {
    return this.http.put<UserResponse>(`${this.base}/api/users/${userId}`, req);
  }

  uploadAvatar(userId: number, file: File): Observable<void> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<void>(`${this.base}/api/users/${userId}/avatar`, form);
  }

  getUserStats(userId: number): Observable<Record<string, number>> {
    return this.http.get<Record<string, number>>(`${this.base}/api/users/${userId}/stats`);
  }

  // ---- Tweets ----
  createTweet(body: TweetRequest): Observable<TweetResponse> {
    return this.http.post<TweetResponse>(`${this.base}/api/tweets`, body);
  }

  getTweet(tweetId: number): Observable<TweetResponse> {
    return this.http.get<TweetResponse>(`${this.base}/api/tweets/${tweetId}`);
  }

  deleteTweet(tweetId: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/api/tweets/${tweetId}`);
  }

  getUserTweets(userId: number, page = 0, size = 20): Observable<PageResponse<TweetResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<TweetResponse>>(`${this.base}/api/tweets/user/${userId}`, { params });
  }

  retweet(tweetId: number): Observable<TweetResponse> {
    return this.http.post<TweetResponse>(`${this.base}/api/tweets/${tweetId}/retweet`, {});
  }

  // ---- Timeline / Explore / Hashtags ----
  homeTimeline(page = 0, size = 20): Observable<PageResponse<TweetResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<TweetResponse>>(`${this.base}/api/timeline/home`, { params });
  }

  explore(page = 0, size = 20): Observable<PageResponse<TweetResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<TweetResponse>>(`${this.base}/api/timeline/explore`, { params });
  }

  byHashtag(tag: string, page = 0, size = 20): Observable<PageResponse<TweetResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<TweetResponse>>(`${this.base}/api/hashtags/${encodeURIComponent(tag)}`, { params });
  }

  // ---- Social ----
  toggleLike(tweetId: number): Observable<LikeToggleResponse> {
    return this.http.post<LikeToggleResponse>(`${this.base}/api/tweets/${tweetId}/like`, {});
  }

  toggleFollow(targetUserId: number): Observable<FollowResponse> {
    return this.http.post<FollowResponse>(`${this.base}/api/follow/${targetUserId}`, {});
  }
}