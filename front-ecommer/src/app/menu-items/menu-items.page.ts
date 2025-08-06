import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonList, IonButton, IonInput, IonToggle } from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular';
import { MenuItemService } from '../services/menu-item.service';

@Component({
  selector: 'app-menu-items',
  templateUrl: './menu-items.page.html',
  styleUrls: ['./menu-items.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonItem, IonLabel, IonList, IonInput, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, IonToggle]
})
export class MenuItemsPage implements OnInit {
  menuItems: any[] = [];

  selected = {
    id: null,
    name: '',
    label: '',
    path: '',
    icon: '',
    parent_id: null,
    display_order: 0,
    active: true
  };

  constructor(private menuItemService: MenuItemService, private alertCtrl: AlertController) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.menuItemService.getAll().subscribe(res => this.menuItems = res);
  }

  onSubmit() {
    if (this.selected.id) {
      this.menuItemService.update(this.selected.id, this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    } else {
      this.menuItemService.create(this.selected).subscribe(() => {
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
      name: '',
      label: '',
      path: '',
      icon: '',
      parent_id: null,
      display_order: 0,
      active: true
    };
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar este ítem del menú?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.menuItemService.delete(id).subscribe(() => this.loadAll());
          }
        }
      ]
    });
    await alert.present();
  }
}
