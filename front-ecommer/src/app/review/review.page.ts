import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonList, IonButton, IonSelect, IonSelectOption, IonInput } from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular';

import { ReviewService } from '../services/review.service';
import { ClientService } from '../services/client.service';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-review',
  templateUrl: './review.page.html',
  styleUrls: ['./review.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonItem, IonLabel, IonList, IonInput, IonButton, IonSelect, IonSelectOption, IonContent, IonHeader, IonTitle, IonToolbar]
})
export class ReviewPage implements OnInit {
  reviews: any[] = [];
  clients: any[] = [];
  products: any[] = [];

  selected = {
    id: null,
    client_id: '',
    product_id: '',
    review_text: ''
  };

  constructor(
    private reviewService: ReviewService,
    private clientService: ClientService,
    private productService: ProductService,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.reviewService.getAll().subscribe(res => this.reviews = res);
    this.clientService.getClients().subscribe(res => this.clients = res);
    this.productService.getAll().subscribe(res => this.products = res);
  }

  onSubmit() {
    if (this.selected.id) {
      this.reviewService.update(this.selected.id, this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    } else {
      this.reviewService.create(this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    }
  }

  edit(review: any) {
    this.selected = {
      id: review.id,
      client_id: review.client_id,
      product_id: review.product_id,
      review_text: review.review_text
    };
  }

  resetForm() {
    this.selected = {
      id: null,
      client_id: '',
      product_id: '',
      review_text: ''
    };
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar esta reseña?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.reviewService.delete(id).subscribe(() => this.loadAll());
          }
        }
      ]
    });
    await alert.present();
  }
}
