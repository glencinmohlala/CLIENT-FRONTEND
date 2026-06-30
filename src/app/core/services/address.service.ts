import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Address {
  id?: number;
  label: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
}

@Injectable({ providedIn: 'root' })
export class AddressService {
  private api = 'http://localhost:8081/api/addresses';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Address[]> { return this.http.get<Address[]>(this.api); }
  add(address: Address): Observable<Address> { return this.http.post<Address>(this.api, address); }
  update(id: number, address: Address): Observable<Address> { return this.http.put<Address>(`${this.api}/${id}`, address); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.api}/${id}`); }
}
