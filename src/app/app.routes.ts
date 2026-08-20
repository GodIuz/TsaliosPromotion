import { Routes } from '@angular/router';
import { Home } from './home/home';
import { RealEstate } from './real-estate/real-estate';
import { Bikes } from './bikes/bikes';
import { Autos } from './autos/autos';
import { Rentals } from './rentals/rentals';

export const routes: Routes = [
    { path: '', component: Home, pathMatch: 'full' },
    { path: 'real-estate', component: RealEstate, pathMatch: 'full' },
    { path: 'cars', component: Autos, pathMatch: 'full' },
    { path: 'motos', component: Bikes, pathMatch: 'full' },
    { path: 'rentals', component: Rentals, pathMatch: 'full' },
    {
      path: 'motos/:slug',
      loadComponent: () => import('./motocyrcle-detail/motocyrcle-detail').then(m => m.MotocyrcleDetail)
    },
    {path:'cars/:slug', loadComponent: () => import('./car-detail/car-detail').then(m => m.CarDetail)},
    {path:'real-estate/:slug', loadComponent: () => import('./real-estate-detail/real-estate-detail').then(m => m.RealEstateDetail)},
    {path:'rentals/:slug', loadComponent: () => import('./rental-detail/rental-detail').then(m => m.RentalDetail)},
];
