import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ToastService { 
  private toastSubject = new BehaviorSubject<{ message: string, type: 'success' | 'error' } | null>(null);
  
  toast$ = this.toastSubject.asObservable();

  constructor() {}

  show(message: string, type: 'success' | 'error' = 'success') {
    this.toastSubject.next({ message, type });
    
    setTimeout(() => {
      this.toastSubject.next(null);
    }, 3000);
  }
}