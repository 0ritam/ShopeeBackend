import { Routes } from '@angular/router';

export const ADDRESS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./address-list/address-list.component')
      .then(c => c.AddressListComponent)
  },
  {
    path: 'add',
    loadComponent: () => import('./address-form/address-form.component')
      .then(c => c.AddressFormComponent)
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./address-form/address-form.component')
      .then(c => c.AddressFormComponent)
  }
];
