import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  template: `
    <nav class="navbar navbar-dark px-4" style="background:#27ae60">
      <a class="navbar-brand fw-bold" routerLink="/dashboard">♻️ GC Client Portal</a>
      <div class="d-flex align-items-center gap-3">
        <span class="text-white small">Hello, {{ auth.getName() }}</span>
        <div class="dropdown">
          <button class="btn p-0 border-0 bg-transparent" data-bs-toggle="dropdown" aria-expanded="false">
            @if (auth.getProfilePicture()) {
              <img [src]="auth.getProfilePicture()" class="avatar-img" alt="Profile" />
            } @else {
              <div class="avatar-initials">{{ getInitials() }}</div>
            }
          </button>
          <ul class="dropdown-menu dropdown-menu-end mt-2">
            <li><a class="dropdown-item" routerLink="/profile"><i class="bi bi-person me-2"></i>Manage Profile</a></li>
            <li><a class="dropdown-item" routerLink="/saved-addresses"><i class="bi bi-geo-alt me-2"></i>Saved Addresses</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><button class="dropdown-item text-danger" (click)="auth.logout()"><i class="bi bi-box-arrow-right me-2"></i>Logout</button></li>
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .avatar-img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid white;
      cursor: pointer;
    }
    .avatar-initials {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: white;
      color: #27ae60;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.9rem;
      cursor: pointer;
      border: 2px solid white;
    }
    .avatar-initials:hover, .avatar-img:hover {
      opacity: 0.85;
    }
  `]
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}

  getInitials(): string {
    const name = this.auth.getName();
    if (!name) return '?';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  }
}
