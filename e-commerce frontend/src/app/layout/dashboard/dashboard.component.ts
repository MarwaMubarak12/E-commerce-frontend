import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  apiUrl = 'http://localhost:3000/api/v1';
  activeTab: string = 'add';
  isEditMode = false;
  currentEditId: string | null = null;

  categories: any[] = [];
  subCategories: any[] = [];
  products: any[] = [];
  allUsers: any[] = [];
  allOrders: any[] = [];

  newCat = { name: '' };
  newSub = { name: '', category: '' };
  productModel: any = { name: '', price: 0, countInStock: 0, category: '', description: '', imageUrl: '', isSeasonal: false };

  constructor(private http: HttpClient, private toast: ToastService) {}

  ngOnInit(): void {
    this.loadMainCategories();
  }

  getHeaders() {
    const token = localStorage.getItem('token');
    return { headers: new HttpHeaders().set('Authorization', `Bearer ${token}`) };
  }

  changeTab(tab: string) {
    this.activeTab = tab;
    if (tab === 'manage') this.loadProducts();
    if (tab === 'users') this.loadUsers();
    if (tab === 'orders') this.loadOrders();
    if (tab === 'add') this.loadMainCategories();
  }

  loadMainCategories() {
    this.http.get(`${this.apiUrl}/categories/main`).subscribe((res: any) => this.categories = res.data || res);
  }

  onParentChange(parentId: string) {
    this.http.get(`${this.apiUrl}/categories/subs/${parentId}`).subscribe((res: any) => this.subCategories = res.data || res);
  }

  saveCategory() {
    this.http.post(`${this.apiUrl}/categories`, this.newCat, this.getHeaders()).subscribe(() => {
      this.toast.show("Category Added", "success");
      this.newCat.name = '';
      this.loadMainCategories();
    });
  }

  saveSubCategory() {
    const payload = { name: this.newSub.name, parent: this.newSub.category };
    this.http.post(`${this.apiUrl}/categories`, payload, this.getHeaders()).subscribe(() => {
      this.toast.show("Sub-Category Added", "success");
      this.newSub.name = '';
    });
  }

  loadProducts() {
    this.http.get(`${this.apiUrl}/products`).subscribe((res: any) => this.products = res.data || res);
  }

  editProduct(prod: any) {
    this.isEditMode = true;
    this.currentEditId = prod._id;
    this.productModel = { ...prod, category: prod.category?._id || prod.category };
    this.activeTab = 'add';
  }

  softDeleteProduct(id: string) {
    if (confirm('Are you sure?')) {
      this.http.delete(`${this.apiUrl}/products/${id}`, this.getHeaders()).subscribe(() => {
        this.toast.show("Deleted", "success");
        this.loadProducts();
      });
    }
  }

  saveProduct() {
    const action = this.isEditMode 
      ? this.http.put(`${this.apiUrl}/products/${this.currentEditId}`, this.productModel, this.getHeaders()) 
      : this.http.post(`${this.apiUrl}/products`, this.productModel, this.getHeaders());
    action.subscribe(() => {
      this.toast.show("Success", "success");
      this.resetProductForm();
      this.loadProducts();
    });
  }

  resetProductForm() {
    this.isEditMode = false;
    this.currentEditId = null;
    this.productModel = { name: '', price: 0, countInStock: 0, category: '', description: '', imageUrl: '', isSeasonal: false };
  }

  loadUsers() {
    this.http.get(`${this.apiUrl}/users`, this.getHeaders()).subscribe((res: any) => this.allUsers = res.data || res);
  }

  toggleRole(user: any) {
    const targetRole = user.role === 'user' ? 'admin' : 'user';
    
    this.http.patch(`${this.apiUrl}/users/update-role/${user._id}`, { 
      newRole: targetRole 
    }, this.getHeaders()).subscribe({
      next: () => {
        this.toast.show("User role was updated", "success");
        this.loadUsers();
      },
      error: (err) => {
        console.error("Server Error:", err.error);
        this.toast.show(err.error?.message || "Role couldn't update", "error");
      }
    });
  }

  loadOrders() {
  this.http.get(`${this.apiUrl}/orders`, this.getHeaders()).subscribe({
    next: (res: any) => {
      this.allOrders = res.data || res; 
    },
    error: (err) => {
      this.toast.show("Something went wrong while getting odders", "error");
    }
  });
}

updateOrderStatus(orderId: string, status: string) {
  this.http.patch(`${this.apiUrl}/orders/status/${orderId}`, { status }, this.getHeaders()).subscribe({
    next: () => {
      this.toast.show("Order status was updated", "success");
      this.loadOrders();
    },
    error: (err) => this.toast.show("Couldn't uppdate status", "error")
  });
}

  isSuperAdmin(): boolean {
    const user = JSON.parse(localStorage.getItem('userData') || '{}');
    return user.role === 'superAdmin';
  }
}