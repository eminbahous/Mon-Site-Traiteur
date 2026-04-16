// src/app/app.ts
import { Component } from '@angular/core';
import { HeaderComponent } from './component/header/header';
import { FooterComponent } from './component/footer/footer';
import { HomeComponent } from './pages/home/home.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, HomeComponent],
  template: `
    <app-header></app-header>
    <main>
      <app-home></app-home>
    </main>
    <app-footer></app-footer>
  `,
})
export class App {}
