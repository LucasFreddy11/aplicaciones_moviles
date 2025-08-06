import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonSelect, IonToolbar, IonButton, IonLabel, IonItem, IonList, IonSelectOption } from '@ionic/angular/standalone';
import { DiscountCategoryService } from '../services/discount-category.service';
import { DiscountService } from '../services/discount.service';
import { CategoryService } from '../services/category.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-discount-category',
  templateUrl: './discount-category.page.html',
  styleUrls: ['./discount-category.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonSelect, CommonModule, FormsModule, IonButton, IonLabel, IonItem, IonList, IonSelectOption]
})
export class DiscountCategoryPage implements OnInit {
  discountCategories: any[] = [];
  discounts: any[] = [];
  categories: any[] = [];

  selected = {
    discount_id: '',
    category_id: ''
  };

  constructor(
    private discountCategoryService: DiscountCategoryService,
    private discountService: DiscountService,
    private categoryService: CategoryService,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.discountCategoryService.getAll().subscribe(res => this.discountCategories = res);
    this.discountService.getAll().subscribe(res => this.discounts = res);
    this.categoryService.getAll().subscribe(res => this.categories = res);
  }

  onSubmit() {
    this.discountCategoryService.create(this.selected).subscribe(() => {
      this.selected = { discount_id: '', category_id: '' };
      this.loadAll();
    });
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Estás seguro de eliminar esta relación?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.discountCategoryService.delete(id).subscribe(() => this.loadAll());
          }
        }
      ]
    });
    await alert.present();
  }
}
