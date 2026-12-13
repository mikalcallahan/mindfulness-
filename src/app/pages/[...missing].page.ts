import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { injectResponse } from '@analogjs/router/tokens';

@Component({
  imports: [RouterLink],
  template: `
    <h1>Page not found</h1>
    <p>This page doesn’t exist. <a routerLink="/">Return home</a></p>
  `,
})
export default class NotFoundComponent {
  constructor() {
    const response = injectResponse();
    if (response) response.statusCode = 404;
  }
}
