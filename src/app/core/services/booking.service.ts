import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Booking } from '../models/booking.model';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private api = 'http://localhost:8081/api/bookings';

  constructor(private http: HttpClient) {}

  getMyBookings()               { return this.http.get<Booking[]>(this.api); }
  create(data: any)             { return this.http.post<Booking>(this.api, data); }
  cancel(id: number)            { return this.http.post(`${this.api}/${id}/cancel`, {}); }
}
