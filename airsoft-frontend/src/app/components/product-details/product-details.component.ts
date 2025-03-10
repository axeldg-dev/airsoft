import {Component, OnInit} from '@angular/core';
import {Product} from '../../models/product.model';
import {MatIcon} from '@angular/material/icon';
import {CarouselModule} from 'primeng/carousel';
import {NgIf} from '@angular/common';
import {Button} from 'primeng/button';
import {Tag} from 'primeng/tag';
import {ApiProductService} from '../../services/api.product.service';
import {ActivatedRoute} from '@angular/router';
import {HttpClient, HttpClientModule} from '@angular/common/http';


@Component({
  selector: 'app-product-details',
  imports: [
    CarouselModule,
    Button,
    MatIcon,
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
  providers: [ApiProductService],
})
export class ProductDetailsComponent implements OnInit {

  product: Product | undefined;

  constructor(
    readonly productService: ApiProductService,
    readonly activatedRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    this.getProduct();
  }

  getProduct() {
    let id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id != null) {
      this.productService.getProductById(id).subscribe((product: Product) => {
        this.product = product;
      });
    }
  }
}
