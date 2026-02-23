import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private apiUrl = 'http://localhost:3000/auth/login';
  constructor(private http: HttpClient) {}

  adminLogin(username: string, password: string) {
    return this.http.post(this.apiUrl, { username, password });
  }
}
