import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Accessory } from '../models/accessory.model';

@Injectable({ providedIn: 'root' })
export class AccessoryService {
  private apiUrl = 'http://localhost:8080/api/accessories';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Accessory[]> {
    return this.http.get<Accessory[]>(this.apiUrl);
  }

  getById(id: number): Observable<Accessory> {
    return this.http.get<Accessory>(`${this.apiUrl}/${id}`);
  }

  getByBrand(brandId: number): Observable<Accessory[]> {
    return this.http.get<Accessory[]>(`${this.apiUrl}/brand/${brandId}`);
  }

  getByCategory(categoryId: number): Observable<Accessory[]> {
    return this.http.get<Accessory[]>(`${this.apiUrl}/category/${categoryId}`);
  }

  search(keyword: string): Observable<Accessory[]> {
    return this.http.get<Accessory[]>(`${this.apiUrl}/search?keyword=${keyword}`);
  }

  create(accessory: Accessory): Observable<Accessory> {
    return this.http.post<Accessory>(this.apiUrl, accessory);
  }

  update(id: number, accessory: Accessory): Observable<Accessory> {
    return this.http.put<Accessory>(`${this.apiUrl}/${id}`, accessory);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}