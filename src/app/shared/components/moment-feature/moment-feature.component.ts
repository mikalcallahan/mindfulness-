import { Component } from '@angular/core';

@Component({
  selector: 'app-moment-feature',
  standalone: true,
  template: `
    <article class="moment">
      <div class="details">
        <h3>Moment</h3>
        <p>I built Moment for quiet meditation on iPhone and Apple Watch. Set a timer, sit, and listen for the chime. You can save your minutes to Apple Health. Moment collects no data.</p>
        <a class="text-link" href="https://apps.apple.com/ca/app/moment-meditation/id6590602340" target="_blank" rel="noopener noreferrer">App Store <span aria-hidden="true">↗</span></a>
      </div>
      <img src="/moment.webp" alt="" width="192" height="192" loading="lazy" />
    </article>
  `,
  styles: [`
    .moment {
      display: grid;
      grid-template-columns: minmax(0, 1fr) clamp(3.5rem, 10vw, 6rem);
      align-items: start;
      gap: 1rem;
    }
    img { width: 100%; border: 1px solid var(--line); border-radius: 22%; }
    h3 { margin-bottom: 0.2rem; }
    p { color: var(--muted); max-width: 50ch; margin-bottom: 0.45rem; }
  `],
})
export class MomentFeatureComponent {}
