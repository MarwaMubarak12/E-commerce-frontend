import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate { 
  constructor(private router: Router) {}

  canActivate(): boolean {
    const userData = localStorage.getItem('userData');
    
    if (userData) {
      const user = JSON.parse(userData);
      if (user.role === 'admin' || user.role === 'superAdmin') {
        return true;
      }
    }

    alert('Access Denied: Admins only!');
    this.router.navigate(['/home']);
    return false;
  }
}