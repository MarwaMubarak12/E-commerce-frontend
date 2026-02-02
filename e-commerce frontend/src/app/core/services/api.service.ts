import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:3000/api/v1'; 

  constructor(private http: HttpClient) { }

  
  getProducts(categoryFilter: string = '', page: number = 1, limit: number = 8): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());
    
    if (categoryFilter) params = params.set('category', categoryFilter);

    return this.http.get(`${this.baseUrl}/products`, { params });
  }

  
  getCategories(parentId: string = ''): Observable<any> {
    let url = `${this.baseUrl}/categories`;
    if (parentId) url += `?parent=${parentId}`;
    return this.http.get(url);
  }

  placeOrder(orderData: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/orders`, orderData);
}
}