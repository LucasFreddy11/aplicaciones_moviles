import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'folder/inbox',
    pathMatch: 'full',
  },
  {
    path: 'folder/:id',
    loadComponent: () =>
      import('./folder/folder.page').then((m) => m.FolderPage),
  },
  {
    path: 'cart',
    loadComponent: () => import('./cart/cart.page').then( m => m.CartPage)
  },
  {
    path: 'client',
    loadComponent: () => import('./client/client.page').then( m => m.ClientPage)
  },
  {
    path: 'role-form',
    loadComponent: () => import('./role-form/role-form.page').then( m => m.RoleFormPage)
  },
  {
    path: 'categories',
    loadComponent: () => import('./categories/categories.page').then( m => m.CategoriesPage)
  },
  {
    path: 'products',
    loadComponent: () => import('./products/products.page').then( m => m.ProductsPage)
  },
  {
    path: 'discount',
    loadComponent: () => import('./discount/discount.page').then( m => m.DiscountPage)
  },
  {
    path: 'discount-product',
    loadComponent: () => import('./discount-product/discount-product.page').then( m => m.DiscountProductPage)
  },
  {
    path: 'discount-category',
    loadComponent: () => import('./discount-category/discount-category.page').then( m => m.DiscountCategoryPage)
  },
  {
    path: 'cart-item',
    loadComponent: () => import('./cart-item/cart-item.page').then( m => m.CartItemPage)
  },
  {
    path: 'order',
    loadComponent: () => import('./order/order.page').then( m => m.OrderPage)
  },
  {
    path: 'payment-method',
    loadComponent: () => import('./payment-method/payment-method.page').then( m => m.PaymentMethodPage)
  },
  {
    path: 'address',
    loadComponent: () => import('./address/address.page').then( m => m.AddressPage)
  },
  {
    path: 'order-item',
    loadComponent: () => import('./order-item/order-item.page').then( m => m.OrderItemPage)
  },
  {
    path: 'review',
    loadComponent: () => import('./review/review.page').then( m => m.ReviewPage)
  },
  {
    path: 'menu-items',
    loadComponent: () => import('./menu-items/menu-items.page').then( m => m.MenuItemsPage)
  },
  {
    path: 'role-menu-item',
    loadComponent: () => import('./role-menu-item/role-menu-item.page').then( m => m.RoleMenuItemPage)
  },
  {
    path: 'product-image',
    loadComponent: () => import('./product-image/product-image.page').then( m => m.ProductImagePage)
  },
];
