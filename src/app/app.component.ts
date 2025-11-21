import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CartService } from './services/cart.service';
import { FavoriteService } from './services/favorite.service';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ProductCardComponent, RouterLink],
  template: `
  <nav class="p-4 bg-gray-100 flex gap-4 mb-6">
      <a routerLink="/products" class="text-blue-500">Products</a>
      <a routerLink="/add-user" class="text-green-500">Add User</a>
      <a routerLink="/login" class="text-purple-500">Login</a>
    </nav>

    <div class="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
    
      <div class="md:col-span-2">
        <router-outlet></router-outlet>
      </div>

   
      <div class="space-y-6">
  
        <div class="border p-4 rounded shadow">
          <h2 class="font-bold text-lg mb-2">🛒 Cart</h2>
          <div *ngFor="let item of cartItems(); let i = index" class="flex justify-between py-1 border-b">
            <p>{{ item.title }}</p>
            <button (click)="removeCart(item.id)" class="text-red-500">Remove</button>
          </div>
        </div>

  
        <div class="border p-4 rounded shadow">
          <h2 class="font-bold text-lg mb-2">❤ Favorites</h2>
          <div *ngFor="let item of favItems(); let i = index" class="flex justify-between py-1 border-b">
            <p>{{ item.title }}</p>
            <button (click)="removeFavorite(item.id)" class="text-red-500">Remove</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AppComponent {
  cartService = inject(CartService);
  favoriteService = inject(FavoriteService);

  cartItems = this.cartService.getCart();
  favItems = this.favoriteService.getFavorites();

  removeCart(id?: number) {
    if (id != null) this.cartService.removeFromCart(id);
  }

  removeFavorite(id?: number) {
    if (id != null) this.favoriteService.removeFromFavorite(id);
  }
}
