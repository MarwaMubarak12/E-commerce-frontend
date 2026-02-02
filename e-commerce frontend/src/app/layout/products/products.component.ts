import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-products',
  template: `
    <div class="card h-100 border-0 shadow-sm p-3">
<img [src]="'http://localhost:3000/' + productData.image" class="card-img-top" alt="Product">      <div class="card-body p-2">
        <h6 class="fw-bold">{{productData.name}}</h6>
        <p class="text-primary fw-bold mb-2">{{productData.price}} EGP</p>
        <button class="btn btn-sm btn-primary w-100" (click)="addToCart()">Add to Cart</button>
      </div>
    </div>
  `
})
export class ProductsComponent {
  @Input() productData: any; 
  @Output() addToCartEvent = new EventEmitter<any>();

  addToCart() {
    this.addToCartEvent.emit(this.productData);
  }
}