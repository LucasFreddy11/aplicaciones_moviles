import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertController, IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonList, IonButton, IonSelect, IonSelectOption, IonInput } from '@ionic/angular/standalone';
import { OrderItemService } from '../services/order-item.service';
import { OrderService } from '../services/order.service';
import { ProductService } from '../services/product.service';
import { DiscountService } from '../services/discount.service';

@Component({
  selector: 'app-order-item',
  templateUrl: './order-item.page.html',
  styleUrls: ['./order-item.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonItem, IonLabel, IonList, IonInput, IonButton, IonSelect, IonSelectOption, IonContent, IonHeader, IonTitle, IonToolbar]
})
export class OrderItemPage implements OnInit {
  orderItems: any[] = [];
  orders: any[] = [];
  products: any[] = [];
  discounts: any[] = [];

  selected = {
    id: null,
    order_id: '',
    product_id: '',
    quantity: 1,
    unit_price: 0,
    discount_id: ''
  };

  constructor(
    private orderItemService: OrderItemService,
    private orderService: OrderService,
    private productService: ProductService,
    private discountService: DiscountService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.orderItemService.getAll().subscribe(res => this.orderItems = res);
    this.orderService.getAll().subscribe(res => this.orders = res);
    this.productService.getAll().subscribe(res => this.products = res);
    this.discountService.getAll().subscribe(res => this.discounts = res);
  }

  onSubmit() {
    if (this.selected.id) {
      this.orderItemService.update(this.selected.id, this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    } else {
      this.orderItemService.create(this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    }
  }

  edit(item: any) {
    this.selected = { ...item };
  }

  resetForm() {
    this.selected = {
      id: null,
      order_id: '',
      product_id: '',
      quantity: 1,
      unit_price: 0,
      discount_id: ''
    };
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar este ítem de orden?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.orderItemService.delete(id).subscribe(() => this.loadAll());
          }
        }
      ]
    });
    await alert.present();
  }
}
