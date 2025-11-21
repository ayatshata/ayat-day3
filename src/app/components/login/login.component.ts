import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  template: `
    <form #loginForm="ngForm" (ngSubmit)="onSubmit(loginForm)" class="max-w-sm mx-auto mt-10 p-4 border rounded">
      <div>
        <label>Username</label>
        <input name="username" [(ngModel)]="username" required class="border p-2 w-full"/>
        <div *ngIf="loginForm.submitted && !username" class="text-red-500">Username is required</div>
      </div>

      <div class="mt-4">
        <label>Password</label>
        <input type="password" name="password" [(ngModel)]="password" required class="border p-2 w-full"/>
        <div *ngIf="loginForm.submitted && !password" class="text-red-500">Password is required</div>
      </div>

      <div *ngIf="errorMessage" class="text-red-500 mt-2">{{ errorMessage }}</div>

      <button type="submit" [disabled]="loginForm.invalid" class="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
        Login
      </button>
    </form>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router, private http: HttpClient) {}

  async onSubmit(form: any) {
    if (form.invalid) return;

    try {
      const users: any = await this.http.get('https://dummyjson.com/users').toPromise();
      const found = users.users.find(
        (u: any) => u.username === this.username && u.password === this.password
      );

      if (found) {
        localStorage.setItem('auth', JSON.stringify({ auth: true }));
        this.router.navigate(['/products']);
      } else {
        this.errorMessage = 'Invalid username or password';
      }
    } catch (err) {
      this.errorMessage = 'Error checking login';
    }
  }
}
