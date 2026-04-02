import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Address } from '../models/address.model';

@Injectable({ providedIn: 'root' })
export class AddressService {
  private baseUrl = `${environment.apiBaseUrl}/address`;

  constructor(private http: HttpClient) {}

  getByUserId(userId: number): Observable<Address[]> {
    return this.http.get<Address[]>(`${this.baseUrl}/get-by-user-id/${userId}`);
  }

  create(address: Address): Observable<Address> {
    return this.http.post<Address>(`${this.baseUrl}/create`, address);
  }

  update(address: Address): Observable<Address> {
    return this.http.put<Address>(`${this.baseUrl}/update`, address);
  }

  delete(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/delete/${id}`, {
      responseType: 'text'
    });
  }
}
