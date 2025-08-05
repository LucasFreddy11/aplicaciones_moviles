import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
  templateUrl: './cart.page.html',
})
export class CartPage {
  carts: any[] = [];
  client_id: number = 0;
  editId: number | null = null;

  constructor(private cartService: CartService) { }

  ionViewWillEnter() {
    this.loadCarts();
  }

  loadCarts() {
    this.cartService.getCarts().subscribe({
      next: (res) => (this.carts = res),
      error: (err) => console.error(err),
    });
  }

  addCart() {
    console.log('🛒 Intentando agregar un nuevo carrito...');
    console.log('📌 client_id actual:', this.client_id);

    if (this.client_id) {
      console.log('✅ client_id válido. Enviando solicitud al backend...');

      this.cartService.createCart(this.client_id).subscribe({
        next: () => {
          console.log('🟢 Carrito creado exitosamente en el backend.');
          this.client_id = 0;
          console.log('🔄 client_id reseteado a 0.');
          this.loadCarts();
          console.log('📦 Recargando lista de carritos...');
        },
        error: (err) => {
          console.error('❌ Error al crear el carrito:', err);
        },
      });
    } else {
      console.warn('⚠️ client_id no válido. No se puede crear el carrito.');
    }
  }


  startEdit(cart: any) {
    this.editId = cart.id;
    this.client_id = cart.client_id;
  }

  updateCart() {
    if (this.editId !== null) {
      this.cartService.updateCart(this.editId, this.client_id).subscribe({
        next: () => {
          this.editId = null;
          this.client_id = 0;
          this.loadCarts();
        },
        error: (err) => console.error(err),
      });
    }
  }

  deleteCart(id: number) {
    this.cartService.deleteCart(id).subscribe({
      next: () => this.loadCarts(),
      error: (err) => console.error(err),
    });
  }
}
