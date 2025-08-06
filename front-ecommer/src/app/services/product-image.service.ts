import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


const API_URL = 'http://localhost:3000/product-images'; // Cambia por tu URL real

// export interface ProductImage {
//   id?: number;
//   product_id: number | string;
//   file_path: string;
//   alt_text?: string;
//   is_primary: boolean;
// }

@Injectable({
  providedIn: 'root'
})
export class ProductImageService {
 
  constructor(private http: HttpClient) {}

   getAll(): Observable<any> {
     return this.http.get(API_URL);
   }
 
   getById(id: number): Observable<any> {
     return this.http.get(`${API_URL}/${id}`);
   }
 
   create(data: any): Observable<any> {
     return this.http.post(API_URL, data);
   }
 
   update(id: number, data: any): Observable<any> {
     return this.http.put(`${API_URL}/${id}`, data);
   }
 
   delete(id: number): Observable<any> {
     return this.http.delete(`${API_URL}/${id}`);
   }
}
