import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api.service';
import { PageResponse, TweetResponse } from '../../models/tweet.model';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-explore-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './explore.page.html',
  styleUrls: ['./explore.page.css']
})
export class ExplorePage implements OnInit {
  page?: PageResponse<TweetResponse>;
  constructor(private api: ApiService) {}
  ngOnInit(): void {
    this.api.explore(0, 20).subscribe({ next: (p) => this.page = p });
  }
}