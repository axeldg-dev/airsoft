import {Routes} from '@angular/router';
import {MainLayoutComponent} from './components/main-layout/main-layout.component';
import {HomeComponent} from './components/home/home.component';
import {ProductDetailsComponent} from './components/product-details/product-details.component';
import {SuccessComponent} from './components/success/success.component';
import {ShopComponent} from './components/shop/shop.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {path: '', component: HomeComponent},
      {path: 'products', component: ShopComponent},
      {path: 'products/:id/details', component: ProductDetailsComponent},
      {path: 'success', component: SuccessComponent},
    ]
  }
]
