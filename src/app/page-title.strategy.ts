import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { pages, siteOrigin } from './site';

@Injectable()
export class PageTitleStrategy extends TitleStrategy {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(state: RouterStateSnapshot) {
    const path = state.url.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    const page = pages[path];
    const title = page?.title ?? 'Page not found — Mikal Callahan';
    const description = page?.description ?? 'This page does not exist.';
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: page ? 'index,follow' : 'noindex' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: path.startsWith('/thoughts/') ? 'article' : 'website' });
    this.meta.updateTag({ property: 'og:image', content: `${siteOrigin}/preview.png` });

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!page) {
      canonical?.remove();
      this.meta.removeTag('property="og:url"');
      return;
    }
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = siteOrigin + path;
    this.meta.updateTag({ property: 'og:url', content: siteOrigin + path });
  }
}
