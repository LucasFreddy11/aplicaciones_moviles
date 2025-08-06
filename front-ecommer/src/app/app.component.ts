
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader, IonNote, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterOutlet, IonRouterLink } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cartOutline, cartSharp, mailOutline, mailSharp, paperPlaneOutline, paperPlaneSharp, heartOutline, heartSharp, archiveOutline, archiveSharp, trashOutline, trashSharp, warningOutline, warningSharp, bookmarkOutline, bookmarkSharp } from 'ionicons/icons';
import * as allIcons from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [RouterLink,
    RouterLinkActive, IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader, IonNote, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterLink, IonRouterOutlet],
})
export class AppComponent {
  public appPages = [
    //{ title: 'Inbox', url: '/folder/inbox', icon: 'mail' },
    //{ title: 'Outbox', url: '/folder/outbox', icon: 'paper-plane' },
    // { title: 'Favorites', url: '/folder/favorites', icon: 'heart' },
    // { title: 'Archived', url: '/folder/archived', icon: 'archive' },
    // { title: 'Trash', url: '/folder/trash', icon: 'trash' },
    // { title: 'Spam', url: '/folder/spam', icon: 'warning' },


    { title: 'Direccion', url: '/address', icon: 'cart' },
    { title: 'Carrito', url: '/cart', icon: 'cart' },
    { title: 'Cliente', url: '/client', icon: 'basket' },
    { title: 'Roles', url: '/role-form', icon: 'basket' },
    { title: 'Categorias', url: '/categories', icon: 'basket' },
    { title: 'Productos', url: '/products', icon: 'basket' },
    { title: 'Descuentos', url: '/discount', icon: 'basket' },
    { title: 'Descuentos Prductos', url: '/discount-product', icon: 'basket' },
    { title: 'Descuentos Categorias', url: '/discount-category', icon: 'basket' },
    { title: 'Carrito Items', url: '/cart-item', icon: 'basket' },
    { title: 'Orden', url: '/order', icon: 'basket' },
    { title: 'Orden Item', url: '/order-item', icon: 'basket' },
    { title: 'Metodos de Pago', url: '/payment-method', icon: 'basket' },
    { title: 'Review', url: '/review', icon: 'basket' },
    { title: 'Items de Menu', url: '/menu-items', icon: 'basket' },
    { title: 'Rol de menu de Items', url: '/role-menu-item', icon: 'basket' },
   { title: 'Productos imagenes', url: '/product-image', icon: 'basket' },
    

  ];
  // //public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  // constructor() {
  //   addIcons({ cartOutline, cartSharp, mailOutline, mailSharp, paperPlaneOutline, paperPlaneSharp, heartOutline, heartSharp, archiveOutline, archiveSharp, trashOutline, trashSharp, warningOutline, warningSharp, bookmarkOutline, bookmarkSharp });
  // }
}
