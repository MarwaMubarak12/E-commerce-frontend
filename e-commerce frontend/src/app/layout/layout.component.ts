import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../core/services/api.service';

@Component({
  selector: 'app-sub-categories',
  templateUrl: './sub-categories.component.html'
})
export class SubCategoriesComponent implements OnInit {
  subCategories: any[] = [];

  constructor(private api: ApiService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    const parentId = this.route.snapshot.params['id'];
    this.api.getCategories(parentId).subscribe(res => {
      this.subCategories = res.data;
    });
  }
}