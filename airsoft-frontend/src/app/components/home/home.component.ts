import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CardsComponent } from '../cards/cards.component';
import { Product } from '../../models/product.model';
import { ApiProductService } from '../../services/api.product.service';
import { HttpClientModule } from '@angular/common/http';
import { finalize, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { FooterComponent } from '../footer/footer.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    CardsComponent,
    HttpClientModule,
    RouterLink,
    FooterComponent,
    MatIconModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  providers: [ApiProductService],
})
export class HomeComponent implements OnInit {
  loading = true;
  error = false;
  allProducts: Product[] = [];
  saleProducts: Product[] = [];
  subscriptionProducts: Product[] = [];

  constructor(
    readonly productService: ApiProductService
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts()
      .pipe(
        catchError(error => {
          console.error('Error loading products:', error);
          this.error = true;
          return of([] as Product[]);
        }),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe(products => {
        this.allProducts = products;
        this.filterProducts();
      });
  }

  filterProducts(): void {
    this.subscriptionProducts = this.allProducts
      .filter(product => product.interval === 'month')
      .slice(0, 3);

    this.saleProducts = this.allProducts
      .filter(product => product.interval !== 'month')
      .slice(0, 3)
  }
}
