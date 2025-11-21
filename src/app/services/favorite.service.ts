import { Injectable, signal } from '@angular/core';
import { Product } from './product.service';

@Injectable({ providedIn: 'root' })
export class FavoriteService {
  private _favorites = signal<Product[]>([]);
  getFavorites() { return this._favorites; }
  addToFavorite(p: Product) { this._favorites.update(f => [...f, p]); }
  removeFromFavorite(id: number) { this._favorites.update(f => f.filter(p => p.id !== id)); }
}
