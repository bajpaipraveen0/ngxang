import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'https://reqres.in/api'; // replace with your API

  constructor(private http: HttpClient) {}

  // 🔐 Login API
  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, credentials).pipe(
      tap((res: any) => {
        // Save token in localStorage
        localStorage.setItem('token', res.token);
      })
    );
  }

  // 📝 Register API
  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  // 🚪 Logout
  logout(): void {
    localStorage.removeItem('token');
  }

  // 🔍 Get Token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // ✅ Check Auth
  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}