import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center" style="background:#f0f4f0">
      <div class="card shadow-lg" style="width:420px; border-radius:16px;">
        <div class="card-body p-5">
          <div class="text-center mb-4">
            <div style="font-size:2.5rem">♻️</div>
            <h4 class="fw-bold mt-2">Client Portal</h4>
            <p class="text-muted small">Garbage Collection Booking</p>
          </div>
          @if (error) {
            <div class="alert alert-danger py-2 small">{{ error }}</div>
          }
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" [(ngModel)]="email" placeholder="you@example.com">
          </div>
          <div class="mb-4">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" [(ngModel)]="password" placeholder="••••••••"
                   (keyup.enter)="login()">
          </div>
          <button class="btn w-100 fw-semibold text-white" style="background:#27ae60"
                  (click)="login()" [disabled]="loading">
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
          <p class="text-center text-muted small mt-3">
            Don't have an account? <a routerLink="/register">Register</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    if (!this.email || !this.password) { this.error = 'Please fill in all fields.'; return; }
    this.loading = true;
    this.error = '';
    this.auth.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => { this.error = 'Invalid email or password.'; this.loading = false; }
    });
  }
}
