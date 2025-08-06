import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton, IonList, IonButtons, IonIcon, IonListHeader
} from '@ionic/angular/standalone';
import { ClientService, Client } from '../services/client.service';
@Component({
  selector: 'app-client',
  templateUrl: './client.page.html',
  styleUrls: ['./client.page.scss'],
  standalone: true,
  imports: [/*IonListHeader, IonIcon, IonButtons, IonList,  */ CommonModule,
    FormsModule,IonList, IonListHeader,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonLabel,
    IonInput,
    IonButton]
})
export class ClientPage implements OnInit {
  client: Client = {

    first_name: '',
    last_name: '',
    email: '',
    password: '',
    role_id: 1
  };
  clients: Client[] = [];
  constructor(private clientService: ClientService) { }
  ngOnInit(): void {
    this.loadClients();
    // Este método puede quedar vacío si no necesitas lógica al iniciar
  }


  loadClients() {
    this.clientService.getClients().subscribe({
      next: (res) => {
        console.log('🧾 Clientes recibidos:', res);
        this.clients = res;
      },
      error: (err) => console.error('❌ Error cargando clientes:', err),
    });
  }


  onSubmit() {
    console.log('📤 Enviando datos del cliente:', this.client);

    this.clientService.createClient(this.client).subscribe({
      next: (res) => {
        this.loadClients(); // Recarga la lista después de guardar
        console.log('✅ Cliente guardado correctamente:', res);
        // Puedes limpiar el formulario aquí si lo deseas
        this.client = {
          first_name: '',
          last_name: '',
          email: '',
          password: '',
          role_id: 1
        };
        console.log('🧹 Formulario limpiado después de guardar');
      },
      error: (err) => {
        console.error('❌ Error al guardar cliente:', err);
      },
      complete: () => {
        console.log('📦 Proceso de creación del cliente finalizado');
      }
    });
  }

}