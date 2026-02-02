import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {
  userData = JSON.parse(localStorage.getItem('userData') || '{}');
  userAddresses: any[] = JSON.parse(localStorage.getItem('userAddresses') || '[]');
  selectedAddress: any = this.userAddresses.find(a => a.isDefault) || (this.userAddresses[0] || null);
  checkoutMobile: string = this.userData.identifier || '';

  constructor(private api: ApiService, private router: Router) { }

  ngOnInit(): void { }

  confirmOrder() {
    if (!this.selectedAddress) {
      alert("Please select an address");
      return;
    }

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');

    const orderBody = {
      user: this.userData.id,
      orderItems: cart,       
      shippingAddress: this.selectedAddress,
      phone: this.checkoutMobile,
      totalPrice: this.calculateTotal(cart)
    };

    this.api.placeOrder(orderBody).subscribe({
      next: (res) => {
        alert("Order Successful!");
        localStorage.removeItem('cart'); 
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        console.error("Order failed", err);
        alert("Something went wrong with the order.");
      }
    });
  }

  calculateTotal(cart: any[]) {
    return cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }
}