import {Component, OnInit} from '@angular/core';
import {CardsComponent} from '../cards/cards.component';
import {Product} from '../../models/product.model';
import {ApiProductService} from '../../services/api.product.service';

@Component({
  selector: 'app-home',
  imports: [
    CardsComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  cards: Product[] = [];

  constructor(
    readonly productService: ApiProductService
  ) { }

  ngOnInit(): void {
    this.loadCards();
  }

  loadCards() {
    this.productService.getProducts().subscribe((products: Product[]) => {
      this.cards = products;
    });
  }
}
