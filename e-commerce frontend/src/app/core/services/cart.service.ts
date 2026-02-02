import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItems = new BehaviorSubject<any[]>(this.getCartFromStorage());
  cartItems$ = this.cartItems.asObservable();

  
  cartCount$ = this.cartItems$.pipe(map(items => items.length));

  constructor() { }

  private getCartFromStorage(): any[] {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  }

  addToCart(product: any) {
    const currentItems = this.cartItems.value;
    currentItems.push(product);
    this.updateCart(currentItems);
  }

  removeFromCart(productId: string) {
    const updatedItems = this.cartItems.value.filter(item => item._id !== productId);
    this.updateCart(updatedItems);
  }

  getTotalPrice(): number {
    return this.cartItems.value.reduce((total, item) => total + (item.price || 0), 0);
  }

  clearCart() {
    this.updateCart([]);
  }

  private updateCart(items: any[]) {
    this.cartItems.next(items);
    localStorage.setItem('cart', JSON.stringify(items));
  }
}