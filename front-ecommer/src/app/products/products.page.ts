import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonIcon, IonButtons, IonLabel, IonButton, IonInput} from '@ionic/angular/standalone';
import { ProductService } from '../services/product.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonButton, IonInput,
    IonContent,
    IonToolbar,
    IonTitle,
    /*IonButtons,
    IonIcon,*/
    IonItem,
    IonList,
    IonLabel,
    CommonModule,
    FormsModule
  ]
})


export class ProductsPage implements OnInit {

  products: any[] = [];
  product: any = {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category_id: 1
  };
  isEditing = false;

  constructor(private productService: ProductService, private alertCtrl: AlertController) { }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAll().subscribe(res => {
      this.products = res;
    });
  }

  onSubmit() {
    console.log('Datos a enviar:', this.product);
    if (this.isEditing) {
      this.productService.update(this.product.id, this.product).subscribe(() => {
        this.isEditing = false;
        this.product = { name: '', description: '', price: 0, stock: 0, category_id: 1 };
        this.loadProducts();
      });
    } else {
      this.productService.create(this.product).subscribe(() => {
        this.product = { name: '', description: '', price: 0, stock: 0, category_id: 1 };
        this.loadProducts();
      });
    }
  }

  onEdit(product: any) {
    this.product = { ...product };
    this.isEditing = true;
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Deseas eliminar este producto?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.productService.delete(id).subscribe(() => {
              this.loadProducts();
            });
          }
        }
      ]
    });
    await alert.present();
  }
}