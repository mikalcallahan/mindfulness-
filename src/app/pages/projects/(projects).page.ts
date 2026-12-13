import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { experienceList } from './index';
import { MomentFeatureComponent } from '../../shared/components/moment-feature/moment-feature.component';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, MomentFeatureComponent],
  template: `
    <header class="page-intro">
      <h1>Work</h1>
      <a class="text-link" href="/mikal-callahan-resume.pdf" download>Download résumé (PDF) <span aria-hidden="true">↓</span></a>
    </header>
    <section class="folio-section" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ul class="index-list">
        @for (job of experience; track job.company) {
          <li class="index-row">
            <div>
              <h3>{{ job.company }}</h3>
              <p class="index-description">{{ job.role }}</p>
              @if (job.summary) { <p class="index-description">{{ job.summary }}</p> }
            </div>
            <span class="index-meta" [class.current]="job.current">{{ job.dates }}</span>
          </li>
        }
      </ul>
    </section>
    <section class="folio-section" aria-labelledby="featured-title">
      <h2 id="featured-title">Projects</h2>
      <div>
        <app-moment-feature />
        <p class="index-description in-progress">I’m also working on PriceProphet.</p>
      </div>
    </section>
    <section id="experiments" class="folio-section" aria-labelledby="experiments-title" tabindex="-1">
      <h2 id="experiments-title">Experiments</h2>
      <ul class="index-list">
        <li>
          <h3>Interactive landscape</h3>
          <p class="index-description">A sunrise drawn with a Three.js shader. Tap the waves on the homepage to send a ripple across them.</p>
          <a class="text-link" routerLink="/">Try the landscape <span aria-hidden="true">→</span></a>
        </li>
        <li>
          <h3>Mindfulstreaming</h3>
          <p class="index-description">A music player for meditation.</p>
          <a class="text-link" href="https://mindfulstreaming.vercel.app/">Open player <span aria-hidden="true">↗</span></a>
        </li>
        <li>
          <h3>Quote experiments</h3>
          <p class="index-description">Three ways to pick a random quote, from a Swift script to a Scala CLI.</p>
          <a class="text-link" href="https://github.com/mikalcallahan/quotescript">Swift ↗</a>
          <a class="text-link" href="https://github.com/mikalcallahan/effectquote">TypeScript / Effect ↗</a>
          <a class="text-link" href="https://github.com/mikalcallahan/scalaquote">Scala ↗</a>
        </li>
        <li><a class="text-link" href="https://github.com/mikalcallahan?tab=repositories">More on GitHub <span aria-hidden="true">↗</span></a></li>
      </ul>
    </section>
  `,
  styles: [`
    li:first-child.index-row { padding-top: 0; }
    #experiments li + li { padding-top: 1.25rem; }
    #experiments li { padding-bottom: 0.75rem; }
    #experiments h3, #experiments p { margin-bottom: 0; }
    #experiments a { margin-right: 1rem; }
    .index-description + .index-description { margin-top: 0.65rem; max-width: 54ch; }
    .in-progress { margin: 1rem 0 0; }
  `],
})
export default class ProjectsComponent {
  experience = experienceList;
}
