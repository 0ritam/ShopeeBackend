import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Mobile } from '../models/mobile.model';

@Injectable({ providedIn: 'root' })
export class MobileService {
  private baseUrl = `${environment.apiBaseUrl}/mobiles`;

  constructor(private http: HttpClient) {}

  getAllByBrandId(brandId: number): Observable<Mobile[]> {
    return this.http.get<Mobile[]>(`${this.baseUrl}/getAll/${brandId}`);
  }

  create(mobile: Mobile): Observable<Mobile> {
    return this.http.post<Mobile>(`${this.baseUrl}/create`, mobile);
  }

  update(mobile: Mobile): Observable<Mobile> {
    return this.http.put<Mobile>(`${this.baseUrl}/update`, mobile);
  }
}
