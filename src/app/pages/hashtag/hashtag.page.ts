import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { PageResponse, TweetResponse } from '../../models/tweet.model';

@Component({
  standalone: true,
  selector: 'app-hashtag-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './hashtag.page.html',
  styleUrls: ['./hashtag.page.css']
})
export class HashtagPage implements OnInit {
  tag!: string;
  page?: PageResponse<TweetResponse>;

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit(): void {
    this.tag = this.route.snapshot.paramMap.get('tag') || '';
    this.api.byHashtag(this.tag, 0, 20).subscribe({ next: (p) => this.page = p });
  }
}