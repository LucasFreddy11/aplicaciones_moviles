import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private API_URL = 'http://localhost:3000/cart'; // Cambia esto según tu backend

  constructor(private http: HttpClient) {}

  getCarts(): Observable<any> {
    return this.http.get(this.API_URL);
  }

  getCartById(id: number): Observable<any> {
    return this.http.get(`${this.API_URL}/${id}`);
  }

  createCart(client_id: number): Observable<any> {
    return this.http.post(this.API_URL, { client_id });
  }

  updateCart(id: number, client_id: number): Observable<any> {
    return this.http.put(`${this.API_URL}/${id}`, { client_id });
  }

  deleteCart(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}
