import {Component, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {CarouselModule} from 'primeng/carousel';
import {NgIf} from '@angular/common';
import {Button} from 'primeng/button';
import {Tag} from 'primeng/tag';
import {ApiProductService} from '../../services/api.product.service';
import {ActivatedRoute, Router} from '@angular/router';
import {CartService} from '../../services/cart.service';
import {environment} from '../../../environments/environment';
import {loadStripe} from '@stripe/stripe-js';
import {HttpClient} from '@angular/common/http';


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

  stripePromise = loadStripe(environment.stripePublicKey);

  loading = true;
  product: any;
  addingToCart = false;

  constructor(
    readonly productService: ApiProductService,
    readonly route: ActivatedRoute,
    protected cartService: CartService,
    private http: HttpClient,
    private router: Router
  ) {
  }

  ngOnInit() {
    this.getProduct().then(() => {
      this.loading = false;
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

  addToCartWithAnimation() {
    this.addingToCart = true;
    this.cartService.addToCart(this.product);
  }

  async goToSub(productId: String): Promise<void> {
    const stripe = await this.stripePromise;

    const article = {
      productId: productId,
      quantity: 1,
      currency: 'eur',
      cancelUrl: environment.frontUrl,
      successUrl: environment.frontUrl + "/success"
    };

    if (stripe && article)
      this.http
        .post(`${environment.apiUrl}/subscription`, article)
        .subscribe((data: any) => {
          stripe.redirectToCheckout({
            sessionId: data.id,
          });
        });
  }
}
