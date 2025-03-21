import {Component, OnInit, HostListener} from '@angular/core';
import {NavigationEnd, Router, RouterLink, RouterOutlet, RouterLinkActive} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CartService} from '../../services/cart.service';
import {loadStripe} from '@stripe/stripe-js';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {MatBadgeModule} from '@angular/material/badge';
import {NgClass} from '@angular/common';

@Component({
  selector: 'app-main-layout',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatIconModule,
    RouterOutlet,
    MatBadgeModule,
    NgClass,
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent implements OnInit {

  isHomePage: boolean = false;
  isMobileMenuOpen: boolean = false;
  isScrolled: boolean = false;
  stripePromise = loadStripe(environment.stripePublicKey);

  constructor(
    protected cartService: CartService,
    private http: HttpClient,
    private router: Router
  ) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isHomePage = event.url === '/' || event.url === '/home';
        window.scrollTo(0, 0);
      }
    });
  }

  ngOnInit(): void {
    this.cartService.loadCart();
    this.checkScroll();
  }

  @HostListener('window:scroll')
  checkScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  async goToCart(): Promise<void> {
    if (this.cartService.getCart().length === 0) {
      return;
    }

    let articles: any[] = [];

    this.cartService.getCart().forEach(product => {
      const article = {
        productId: product.id,
        quantity: 1,
        currency: 'eur',
        cancelUrl: environment.frontUrl,
        successUrl: environment.frontUrl + "/success"
      };

      articles.push(article);
    });

    const stripe = await this.stripePromise;

    if (stripe && articles.length > 0)
      this.http
        .post(`${environment.apiUrl}/payment`, articles)
        .subscribe((data: any) => {
          stripe.redirectToCheckout({
            sessionId: data.id,
          });
        });
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }


}
