// src/app/services/role-menu-item.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class RoleMenuItemService {
  private url = 'http://localhost:3000/role-menu-items';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any[]>(this.url);
  }

  create(data: any) {
    return this.http.post(this.url, data);
  }
  update(id: number, data: any) {
  return this.http.put(`${this.url}/${id}`, data);
}

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }
}
