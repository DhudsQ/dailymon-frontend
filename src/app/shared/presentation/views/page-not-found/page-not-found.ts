import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-page-not-found',
  imports: [TranslatePipe, MatButton],
  templateUrl: './page-not-found.html',
  styleUrl: './page-not-found.css',
})
export class PageNotFound {
  protected invalidPath: string = '';
  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);

  /**
   * Lifecycle hook that is called after data-bound properties are initialized.
   * Extracts the invalid path from the route snapshot.
   */
  ngOnInit(): void {
    this.invalidPath = this.route.snapshot.url.map((url) => url.path).join('/');
  }

  /**
   * Navigates to the home page.
   */
  protected navigateToHome(): void {
    this.router.navigate(['home']).then();
  }
}
