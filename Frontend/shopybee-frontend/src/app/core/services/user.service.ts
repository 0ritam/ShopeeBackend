import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, LoginRequest, RegisterRequest } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private baseUrl = `${environment.apiBaseUrl}/user`;

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<string> {
    return this.http.post(`${this.baseUrl}/login`, credentials, {
      responseType: 'text'
    });
  }

  register(user: RegisterRequest): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/register`, user);
  }

  getById(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/get-by-id/${id}`);
  }
}
