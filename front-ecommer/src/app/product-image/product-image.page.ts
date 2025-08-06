import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonList, IonButton,
  IonSelect, IonSelectOption, IonInput, AlertController
} from '@ionic/angular/standalone';

import { ProductImageService } from '../services/product-image.service';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-image',
  templateUrl: './product-image.page.html',
  styleUrls: ['./product-image.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonItem, IonLabel, IonList, IonInput, IonButton, IonSelect, IonSelectOption,
    IonContent, IonHeader, IonTitle, IonToolbar
  ]
})
export class ProductImagePage implements OnInit {
  productImages: any[] = [];
  products: any[] = [];

  selected = {
    id: null,
    product_id: '',
    file_path: '',
    alt_text: '',
    is_primary: false
  };

  constructor(
    private productImageService: ProductImageService,
    private productService: ProductService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.productImageService.getAll().subscribe(res => this.productImages = res);
    this.productService.getAll().subscribe(res => this.products = res);
  }

  onSubmit() {
    if (this.selected.id) {
      this.productImageService.update(this.selected.id, this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    } else {
      this.productImageService.create(this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    }
  }

  edit(item: any) {
    this.selected = {
      id: item.id,
      product_id: item.product_id,
      file_path: item.file_path,
      alt_text: item.alt_text,
      is_primary: item.is_primary
    };
  }

  resetForm() {
    this.selected = {
      id: null,
      product_id: '',
      file_path: '',
      alt_text: '',
      is_primary: false
    };
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar esta imagen de producto?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.productImageService.delete(id).subscribe(() => this.loadAll());
          }
        }
      ]
    });
    await alert.present();
  }
}
