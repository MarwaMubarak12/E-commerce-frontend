import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  authForm!: FormGroup;
  isLoginMode = true;
  private apiUrl = 'http://localhost:3000/api/v1/auth';

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private http: HttpClient,
    private toast: ToastService
  ) {}

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.authForm = this.fb.group({
      username: ['', this.isLoginMode ? [] : [Validators.required]], 
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.authForm.reset();
    const userControl = this.authForm.get('username');
    if (!this.isLoginMode) {
      userControl?.setValidators([Validators.required]);
    } else {
      userControl?.clearValidators();
    }
    userControl?.updateValueAndValidity();
  }

  onSubmit() {
    if (this.authForm.invalid) {
      this.authForm.markAllAsTouched();
      this.toast.show("Please fill all fields correctly", "error");
      return;
    }

    const authData = { ...this.authForm.value };
    if (this.isLoginMode) delete authData.username;

    const endpoint = this.isLoginMode ? 'login' : 'register';

    this.http.post(`${this.apiUrl}/${endpoint}`, authData).subscribe({
      next: (res: any) => {
        if (this.isLoginMode) {
          const userData = res.user || res.data;
          localStorage.setItem('token', res.token);
          localStorage.setItem('role', userData.role);
          localStorage.setItem('userData', JSON.stringify(userData));
          
          window.dispatchEvent(new Event('loginStatusChanged'));
          this.toast.show(`Welcome to MODU Style!`, "success");

          setTimeout(() => {
            if (userData.role === 'admin' || userData.role === 'superAdmin') {
              this.router.navigate(['/admin/dashboard']);
            } else {
              this.router.navigate(['/home']);
            }
          }, 1500);
        } else {
          this.toast.show("Registration successful! Now login.", "success");
          this.toggleMode();
        }
      },
      error: (err) => this.toast.show(err.error?.message || "Error occurred", "error")
    });
  }
}
