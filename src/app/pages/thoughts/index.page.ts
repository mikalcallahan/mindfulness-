import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-thoughts',
  imports: [RouterLink],
  template: `
    <header class="page-intro">
      <h1>Thoughts</h1>
    </header>
    <ul class="index-list" aria-label="Writing index">
      @for (thought of thoughts; track thought.path) {
        <li>
          <a class="index-row" [routerLink]="thought.path">
            <div>
              <h2>{{ thought.title }}</h2>
              <p class="index-description">{{ thought.summary }}</p>
            </div>
            <div class="index-meta">
              <span>{{ thought.kind }}</span>
              @if (thought.date) {
                <time [attr.datetime]="thought.date.iso">{{ thought.date.label }}</time>
              }
            </div>
          </a>
        </li>
      }
    </ul>
  `,
  styles: [`
    .index-list { border-block: 1px solid var(--line); }
    time { display: block; }
  `],
})
export default class ThoughtsComponent {
  thoughts = [
    { path: '/thoughts/analog-talk', title: 'Building with AnalogJS', kind: 'Talk', summary: 'My TypeScript Montreal talk on file-based routing, Markdown, and APIs in Angular.', date: { iso: '2024-04-25', label: 'April 25, 2024' } },
    { path: '/thoughts/on-stillness', title: 'On Stillness', kind: 'Reflection', summary: '“listen to the silence, the space between sounds, the plane between senses”' },
    { path: '/thoughts/de-tristesse', title: 'De tristesse', kind: 'Poetry', summary: '“I slept on you and watched the clouds dance in the back of my mind”' },
  ];
}
