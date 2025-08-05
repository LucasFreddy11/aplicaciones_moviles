import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonButtons,
  IonIcon, IonListHeader
} from '@ionic/angular/standalone';

import { CategoryService, Category } from '../services/category.service';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.page.html',
  styleUrls: ['./categories.page.scss'],
  standalone: true,
  imports: [IonListHeader,
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonList,
    IonButtons,
    IonIcon
  ]
})
export class CategoriesPage implements OnInit {
  categories: Category[] = [];
  form: Category = { name: '' };
  editingId?: number;

  constructor(private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => (this.categories = data),
      error: (err) => console.error('Error cargando categorías', err)
    });
  }

  saveCategory(): void {
    if (this.editingId) {
      this.categoryService.update(this.editingId, this.form).subscribe({
        next: () => {
          this.resetForm();
          this.loadCategories();
        },
        error: (err) => console.error('Error actualizando', err)
      });
    } else {
      this.categoryService.create(this.form).subscribe({
        next: () => {
          this.resetForm();
          this.loadCategories();
        },
        error: (err) => console.error('Error creando', err)
      });
    }
  }

  editCategory(cat: Category): void {
    this.form = { ...cat };
    this.editingId = cat.id;
  }

  deleteCategory(id: number): void {
    if (confirm('¿Eliminar esta categoría?')) {
      this.categoryService.delete(id).subscribe({
        next: () => this.loadCategories(),
        error: (err) => console.error('Error eliminando', err)
      });
    }
  }

  resetForm(): void {
    this.form = { name: '' };
    this.editingId = undefined;
  }
}
