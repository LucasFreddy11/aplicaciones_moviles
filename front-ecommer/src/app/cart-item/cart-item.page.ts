import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonInput, IonButton, IonLabel, IonItem, IonList, IonSelectOption, IonSelect} from '@ionic/angular/standalone';
import { CartItemService } from '../services/cart-item.service';
import { CartService } from '../services/cart.service';
import { ProductService } from '../services/product.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-cart-item',
  templateUrl: './cart-item.page.html',
  styleUrls: ['./cart-item.page.scss'],
  standalone: true,
  imports: [IonSelect, IonContent, IonSelect, IonHeader, IonInput, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonLabel, IonItem, IonList, IonSelectOption]
})
export class CartItemPage implements OnInit {
  cartItems: any[] = [];
  carts: any[] = [];
  products: any[] = [];

  selected = {
    id: null,
    cart_id: '',
    product_id: '',
    quantity: 1
  };

  constructor(
    private cartItemService: CartItemService,
    private cartService: CartService,
    private productService: ProductService,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.cartItemService.getAll().subscribe(res => this.cartItems = res);
    this.cartService.getCarts().subscribe(res => this.carts = res);
    this.productService.getAll().subscribe(res => this.products = res);
  }

  onSubmit() {
    if (this.selected.id) {
      this.cartItemService.update(this.selected.id, this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    } else {
      this.cartItemService.create(this.selected).subscribe(() => {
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
      cart_id: '',
      product_id: '',
      quantity: 1
    };
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar este producto del carrito?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.cartItemService.delete(id).subscribe(() => this.loadAll());
          }
        }
      ]
    });
    await alert.present();
  }
}