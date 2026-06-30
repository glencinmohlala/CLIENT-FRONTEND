import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center" style="background:#f0f4f0">
      <div class="card shadow-lg" style="width:420px; border-radius:16px;">
        <div class="card-body p-5">
          <div class="text-center mb-4">
            <div style="font-size:2.5rem">♻️</div>
            <h4 class="fw-bold mt-2">Create Account</h4>
            <p class="text-muted small">Start booking garbage collection</p>
          </div>
          @if (error) {
            <div class="alert alert-danger py-2 small">{{ error }}</div>
          }
          @if (success) {
            <div class="alert alert-success py-2 small">{{ success }}</div>
          }
          <div class="mb-3">
            <label class="form-label">Full Name</label>
            <input class="form-control" [(ngModel)]="form.name" placeholder="John Doe">
          </div>
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" [(ngModel)]="form.email" placeholder="you@example.com">
          </div>
          <div class="mb-3">
            <label class="form-label">Phone</label>
            <input class="form-control" [(ngModel)]="form.phone" placeholder="0712345678">
          </div>
          <div class="mb-4">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" [(ngModel)]="form.password" placeholder="••••••••">
          </div>
          <button class="btn w-100 fw-semibold text-white" style="background:#27ae60"
                  (click)="register()" [disabled]="loading">
            {{ loading ? 'Creating account...' : 'Register' }}
          </button>
          <p class="text-center text-muted small mt-3">
            Already have an account? <a routerLink="/login">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  form = { name: '', email: '', phone: '', password: '' };
  error = '';
  success = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    if (!this.form.name || !this.form.email || !this.form.password) {
      this.error = 'Name, email and password are required.';
      return;
    }
    this.loading = true;
    this.error = '';
    this.auth.register(this.form).subscribe({
      next: () => {
        this.success = 'Account created! Redirecting to login...';
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Registration failed. Please try again.';
        this.loading = false;
      }
    });
  }
}
