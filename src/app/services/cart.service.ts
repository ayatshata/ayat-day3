import { Injectable, signal } from '@angular/core';
import { Product } from './product.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _cart = signal<Product[]>([]);
  getCart() { return this._cart; }
  addToCart(p: Product) { this._cart.update(c => [...c, p]); }
  removeFromCart(id: number) { this._cart.update(c => c.filter(p => p.id !== id)); }
}
