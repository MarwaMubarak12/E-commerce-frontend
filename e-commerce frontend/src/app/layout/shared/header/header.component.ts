import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  cartCount: number = 0;
  isLoggedIn: boolean = false;
  role: string | null = '';
  userData: any = null;

  constructor(public router: Router) {} 

  ngOnInit(): void {
    this.refreshStatus();
    
    window.addEventListener('loginStatusChanged', () => {
      this.refreshStatus();
    });

    window.addEventListener('cartUpdated', () => {
      this.updateCartCount();
    });

    this.updateCartCount();
  }

  refreshStatus() {
    const token = localStorage.getItem('token');
    this.isLoggedIn = !!token;
    this.role = localStorage.getItem('role');
    const storedUser = localStorage.getItem('userData');
    this.userData = storedUser ? JSON.parse(storedUser) : null;
  }

  updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    this.cartCount = cart.reduce((acc: number, item: any) => acc + (item.quantity || 1), 0);
  }

  goToCart() {
    this.router.navigate(['/cart']); 
  }

  goToDashboard() {
    this.router.navigate(['/admin/dashboard']);
  }

  scrollToFooter(event: Event) {
    event.preventDefault();
    const footer = document.getElementById('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  logout() {
    localStorage.clear();
    this.refreshStatus();
    this.router.navigate(['/home']);
    window.dispatchEvent(new Event('loginStatusChanged'));
  }
}