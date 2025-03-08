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
      {path: '', redirectTo: '/home', pathMatch: 'full'},
      {path: 'home', component: HomeComponent},
      {path: 'product', component: ProductDetailsComponent},
    ]
  }
]
