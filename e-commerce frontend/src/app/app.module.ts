import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './layout/home/home.component';
import { CategoriesComponent } from './layout/categories/categories.component';
import { SubCategoryComponent } from './layout/sub-categories/sub-categories.component';
import { ProductsListComponent } from './layout/products-list/products-list.component';
import { ProductsComponent } from './layout/products/products.component'; 
import { LoginComponent } from './layout/login/login.component';
import { ProfileComponent } from './layout/profile/profile.component';
import { HeaderComponent } from './layout/shared/header/header.component';
import { FooterComponent } from './layout/shared/footer/footer.component'; 
import { DashboardComponent } from './layout/dashboard/dashboard.component';
import { CartComponent } from './layout/cart/cart.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { ManageUsersComponent } from './layout/manage-users/manage-users.component';
import { OrdersComponent } from './layout/orders/orders.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    CategoriesComponent,
    SubCategoryComponent,
    ProductsListComponent,
    ProductsComponent,
    LoginComponent,
    ProfileComponent,
    HeaderComponent,
    FooterComponent,
    DashboardComponent,
    CartComponent,
    ManageUsersComponent,
    OrdersComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule,
    CommonModule
  ],
  providers: [{
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }],
  bootstrap: [AppComponent]
})
export class AppModule { }