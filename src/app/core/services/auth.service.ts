import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:8081/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  register(data: any) { return this.http.post(`${this.api}/register`, data); }

  login(email: string, password: string) {
    return this.http.post<any>(`${this.api}/login`, { email, password }).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('name', res.name);
        localStorage.setItem('email', res.email);
      })
    );
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  getName(): string  { return localStorage.getItem('name') ?? ''; }
  getEmail(): string { return localStorage.getItem('email') ?? ''; }
  isLoggedIn(): boolean { return !!localStorage.getItem('token'); }

  getProfilePicture(): string | null { return localStorage.getItem('profilePicture'); }
  setProfilePicture(base64: string) { localStorage.setItem('profilePicture', base64); }
  removeProfilePicture() { localStorage.removeItem('profilePicture'); }
}
