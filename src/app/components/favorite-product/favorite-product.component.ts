import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoriteService } from '../../services/favorite.service';

@Component({
  selector: 'app-favorite-product',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2 class="text-lg font-semibold mb-2">❤️ Favorites</h2>
    <div *ngFor="let item of fav()">
      <div class="flex justify-between border-b py-1">
        <p>{{ item.title }}</p>
        <button (click)="remove(item.id)" class="text-red-500">Remove</button>
      </div>
    </div>
  `
})
export class FavoriteProductComponent {
  private favService = inject(FavoriteService);
  fav = this.favService.getFavorites();

  remove(id: number) {
    this.favService.removeFromFavorite(id);
  }
}
