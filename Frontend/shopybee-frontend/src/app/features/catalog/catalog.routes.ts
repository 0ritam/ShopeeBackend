import { Routes } from '@angular/router';

export const CATALOG_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./category-list/category-list.component')
      .then(c => c.CategoryListComponent)
  },
  {
    path: 'category/:categoryId/brands',
    loadComponent: () => import('./brand-list/brand-list.component')
      .then(c => c.BrandListComponent)
  },
  {
    path: 'brand/:brandId/products',
    loadComponent: () => import('./product-list/product-list.component')
      .then(c => c.ProductListComponent)
  },
  {
    path: 'product/:categoryId/:brandId/:productId',
    loadComponent: () => import('./product-detail/product-detail.component')
      .then(c => c.ProductDetailComponent)
  }
];
