import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  apiUrl = 'http://localhost:3000/api/v1/orders';

  constructor(
    private router: Router, 
    private http: HttpClient, 
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  removeFromCart(id: string) {
    this.cartItems = this.cartItems.filter(item => item._id !== id);
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    
    window.dispatchEvent(new Event('cartUpdated')); 
    this.toast.show("Item removed from bag", "success");
  }

  getTotalPrice() {
    return this.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }

  proceedToCheckout() {
    const token = localStorage.getItem('token');
    
    if (!token) {
      this.toast.show("Please login to complete your order", "error");
      this.router.navigate(['/login']);
      return;
    }

    if (this.cartItems.length === 0) {
      this.toast.show("Your cart is empty", "error");
      return;
    }

    const orderData = {
      orderItems: this.cartItems.map(item => ({
        product: item._id,
        quantity: item.quantity
      })),
      shippingAddress: "Default Address", 
      phone: "01000000000"
    };

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.post(this.apiUrl, orderData, { headers }).subscribe({
      next: () => {
        this.toast.show("Order placed successfully!", "success");
        
        localStorage.removeItem('cart');
        window.dispatchEvent(new Event('cartUpdated'));
        
        this.router.navigate(['/layout/profile']);
      },
      error: (err) => {
        const errorMsg = err.error?.message || "Checkout failed. Please try again.";
        this.toast.show(errorMsg, "error");
      }
    });
  }
}