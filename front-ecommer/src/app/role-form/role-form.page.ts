import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput, IonItem, IonLabel, IonList, IonListHeader } from '@ionic/angular/standalone';
import { RoleService, Role } from '../services/role.service';

@Component({
  selector: 'app-role-form',
  templateUrl: './role-form.page.html',
  styleUrls: ['./role-form.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput, IonItem, IonLabel, IonList, IonListHeader, CommonModule, FormsModule]
})
export class RoleFormPage implements OnInit {
  roles: Role[] = [];
  role: Role = { name: '' };
  isEdit = false;
  editRoleId?: number;

  constructor(private roleService: RoleService) {}

  ngOnInit(): void {
    this.cargarRoles();
  }

  cargarRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (data) => (this.roles = data),
      error: (err) => console.error('Error al cargar roles:', err),
    });
  }

  guardarRol(): void {
    if (this.isEdit && this.editRoleId != null) {
      this.roleService.updateRole(this.editRoleId, this.role).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarRoles();
        },
        error: (err) => console.error('Error al actualizar rol:', err),
      });
    } else {
      this.roleService.createRole(this.role).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarRoles();
        },
        error: (err) => console.error('Error al crear rol:', err),
      });
    }
  }

  editarRol(r: Role): void {
    this.isEdit = true;
    this.editRoleId = r.id;
    this.role = { ...r };
  }

  eliminarRol(id: number): void {
    if (confirm('¿Estás seguro de eliminar este rol?')) {
      this.roleService.deleteRole(id).subscribe({
        next: () => this.cargarRoles(),
        error: (err) => console.error('Error al eliminar rol:', err),
      });
    }
  }

  cancelarEdicion(): void {
    this.limpiarFormulario();
  }

  limpiarFormulario(): void {
    this.role = { name: '' };
    this.isEdit = false;
    this.editRoleId = undefined;
  }
}
