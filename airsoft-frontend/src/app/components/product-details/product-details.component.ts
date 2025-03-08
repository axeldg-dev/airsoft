import {Component, OnInit} from '@angular/core';
import {Product} from '../../models/product.model';
import {MatIcon} from '@angular/material/icon';
import {CarouselModule} from 'primeng/carousel';
import {NgIf} from '@angular/common';
import {Button} from 'primeng/button';
import {Tag} from 'primeng/tag';


@Component({
  selector: 'app-product-details',
  imports: [
    CarouselModule,
    Button,
    Tag,
    MatIcon,
    NgIf,
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {

  product: Product | undefined;

  constructor(
  ) {}

  ngOnInit() {
    this.getProduct();
  }

  getProduct() {
    this.product = {
      name: 'AK-47',
      image: 'assets/img/ak47.jpg',
      description: 'The AK-47 is a fully automatic assault rifle that is commonly used in the Russian military.',
      price: 300.95,
      fps: 350,
      inStock: true,
      new: true,
      onSale: true,
      category: 'Assault Rifle',
      brand: 'Kalashnikov'
    }
  }
}
