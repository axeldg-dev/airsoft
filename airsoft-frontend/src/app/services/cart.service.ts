import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: string[] = [];

  constructor() {}

  getCart(): string[] {
    return this.cart;
  }

  addToCart(item: string) {
    this.cart.push(item);
    localStorage.setItem("cart",this.cart.toString());
  }

  removeFromCart(item: string) {
    this.cart = this.cart.filter(i => i !== item);
  }

  clearCart() {
    this.cart = [];
  }
}
