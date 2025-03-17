import { Routes } from '@angular/router';
import {AppComponent} from './app.component';
import {MainLayoutComponent} from './components/main-layout/main-layout.component';
import {HomeComponent} from './components/home/home.component';
import {ProductDetailsComponent} from './components/product-details/product-details.component';
import {CheckoutComponent} from './components/checkout/checkout.component';
import {SuccessComponent} from './components/success/success.component';

export const routes: Routes = [
  {
    path: 'payment',
    component: CheckoutComponent
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {path: '', component: HomeComponent},
      {path: 'products/:id/details', component: ProductDetailsComponent},
      {path: 'success', component: SuccessComponent},
    ]
  }
]
