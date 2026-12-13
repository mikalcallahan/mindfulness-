import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <navbar />
    <main id="main-content" class="content site-container" tabindex="-1">
      <router-outlet />
    </main>
    <footer class="site-footer site-container">
      <a href="mailto:mikal.callahan@icloud.com">mikal.callahan&#64;icloud.com</a>
      <a href="/mikal-callahan-resume.pdf" download>Download résumé (PDF)</a>
    </footer>
  `,

})
export class App {}
