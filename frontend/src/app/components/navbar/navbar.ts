import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="navbar-brand">📱 Phone Accessories</div>
      <ul class="navbar-links">
        <li><a routerLink="/accessories" routerLinkActive="active">Accessoires</a></li>
        <li><a routerLink="/brands" routerLinkActive="active">Marques</a></li>
        <li><a routerLink="/categories" routerLinkActive="active">Catégories</a></li>
      </ul>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #1a73e8;
      padding: 1rem 2rem;
      color: white;
    }
    .navbar-brand { font-size: 1.4rem; font-weight: bold; }
    .navbar-links { display: flex; gap: 2rem; list-style: none; margin: 0; padding: 0; }
    .navbar-links a { color: white; text-decoration: none; font-size: 1rem; padding: 0.3rem 0.7rem; border-radius: 4px; }
    .navbar-links a.active { background: rgba(255,255,255,0.25); }
    .navbar-links a:hover { background: rgba(255,255,255,0.15); }
  `]
})
export class Navbar {}