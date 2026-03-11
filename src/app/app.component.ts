import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, map, mergeMap, Subscription } from 'rxjs';
import { Title } from '@angular/platform-browser'
import { NavbarComponent } from './shared/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private title: Title
  ) {
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(() => {
        let r = this.route;
        while (r.firstChild) r = r.firstChild;
        return r;
      }),
      mergeMap(r => r.data),
      map(d => (d?.['title'] as string | undefined))
    ).subscribe(pageTitle => {
      this.title.setTitle(pageTitle ? `Microblog - ${pageTitle}` : 'Microblog');
    });
  }
}
