import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'accessories', pathMatch: 'full' },
  {
    path: 'brands',
    loadComponent: () =>
      import('./components/brand/brand-list/brand-list')
        .then(m => m.BrandList)
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./components/category/category-list/category-list')
        .then(m => m.CategoryList)
  },
  {
    path: 'accessories',
    loadComponent: () =>
      import('./components/accessory/accessory-list/accessory-list')
        .then(m => m.AccessoryList)
  }
];