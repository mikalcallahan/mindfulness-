import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { pages } from '../../../site';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="analog-markdown">
      <h1>AnalogJS Talk</h1>
      <p>
        Given April 25, 2024 at
        <a
          href="https://www.meetup.com/typescript-montreal/events/299070954/"
          target="_blank"
          >TypeScript Montreal</a
        >
      </p>
      <ul>
        @for (chapter of chapters; track chapter.path) {
          <li>
            <a [routerLink]="chapter.path">{{ chapter.title }}</a>
          </li>
        }
      </ul>
    </div>
  `,
})
export default class AnalogTalkContentsPage {
  readonly chapters = Object.entries(pages)
    .filter(([path]) => path.startsWith('/thoughts/analog-talk/'))
    .map(([path, page]) => ({ path, title: page.title }));
}
