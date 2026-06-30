import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { BookingService } from '../../core/services/booking.service';
import { Booking } from '../../core/models/booking.model';

@Component({
  selector: 'app-dashboard',
  imports: [NavbarComponent, RouterLink],
  template: `
    <app-navbar />
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h5 class="mb-0">My Bookings</h5>
        <a routerLink="/new-booking" class="btn btn-sm text-white fw-semibold" style="background:#27ae60">
          + Book Collection
        </a>
      </div>

      @if (error) {
        <div class="alert alert-danger alert-dismissible py-2 small">
          {{ error }}
          <button type="button" class="btn-close" (click)="error=''"></button>
        </div>
      }

      @if (bookings.length === 0) {
        <div class="text-center py-5">
          <div style="font-size:3rem">📦</div>
          <p class="text-muted mt-3">You have no bookings yet.</p>
          <a routerLink="/new-booking" class="btn text-white" style="background:#27ae60">Book Your First Collection</a>
        </div>
      }

      @for (b of bookings; track b.id) {
        <div class="card mb-3 shadow-sm">
          <div class="card-body d-flex justify-content-between align-items-center">
            <div>
              <p class="fw-semibold mb-1">{{ b.address }}</p>
              <p class="text-muted small mb-0">Collection date: {{ b.collectionDate }}</p>
            </div>
            <div class="d-flex align-items-center gap-3">
              <span [class]="badgeClass(b.status)">{{ b.status }}</span>
              @if (b.status === 'PENDING') {
                <button class="btn btn-sm btn-outline-danger" (click)="cancel(b.id)">Cancel</button>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class DashboardComponent implements OnInit {
  bookings: Booking[] = [];
  error = '';

  constructor(private bookingService: BookingService) {}

  ngOnInit() { this.load(); }
  load() { this.bookingService.getMyBookings().subscribe(b => this.bookings = b); }

  cancel(id: number) {
    if (confirm('Cancel this booking?')) {
      this.bookingService.cancel(id).subscribe({
        next: () => this.load(),
        error: (err) => this.error = err?.error?.message ?? 'Failed to cancel booking.'
      });
    }
  }

  badgeClass(status: string) {
    const map: any = { PENDING: 'badge bg-warning text-dark', CONFIRMED: 'badge bg-success', COMPLETED: 'badge bg-primary', CANCELLED: 'badge bg-danger' };
    return map[status] ?? 'badge bg-secondary';
  }
}
