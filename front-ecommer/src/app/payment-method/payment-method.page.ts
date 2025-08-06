import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonInput, IonTextarea, IonToggle, IonTitle, IonToolbar, IonButton, IonLabel, IonItem, IonList} from '@ionic/angular/standalone';


import { PaymentMethodService } from 'src/app/services/payment-method.service';
import { AlertController } from '@ionic/angular';



@Component({
  selector: 'app-payment-method',
  templateUrl: './payment-method.page.html',
  styleUrls: ['./payment-method.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonTextarea, IonToggle, IonInput, CommonModule, FormsModule, IonButton, IonLabel, IonItem, IonList]
})
export class PaymentMethodPage implements OnInit {
  methods: any[] = [];

  selected = {
    id: null,
    name: '',
    provider: '',
    config_json: '',
    active: true
  };

  constructor(
    private paymentService: PaymentMethodService,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.paymentService.getAll().subscribe(res => this.methods = res);
  }

  onSubmit() {
    const action = this.selected.id
      ? this.paymentService.update(this.selected.id, this.selected)
      : this.paymentService.create(this.selected);

    action.subscribe(() => {
      this.resetForm();
      this.loadAll();
    });
  }

  edit(method: any) {
    this.selected = { ...method };
  }

  resetForm() {
    this.selected = {
      id: null,
      name: '',
      provider: '',
      config_json: '',
      active: true
    };
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar este método de pago?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.paymentService.delete(id).subscribe(() => this.loadAll());
          }
        }
      ]
    });
    await alert.present();
  }
}
