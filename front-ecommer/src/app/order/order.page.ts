import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonList, IonButton, IonSelect, IonSelectOption, IonInput } from '@ionic/angular/standalone';
import { OrderService } from '../services/order.service';
import { ClientService } from '../services/client.service';
import { PaymentMethodService } from '../services/payment-method.service';
import { AddressService } from '../services/address.service';
import { AlertController } from '@ionic/angular';
@Component({
  selector: 'app-order',
  templateUrl: './order.page.html',
  styleUrls: ['./order.page.scss'],
  standalone: true,
  imports: [CommonModule,  FormsModule, IonItem, IonLabel, IonList, IonInput, IonButton, IonSelect, IonSelectOption, IonContent, IonHeader, IonTitle, IonToolbar]
})
export class OrderPage implements OnInit {
  orders: any[] = [];
  clients: any[] = [];
  payments: any[] = [];
  addresses: any[] = [];

  selected = {
    id: null,
    client_id: '',
    payment_method_id: '',
    shipping_address_id: '',
    total_amount: 0,
    status: ''
  };

  constructor(
    private orderService: OrderService,
    private clientService: ClientService,
    private paymentService: PaymentMethodService,
    private addressService: AddressService,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.orderService.getAll().subscribe(res => this.orders = res);
    this.clientService.getClients().subscribe(res => this.clients = res);
    this.paymentService.getAll().subscribe(res => this.payments = res);
    this.addressService.getAll().subscribe(res => this.addresses = res);
  }

  onSubmit() {
    if (this.selected.id) {
      this.orderService.update(this.selected.id, this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    } else {
      this.orderService.create(this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    }
  }

  edit(order: any) {
    this.selected = { ...order };
  }

  resetForm() {
    this.selected = {
      id: null,
      client_id: '',
      payment_method_id: '',
      shipping_address_id: '',
      total_amount: 0,
      status: ''
    };
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar esta orden?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.orderService.delete(id).subscribe(() => this.loadAll());
          }
        }
      ]
    });
    await alert.present();
  }
}