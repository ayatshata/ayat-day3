import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="userForm" (ngSubmit)="submit()" class="max-w-lg mx-auto p-4 border rounded">
      <div>
        <label>First Name</label>
        <input formControlName="firstName" class="border p-2 w-full"/>
        <div *ngIf="userForm.get('firstName')?.invalid && userForm.get('firstName')?.touched" class="text-red-500">
          First name is required (5-10 chars)
        </div>
      </div>

      <div class="mt-2">
        <label>Last Name</label>
        <input formControlName="lastName" class="border p-2 w-full"/>
        <div *ngIf="userForm.get('lastName')?.invalid && userForm.get('lastName')?.touched" class="text-red-500">
          Last name is required
        </div>
      </div>

      <div class="mt-2">
        <label>Email</label>
        <input formControlName="email" class="border p-2 w-full"/>
        <div *ngIf="userForm.get('email')?.invalid && userForm.get('email')?.touched" class="text-red-500">
          Valid email is required
        </div>
      </div>

      <div class="mt-2">
        <label>Image URL</label>
        <input formControlName="imageUrl" class="border p-2 w-full"/>
        <div *ngIf="userForm.get('imageUrl')?.invalid && userForm.get('imageUrl')?.touched" class="text-red-500">
          Image URL is required
        </div>
      </div>

      <button type="submit" [disabled]="userForm.invalid" class="mt-4 bg-green-500 text-white px-4 py-2 rounded">
        Save User
      </button>
    </form>

    <div class="mt-6 max-w-lg mx-auto">
      <h2 class="font-bold mb-2">Saved Users</h2>
      <table class="border w-full">
        <tr>
          <th class="border px-2">First Name</th>
          <th class="border px-2">Last Name</th>
          <th class="border px-2">Email</th>
          <th class="border px-2">Image</th>
        </tr>
        <tr *ngFor="let u of users">
          <td class="border px-2">{{ u.firstName }}</td>
          <td class="border px-2">{{ u.lastName }}</td>
          <td class="border px-2">{{ u.email }}</td>
          <td class="border px-2"><img [src]="u.imageUrl" class="w-16 h-16 object-cover"/></td>
        </tr>
      </table>
    </div>
  `
})
export class AddUserComponent {
  users: any[] = [];

  userForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(5), Validators.maxLength(10)]),
    lastName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    imageUrl: new FormControl('', Validators.required)
  });

  submit() {
    if (this.userForm.invalid) return;
    this.users.push(this.userForm.value);
    this.userForm.reset();
  }
}
