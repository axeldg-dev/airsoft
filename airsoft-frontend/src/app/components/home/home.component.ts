import {Component, OnInit} from '@angular/core';
import {CardsComponent} from '../cards/cards.component';
import {Product} from '../../models/product.model';
import {ApiProductService} from '../../services/api.product.service';
import {HttpClientModule} from '@angular/common/http';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [
    CardsComponent,
    HttpClientModule,
    NgIf
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  providers: [ApiProductService],
})
export class HomeComponent implements OnInit {

  loading = true;
  cards: Product[] = [];

  constructor(
    readonly productService: ApiProductService
  ) { }

  ngOnInit(): void {
    this.loadCards().then(() => {
      this.loading = false;
    }).catch(error => {
      console.error(error);
    });
  }

  async loadCards(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.productService.getProducts().subscribe(products => {
        this.cards = products;
        resolve();
      }, error => {
        reject(error);
      });
    });
  }
}
