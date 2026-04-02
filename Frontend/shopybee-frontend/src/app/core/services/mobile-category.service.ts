import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MobileCategory } from '../models/mobile-category.model';

@Injectable({ providedIn: 'root' })
export class MobileCategoryService {
  private baseUrl = `${environment.apiBaseUrl}/mobile-category`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<MobileCategory[]> {
    return this.http.get<MobileCategory[]>(`${this.baseUrl}/get-all`);
  }

  create(brand: MobileCategory): Observable<MobileCategory> {
    return this.http.post<MobileCategory>(`${this.baseUrl}/create`, brand);
  }

  update(brand: MobileCategory): Observable<MobileCategory> {
    return this.http.put<MobileCategory>(`${this.baseUrl}/update`, brand);
  }
}
