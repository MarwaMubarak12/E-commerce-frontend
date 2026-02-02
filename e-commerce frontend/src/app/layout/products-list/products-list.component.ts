import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.css']
})
export class ProductsListComponent implements OnInit {
  allProducts: any[] = []; 
  subId: string = '';
  currentPage: number = 1;
  totalPages: number = 1;
  showSuccessMessage: boolean = false;

  constructor(private api: ApiService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.subId = params['subId'] || '';
      this.loadData(1);
    });
  }

  loadData(page: number) {
    this.api.getProducts(this.subId, page, 8).subscribe({
      next: (res: any) => {
        this.allProducts = res.data || []; 
        this.totalPages = res.totalPages || 1;
        this.currentPage = page;
      },
      error: (err) => console.error("API Error:", err)
    });
  }

  handleAddToCart(product: any) {
    this.showSuccessMessage = true;
    setTimeout(() => this.showSuccessMessage = false, 3000);
  }
}