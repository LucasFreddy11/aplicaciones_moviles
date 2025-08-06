import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonInput, IonHeader, IonTitle, IonToolbar, IonItem,  IonLabel, IonSelectOption, IonButton, IonList , IonSelect } from '@ionic/angular/standalone';
import { DiscountProductService } from '../services/discount-product.service';
import { DiscountService } from '../services/discount.service';
import { ProductService } from '../services//product.service'; // Asegúrate de tener este servicio
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-discount-product',
  templateUrl: './discount-product.page.html',
  styleUrls: ['./discount-product.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonItem, IonLabel, IonSelectOption, IonButton, IonList, IonSelect]
})
export class DiscountProductPage implements OnInit {
  discountProducts: any[] = [];
  discounts: any[] = [];
  products: any[] = [];

  selected: any = {
    discount_id: '',
    product_id: ''
  };

  constructor(
    private discountProductService: DiscountProductService,
    private discountService: DiscountService,
    private productService: ProductService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.discountProductService.getAll().subscribe(res => this.discountProducts = res);
    this.discountService.getAll().subscribe(res => this.discounts = res);
    this.productService.getAll().subscribe(res => this.products = res);
  }

  onSubmit() {
    this.discountProductService.create(this.selected).subscribe(() => {
      this.selected = { discount_id: '', product_id: '' };
      this.loadAll();
    });
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar esta relación?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.discountProductService.delete(id).subscribe(() => {
              this.loadAll();
            });
          },
        },
      ],
    });
    await alert.present();
  }
}