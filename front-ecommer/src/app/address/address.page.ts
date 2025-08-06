import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonButton, IonLabel, IonList, IonInput} from '@ionic/angular/standalone';
import { AddressService } from 'src/app/services/address.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-address',
  templateUrl: './address.page.html',
  styleUrls: ['./address.page.scss'],
  standalone: true,
  imports: [IonItem, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonLabel, IonInput, IonList]
})
export class AddressPage implements OnInit {
  addresses: any[] = [];

  selected = {
    id: null,
    client_id: '',
    type: '',
    city: '',
    state: '',
    country: '',
    postal_code: ''
  };

  constructor(
    private addressService: AddressService,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    this.loadAddresses();
  }

  loadAddresses() {
    this.addressService.getAll().subscribe(data => {
      this.addresses = data;
    });
  }

  onSubmit() {
    const request = this.selected.id
      ? this.addressService.update(this.selected.id, this.selected)
      : this.addressService.create(this.selected);

    request.subscribe(() => {
      this.resetForm();
      this.loadAddresses();
    });
  }

  edit(address: any) {
    this.selected = { ...address };
  }

  resetForm() {
    this.selected = {
      id: null,
      client_id: '',
      type: '',
      city: '',
      state: '',
      country: '',
      postal_code: ''
    };
  }

  async deleteAddress(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Estás seguro de eliminar esta dirección?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.addressService.delete(id).subscribe(() => this.loadAddresses());
          }
        }
      ]
    });
    await alert.present();
  }
}
