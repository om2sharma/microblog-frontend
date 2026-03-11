import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../core/api.service';
import { TweetResponse } from '../../../models/tweet.model';

@Component({
  standalone: true,
  selector: 'app-tweet-view-page',
  imports: [CommonModule],
  templateUrl: './view.page.html',
  styleUrls: ['./view.page.css']
})
export class ViewPage implements OnInit {
  tweetId!: number;
  tweet?: TweetResponse;

  constructor(private route: ActivatedRoute, private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.tweetId = Number(this.route.snapshot.paramMap.get('tweetId'));
    this.load();
  }

  load(): void {
    this.api.getTweet(this.tweetId).subscribe({ next: (t) => this.tweet = t });
  }

  like(): void {
    this.api.toggleLike(this.tweetId).subscribe();
  }

  retweet(): void {
    this.api.retweet(this.tweetId).subscribe({ next: () => this.router.navigateByUrl('/') });
  }

  delete(): void {
    this.api.deleteTweet(this.tweetId).subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: () => {}
    });
  }
}