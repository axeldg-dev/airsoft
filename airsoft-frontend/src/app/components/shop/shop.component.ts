import {Component, OnInit} from '@angular/core';
import {CardsComponent} from "../cards/cards.component";
import {NgIf, NgClass} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {Product} from '../../models/product.model';
import {ApiProductService} from '../../services/api.product.service';
import {catchError, finalize} from 'rxjs/operators';
import {of} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-shop',
  imports: [
    CardsComponent,
    NgIf,
    NgClass,
    FormsModule
  ],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css'
})
export class ShopComponent implements OnInit {
  loading = true;
  error = false;
  allProducts: Product[] = [];
  saleProducts: Product[] = [];
  subscriptionProducts: Product[] = [];
  displayedProducts: Product[] = [];

  activeFilter = 'all';
  searchTerm = '';
  sortOption = 'default';

  constructor(
    readonly productService: ApiProductService,
    readonly route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.queryParams
      .subscribe(params => {
        this.activeFilter = params['filter'] || 'all';
      });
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
        this.applyFilters();
      });
  }

  filterProducts(): void {
    this.saleProducts = this.allProducts
      .filter(product => product.interval !== 'month');

    this.subscriptionProducts = this.allProducts
      .filter(product => product.interval === 'month');
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
    this.applyFilters();
  }

  sortProducts(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.sortOption = target.value;
    this.applyFilters();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered: Product[] = [];
    switch (this.activeFilter) {
      case 'sale':
        filtered = [...this.saleProducts];
        break;
      case 'subscription':
        filtered = [...this.subscriptionProducts];
        break;
      default:
        filtered = [...this.allProducts];
    }

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      filtered = filtered.filter(product =>
        product.name?.toLowerCase().includes(term) ||
        product.description?.toLowerCase().includes(term)
      );
    }

    switch (this.sortOption) {
      case 'price-asc':
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case 'price-desc':
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case 'name-asc':
        filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
        break;
      case 'name-desc':
        filtered.sort((a, b) => (b.name || '').localeCompare(a.name || ''));
        break;
      default:
        break;
    }

    this.displayedProducts = filtered;
  }
}
