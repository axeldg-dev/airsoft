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
    Tag,
    NgIf,
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
  providers: [ApiProductService],
})
export class ProductDetailsComponent implements OnInit {

  loading = true;
  product: any;

  constructor(
    readonly productService: ApiProductService,
    readonly route: ActivatedRoute
  ) {
  }

  ngOnInit() {
    this.getProduct().then(() => {
      this.loading = false;
      console.log(this.product)
    }).catch(error => {
      console.error(error);
    });
  }

  private async getProduct(): Promise<void> {
    return new Promise((resolve, reject) => {
      const id = this.route.snapshot.paramMap.get('id');
      if (!id) {
        reject('No product id provided');
      } else {
        this.productService.getProductById(id).subscribe(product => {
            this.product = product;
            resolve();
          },
          error => {
            reject(error);
          });
      }
    });
  }
}
