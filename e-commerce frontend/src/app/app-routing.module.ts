import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './layout/home/home.component';
import { LoginComponent } from './layout/login/login.component';
import { DashboardComponent } from './layout/dashboard/dashboard.component';
import { ProfileComponent } from './layout/profile/profile.component';
import { CartComponent } from './layout/cart/cart.component';
import { ProductsListComponent } from './layout/products-list/products-list.component';
import { CategoriesComponent } from './layout/categories/categories.component';
import { SubCategoryComponent } from './layout/sub-categories/sub-categories.component';
import { AdminGuard } from './core/guards/admin.guard'; 
import { ManageUsersComponent } from './layout/manage-users/manage-users.component';
import { OrdersComponent } from './layout/orders/orders.component';
const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'cart', component: CartComponent },
  { path: 'products', component: ProductsListComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'categories/:id/sub', component: SubCategoryComponent },
  { path: 'products/:subId', component: ProductsListComponent },
  
  { 
    path: 'admin/dashboard', 
    component: DashboardComponent,  
    canActivate: [AdminGuard], 
    children: [
      { path: 'orders', component: OrdersComponent },
      { path: 'manage-users', component: ManageUsersComponent }
    ]
  },
  
  { path: '**', redirectTo: 'home' } 
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }