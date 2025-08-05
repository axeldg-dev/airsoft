import {Component, HostListener} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {NgClass, NgFor, NgIf} from '@angular/common';
import {MatBadge} from '@angular/material/badge';
import {loadStripe} from '@stripe/stripe-js';
import {environment} from '../../../environments/environment';
import {CartService} from '../../services/cart.service';
import {HttpClient} from '@angular/common/http';
import {NavigationEnd, Router, RouterLink, RouterLinkActive} from '@angular/router';
import {Product} from '../../models/product.model';
import {ThemeToggleComponent} from '../theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-header',
  imports: [
    MatIcon,
    NgClass,
    MatBadge,
    RouterLinkActive,
    RouterLink,
    NgFor,
    NgIf,
    ThemeToggleComponent
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  isHomePage: boolean = false;
  isMobileMenuOpen: boolean = false;
  isScrolled: boolean = false;
  showCartPreview: boolean = false;
  stripePromise = loadStripe(environment.stripePublicKey);

  constructor(
    protected cartService: CartService,
    private http: HttpClient,
    private router: Router
  ) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isHomePage = event.url === '/' || event.url === '/home' || event.url.includes('#');
        window.scrollTo(0, 0);

        // Gestion du fragment après navigation
        if (event.url.includes('#')) {
          const fragment = event.url.split('#')[1];
          setTimeout(() => {
            this.scrollToSection(fragment);
          }, 100);
        }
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

  getCartTotal(): number {
    return this.cartService.getCart().reduce((total, item) => total + item.price, 0);
  }

  removeFromCart(item: Product): void {
    this.cartService.removeFromCart(item);
  }

  clearCart(): void {
    this.cartService.clearCart();
  }

  async goToCart(): Promise<void> {
    console.log(this.cartService.getCart());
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

  scrollToSection(sectionId: string): void {
    if (!this.isHomePage) {
      this.router.navigate([''], { fragment: sectionId });
      return;
    }

    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 80; // Hauteur du header fixe
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  }
}
