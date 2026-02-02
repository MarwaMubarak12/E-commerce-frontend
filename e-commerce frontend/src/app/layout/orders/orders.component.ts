import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html'
})
export class OrdersComponent implements OnInit {
  allOrders: any[] = [];
  orderStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  constructor(private http: HttpClient, private toast: ToastService) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.http.get('http://localhost:3000/api/v1/orders').subscribe((res: any) => {
      this.allOrders = res.data;
    });
  }

  updateStatus(orderId: string, status: string) {
    this.http.patch(`http://localhost:3000/api/v1/orders/${orderId}/status`, { status }).subscribe(() => {
      this.toast.show("Order Status Updated", "success");
    });
  }
}