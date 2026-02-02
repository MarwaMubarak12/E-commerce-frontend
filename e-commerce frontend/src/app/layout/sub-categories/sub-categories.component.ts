import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-sub-category',
  templateUrl: './sub-categories.component.html', 
  styleUrls: ['./sub-categories.component.css']
})
export class SubCategoryComponent implements OnInit {
  apiUrl = 'http://localhost:3000/api/v1';
  subCategories: any[] = [];
  parentId: string | null = null;

  constructor(private route: ActivatedRoute, private http: HttpClient) { }

  ngOnInit(): void {
    this.parentId = this.route.snapshot.paramMap.get('id');
    if (this.parentId) {
      this.fetchSubCategories();
    }
  }

  fetchSubCategories(): void {
    this.http.get(`${this.apiUrl}/categories/subs/${this.parentId}`).subscribe({
      next: (res: any) => this.subCategories = res.data || res,
      error: (err) => console.error('Fetch error:', err)
    });
  }
}