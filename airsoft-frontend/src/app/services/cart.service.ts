import { Injectable } from '@angular/core';
import {Product} from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: Product[] = [];

  constructor() {}

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  loadCart() {
    this.cart = JSON.parse(<string>localStorage.getItem('cart')) || [];
  }

  getCart(): Product[] {
    return this.cart;
  }

  addToCart(item: Product) {
    this.cart.push(item);
    this.saveCart();
  }

  removeFromCart(item: Product) {
    this.cart = this.cart.filter(i => i !== item);
    this.saveCart();
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }
}
