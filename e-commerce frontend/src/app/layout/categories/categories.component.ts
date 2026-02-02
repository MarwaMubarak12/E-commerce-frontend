import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html'
})
export class CategoriesComponent implements OnInit {
  mainCategories: any[] = [];

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.api.getCategories().subscribe(res => {
      this.mainCategories = res.data;
    });
  }
}