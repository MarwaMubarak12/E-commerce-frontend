import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-manage-users',
  templateUrl: './manage-users.component.html',
  styleUrls: ['./manage-users.component.css']
})
export class ManageUsersComponent implements OnInit {
  users: any[] = [];
  loading: boolean = false;
  
  
  private apiUrl = 'http://localhost:3000/api/v1/users';

  constructor(private http: HttpClient, private toast: ToastService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.http.get(this.apiUrl).subscribe({
      next: (res: any) => {
        this.users = res.data || res; 
        this.loading = false;
      },
      error: (err) => {
        this.toast.show("Failed to load users", "error");
        this.loading = false;
      }
    });
  }

  toggleRole(user: any) {
    const newRole = user.role === 'user' ? 'admin' : 'user';
    
    this.http.patch(`${this.apiUrl}/update-role/${user._id}`, { role: newRole }).subscribe({
      next: () => {
        this.toast.show(`Role updated to ${newRole} for ${user.username || user.name}`, "success");
        this.loadUsers(); 
      },
      error: (err) => {
        console.error('Update Error:', err);
        this.toast.show(err.error?.message || "Action denied", "error");
      }
    });
  }

  deleteUser(userId: string) {
    if (confirm("Are you sure you want to delete this user?")) {
      this.http.delete(`${userId}`).subscribe({ 
        next: () => {
          this.toast.show("User deleted successfully", "success");
          this.loadUsers();
        },
        error: (err) => this.toast.show("Error deleting user", "error")
      });
    }
  }
}