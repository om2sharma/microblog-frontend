import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../../core/api.service';
import { switchMap } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-profile-view-page',
  imports: [CommonModule],
  templateUrl: './view.page.html',
  styleUrls: ['./view.page.css']
})
export class ViewPage {
  loading = true;
  user: any = null;
  stats: Record<string, number> = {};

  constructor(
    private route: ActivatedRoute,
    private api: ApiService
  ) {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('userId'));
        this.loading = true;
        return this.api.getUser(id);
      })
    ).subscribe({
      next: (usr) => {
        this.user = usr;
        this.loading = false;

        // Only after user loads, load stats
        this.loadStats(usr.id);
      },
      error: () => { this.loading = false; }
    });
  }

  private loadStats(id: number) {
    this.api.getUserStats(id).subscribe({
      next: (s) => this.stats = s,
      error: () => { }
    });
  }
}
