import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  
  allProducts: any[] = [];
  filteredProducts: any[] = [];
  categories: any[] = [];
  subCategories: any[] = []; 
  
  selectedCategory: string = 'all';
  selectedSubCategory: string = 'all';
  searchTerm: string = '';
  sortBy: string = 'newest';
  
  apiUrl = 'http://localhost:3000/api/v1';

  constructor(
    private http: HttpClient, 
    private router: Router, 
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData() {
    this.http.get(`${this.apiUrl}/categories/main`).subscribe((res: any) => {
      this.categories = res.data || res;
    });

    this.http.get(`${this.apiUrl}/products`).subscribe((res: any) => {
      this.allProducts = res.data || res;
      this.applyAllFilters(); 
    });
  }

  onCategoryChange(catId: string) {
    this.selectedCategory = catId;
    this.selectedSubCategory = 'all'; 
    
    if (catId !== 'all') {
      this.http.get(`${this.apiUrl}/sub-categories?parent=${catId}`).subscribe((res: any) => {
        this.subCategories = res.data || res;
      });
    } else {
      this.subCategories = [];
    }
    this.applyAllFilters();
  }

  
  applyAllFilters() {
    let results = [...this.allProducts];

    if (this.selectedCategory !== 'all') {
      results = results.filter(p => (p.category?._id || p.category) === this.selectedCategory);
    }

    if (this.selectedSubCategory !== 'all') {
      results = results.filter(p => (p.subCategory?._id || p.subCategory) === this.selectedSubCategory);
    }

    if (this.searchTerm) {
      results = results.filter(p => p.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
    }

    this.filteredProducts = results;
    this.applyFiltersAndSort(); 
  }

 
  applyFiltersAndSort() {
    if (this.sortBy === 'low') {
      this.filteredProducts.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'high') {
      this.filteredProducts.sort((a, b) => b.price - a.price);
    } else if (this.sortBy === 'newest') {
      this.filteredProducts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }

  addToCart(product: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find((item: any) => item._id === product._id);
    
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    this.toast.show("Added to MODU bag", "success");
  }
}