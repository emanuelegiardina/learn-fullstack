import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private username: string | null = null;

  constructor(private http: HttpClient) {}

  private api_register = 'http://localhost:8080/auth';

  register(username: string, password: string): Observable<any> {
    return this.http.post(`${this.api_register}/register`, { username, password });
  }

  login(username: string, password: string) {
    return this.http.post<any>('http://localhost:8080/auth/login', {
      username,
      password
    });
  }

  loginSuccess(username: string) {
    this.username = username;
    localStorage.setItem('username', username);
  }

  logout() {
    this.username = null;
    localStorage.removeItem('username');
  }

  isLogged(): boolean {
    return this.username !== null || localStorage.getItem('username') !== null;
  }

  getUsername(): string | null {
    return this.username ?? localStorage.getItem('username');
  }
}
