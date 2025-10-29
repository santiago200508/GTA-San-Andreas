import { Routes } from '@angular/router';
import { HomeComponent } from './page/home/home';
import { About } from './page/about/about';
import { ProductsComponent } from './page/products/products';
import { Contact } from './page/contact/contact';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'nosotros', component: About },
  { path: 'productos', component: ProductsComponent },
  { path: 'contacto', component: Contact },
  { path: '**', redirectTo: '' }
];
