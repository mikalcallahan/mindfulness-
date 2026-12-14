import { Component, isDevMode } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  host: {
    '[attr.data-type]': 'preview ? type : "medium-accents"',
    '[style.--button-radius]': 'preview ? radius + "px" : null',
  },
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
    @if (preview) {
      <aside class="tuner" aria-label="Design preview">
        <label>Type
          <select #font (change)="type = font.value">
            <option value="sans" [selected]="type === 'sans'">Geist (current site)</option>
            <option value="original" [selected]="type === 'original'">Original (browser serif)</option>
            <option value="accents" [selected]="type === 'accents'">Mono accents</option>
            <option value="medium-accents" [selected]="type === 'medium-accents'">Mono accents (medium)</option>
            <option value="compact-accents" [selected]="type === 'compact-accents'">Mono accents (smaller)</option>
            <option value="mono" [selected]="type === 'mono'">Full mono</option>
          </select>
        </label>
        <label>
          Button radius
          <input #slider type="range" min="0" max="32" [value]="radius" (input)="radius = slider.valueAsNumber" aria-describedby="radius-value" />
        </label>
        <output id="radius-value">{{ radius }}px</output>
      </aside>
    }
  `,
  styles: `
    .tuner {
      max-width: calc(100% - 2rem);
      flex-wrap: wrap;
      font-family: "Geist Variable", sans-serif;
      position: fixed;
      z-index: 20;
      right: 1rem;
      bottom: 1rem;
      display: flex;
      align-items: center;
      gap: 0.7rem;
      padding: 0.55rem 0.8rem;
      border: 1px solid var(--line);
      border-radius: 0.7rem;
      background: color-mix(in srgb, var(--background) 92%, transparent);
      color: var(--muted);
      font-size: 0.75rem;
      backdrop-filter: blur(8px);
    }
    label { display: flex; align-items: center; gap: 0.5rem; }
    select { font: inherit; color: var(--text); background: var(--surface); border: 0; padding: 0.3rem; }
    input { width: min(7rem, 27vw); accent-color: var(--text); }
    output { min-width: 2.6rem; color: var(--text); font-variant-numeric: tabular-nums; }
  `,
})
export class App {
  readonly preview = isDevMode();
  type = 'medium-accents';
  radius = 10;
}
