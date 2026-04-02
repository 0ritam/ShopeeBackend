import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./admin-dashboard/admin-dashboard.component')
      .then(c => c.AdminDashboardComponent)
  },
  {
    path: 'product',
    loadComponent: () => import('./product-form/product-form.component')
      .then(c => c.ProductFormComponent)
  },
  {
    path: 'category',
    loadComponent: () => import('./category-form/category-form.component')
      .then(c => c.CategoryFormComponent)
  },
  {
    path: 'brand',
    loadComponent: () => import('./brand-form/brand-form.component')
      .then(c => c.BrandFormComponent)
  }
];
