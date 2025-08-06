import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonButton, IonToolbar, IonLabel, IonItem, IonList, IonInput, IonDatetime } from '@ionic/angular/standalone';
import { DiscountService } from '../services/discount.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-discount',
  templateUrl: './discount.page.html',
  styleUrls: ['./discount.page.scss'],
  standalone: true,
  imports: [IonInput, IonDatetime, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonLabel, IonItem, IonList]
})
export class DiscountPage implements OnInit {
  discounts: any[] = [];
  discount: any = {
    code: '',
    description: '',
    pct_off: 0,
    start_date: '',
    end_date: '',
    type: ''
  };
  isEditing = false;

  constructor(
    private discountService: DiscountService,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    this.loadDiscounts();
  }

  loadDiscounts() {
    this.discountService.getAll().subscribe((res) => {
      this.discounts = res;
    });
  }

  onSubmit() {
    console.log('📤 Enviando datos del formulario:', this.discount);

    if (this.isEditing) {
      this.discountService.update(this.discount.id, this.discount).subscribe(() => {
        console.log('🛠️ Descuento actualizado');
        this.isEditing = false;
        this.resetForm();
        this.loadDiscounts();
      });
    } else {
      this.discountService.create(this.discount).subscribe({
        next: (res) => {
          console.log('✅ Descuento creado:', res);
          this.resetForm();
          this.loadDiscounts();
        },
        error: (err) => {
          console.error('❌ Error al crear descuento:', err);
        }
      });
    }
  }

  onEdit(discount: any) {
    this.discount = { ...discount };
    this.isEditing = true;
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar este descuento?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.discountService.delete(id).subscribe(() => {
              this.loadDiscounts();
            });
          },
        },
      ],
    });
    await alert.present();
  }

  resetForm() {
    this.discount = {
      code: '',
      description: '',
      pct_off: 0,
      start_date: '',
      end_date: '',
      type: ''
    };
  }
}