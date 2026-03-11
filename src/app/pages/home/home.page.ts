import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  NonNullableFormBuilder,
  Validators,
  FormGroup,
  FormControl
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { PageResponse, TweetResponse } from '../../models/tweet.model';

@Component({
  standalone: true,
  selector: 'app-home-page',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.css']
})
export class HomePage implements OnInit {
  timeline?: PageResponse<TweetResponse>;
  posting = false;

  // ❌ Remove the initializer that used this.fb here
  // postForm = this.fb.group({ ... });

  // ✅ Declare first; assign in ngOnInit()
  postForm!: FormGroup<{
    content: FormControl<string>;
  }>;

  constructor(
    private fb: NonNullableFormBuilder,
    private api: ApiService
  ) {}

  ngOnInit(): void {
    // ✅ Create the form after DI has provided fb
    this.postForm = this.fb.group({
      content: this.fb.control('', {
        validators: [Validators.required, Validators.maxLength(280)]
      })
    });

    this.load(0);
  }

  load(page: number): void {
    this.api.homeTimeline(page, 20).subscribe({
      next: (p) => (this.timeline = p)
    });
  }

  post(): void {
    if (this.postForm.invalid) return;
    this.posting = true;

    this.api.createTweet({ content: this.postForm.value.content! }).subscribe({
      next: () => {
        this.posting = false;
        this.postForm.reset();
        this.load(0);
      },
      error: () => {
        this.posting = false;
      }
    });
  }

  like(t: TweetResponse): void {
    this.api.toggleLike(t.id).subscribe();
  }

  retweet(t: TweetResponse): void {
    this.api.retweet(t.id).subscribe({ next: () => this.load(0) });
  }
}