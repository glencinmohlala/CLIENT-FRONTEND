import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { BookingService } from '../../core/services/booking.service';

@Component({
  selector: 'app-new-booking',
  imports: [NavbarComponent, FormsModule],
  template: `
    <app-navbar />
    <div class="container mt-4" style="max-width:600px">
      <h5 class="mb-4">Book a Garbage Collection</h5>

      @if (error) {
        <div class="alert alert-danger py-2 small">{{ error }}</div>
      }

      <div class="card shadow-sm">
        <div class="card-body p-4">
          <div class="mb-3">
            <label class="form-label">Collection Address</label>
            <input class="form-control" [(ngModel)]="form.address" placeholder="123 Main Street, City">
          </div>
          <div class="mb-3">
            <label class="form-label">Preferred Collection Date</label>
            <input type="date" class="form-control" [(ngModel)]="form.collectionDate" [min]="today">
          </div>
          <div class="mb-4">
            <label class="form-label">Notes (optional)</label>
            <textarea class="form-control" rows="3" [(ngModel)]="form.notes"
                      placeholder="Any special instructions..."></textarea>
          </div>
          <div class="d-flex gap-2">
            <button class="btn text-white fw-semibold" style="background:#27ae60"
                    (click)="submit()" [disabled]="loading">
              {{ loading ? 'Booking...' : 'Confirm Booking' }}
            </button>
            <button class="btn btn-outline-secondary" (click)="router.navigate(['/dashboard'])">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class NewBookingComponent {
  form = { address: '', collectionDate: '', notes: '' };
  error = '';
  loading = false;
  today = new Date().toISOString().split('T')[0];

  constructor(public router: Router, private bookingService: BookingService) {}

  submit() {
    if (!this.form.address || !this.form.collectionDate) {
      this.error = 'Address and date are required.';
      return;
    }
    this.loading = true;
    this.error = '';
    this.bookingService.create(this.form).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => { this.error = 'Failed to create booking. Please try again.'; this.loading = false; }
    });
  }
}
