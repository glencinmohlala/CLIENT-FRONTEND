import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  imports: [NavbarComponent, FormsModule],
  template: `
    <app-navbar />
    <div class="container mt-4" style="max-width: 600px;">
      <h5 class="mb-4">Manage Profile</h5>

      @if (success) {
        <div class="alert alert-success alert-dismissible py-2 small">
          {{ success }}
          <button type="button" class="btn-close" (click)="success=''"></button>
        </div>
      }
      @if (error) {
        <div class="alert alert-danger alert-dismissible py-2 small">
          {{ error }}
          <button type="button" class="btn-close" (click)="error=''"></button>
        </div>
      }

      <div class="card shadow-sm mb-4">
        <div class="card-body text-center py-4">
          <div class="position-relative d-inline-block mb-3">
            @if (auth.getProfilePicture()) {
              <img [src]="auth.getProfilePicture()" class="profile-img" alt="Profile" />
            } @else {
              <div class="profile-initials">{{ getInitials() }}</div>
            }
            <label class="upload-btn" for="avatarUpload">
              <i class="bi bi-camera-fill"></i>
            </label>
            <input type="file" id="avatarUpload" accept="image/*" hidden (change)="onFileSelected($event)" />
          </div>
          @if (auth.getProfilePicture()) {
            <div>
              <button class="btn btn-sm btn-outline-danger" (click)="removePicture()">Remove Picture</button>
            </div>
          }
        </div>
      </div>

      <div class="card shadow-sm">
        <div class="card-body">
          <h6 class="mb-3">Personal Details</h6>
          <div class="mb-3">
            <label class="form-label small text-muted">Full Name</label>
            <input type="text" class="form-control" [(ngModel)]="name" />
          </div>
          <div class="mb-3">
            <label class="form-label small text-muted">Email</label>
            <input type="email" class="form-control" [value]="email" disabled />
            <div class="form-text">Email cannot be changed.</div>
          </div>
          <div class="mb-3">
            <label class="form-label small text-muted">Phone Number</label>
            <input type="tel" class="form-control" [(ngModel)]="phone" placeholder="e.g. 071 234 5678" />
          </div>
          <button class="btn text-white w-100" style="background:#27ae60" (click)="saveProfile()" [disabled]="saving">
            {{ saving ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-img {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #27ae60;
    }
    .profile-initials {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: #27ae60;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 2rem;
      border: 3px solid #27ae60;
    }
    .upload-btn {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #27ae60;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: 2px solid white;
      font-size: 0.85rem;
    }
    .upload-btn:hover {
      background: #219a52;
    }
  `]
})
export class ProfileComponent implements OnInit {
  name = '';
  email = '';
  phone = '';
  saving = false;
  success = '';
  error = '';

  constructor(public auth: AuthService, private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('http://localhost:8081/api/profile').subscribe({
      next: (profile) => {
        this.name = profile.name ?? '';
        this.email = profile.email ?? '';
        this.phone = profile.phone ?? '';
      },
      error: () => this.error = 'Failed to load profile.'
    });
  }

  getInitials(): string {
    const n = this.name || this.auth.getName();
    if (!n) return '?';
    const parts = n.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return parts[0][0].toUpperCase();
  }

  saveProfile() {
    this.saving = true;
    this.success = '';
    this.error = '';
    this.http.put<any>('http://localhost:8081/api/profile', { name: this.name, phone: this.phone }).subscribe({
      next: (updated) => {
        this.saving = false;
        this.success = 'Profile updated successfully.';
        localStorage.setItem('name', updated.name);
      },
      error: () => {
        this.saving = false;
        this.error = 'Failed to update profile.';
      }
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.auth.setProfilePicture(reader.result as string);
    reader.readAsDataURL(file);
  }

  removePicture() {
    this.auth.removeProfilePicture();
  }
}
