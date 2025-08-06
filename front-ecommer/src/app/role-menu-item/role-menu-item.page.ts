import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonList, IonButton,
  IonSelect, IonSelectOption, IonInput, AlertController
} from '@ionic/angular/standalone';

import { RoleMenuItemService } from '../services/role-menu-item.service';
import { RoleService } from '../services/role.service';
import { MenuItemService } from '../services/menu-item.service';

@Component({
  selector: 'app-role-menu-item',
  templateUrl: './role-menu-item.page.html',
  styleUrls: ['./role-menu-item.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonItem, IonLabel, IonList, IonButton, IonSelect, IonSelectOption,
    IonContent, IonHeader, IonTitle, IonToolbar
  ]
})
export class RoleMenuItemPage implements OnInit {
  roleMenuItems: any[] = [];
  roles: any[] = [];
  menuItems: any[] = [];

  selected = {
    id: null,
    role_id: '',
    menu_item_id: ''
  };

  constructor(
    private roleMenuItemService: RoleMenuItemService,
    private roleService: RoleService,
    private menuItemService: MenuItemService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.roleMenuItemService.getAll().subscribe(res => this.roleMenuItems = res);
    this.roleService.getRoles().subscribe(res => this.roles = res);
    this.menuItemService.getAll().subscribe(res => this.menuItems = res);
  }

  onSubmit() {
    if (this.selected.id) {
      this.roleMenuItemService.update(this.selected.id, this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    } else {
      this.roleMenuItemService.create(this.selected).subscribe(() => {
        this.resetForm();
        this.loadAll();
      });
    }
  }

  edit(item: any) {
    this.selected = {
      id: item.id,
      role_id: item.role_id,
      menu_item_id: item.menu_item_id
    };
  }

  resetForm() {
    this.selected = {
      id: null,
      role_id: '',
      menu_item_id: ''
    };
  }

  async onDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar esta relación?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.roleMenuItemService.delete(id).subscribe(() => this.loadAll());
          }
        }
      ]
    });
    await alert.present();
  }
}
