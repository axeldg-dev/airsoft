import { Routes } from '@angular/router';
import {AppComponent} from './app.component';
import {MainLayoutComponent} from './components/main-layout/main-layout.component';
import {HomeComponent} from './components/home/home.component';
import {ProductDetailsComponent} from './components/product-details/product-details.component';
import {StripePaymentComponent} from './components/stripe-payment/stripe-payment.component';

export const routes: Routes = [
  {
    path: 'payment',
    component: StripePaymentComponent
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {path: '', component: HomeComponent},
      {path: 'products/:id/details', component: ProductDetailsComponent},
    ]
  }
]
