import { Component, Input, signal } from '@angular/core';
import { Product } from '../../services/product.service';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { SliceDescriptionPipe } from '../../pipes/slice-description.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, SliceDescriptionPipe],
  template: `
    <div class="border p-4 rounded hover:shadow-md transition-all">
      <img [src]="product().images?.[0] || 'assets/placeholder.jpg'" [alt]="product().title" class="w-full h-48 object-cover rounded"/>
      <h3 class="text-lg font-semibold mt-2">{{ product().title }}</h3>
      <p>{{ product().description | sliceDescription:30 }}</p>
      <p class="font-bold">{{ product().price | currency:'USD' }}</p>

      <div class="flex gap-2 mt-2">
        <button (click)="toggleCart()" class="bg-green-500 text-white px-3 py-1 rounded">
          {{ inCart() ? 'Remove from Cart' : 'Add to Cart' }}
        </button>
        <button (click)="toggleFavorite()" class="bg-red-500 text-white px-3 py-1 rounded">
          {{ favorite() ? '♥' : '♡' }}
        </button>
      </div>
    </div>
  `
})
export class ProductCardComponent {
  @Input() product = signal<Product>({
    id: 0,
    title: 'Loading...',
    description: '',
    price: 0,
    category: '',
    images: []
  });

  inCart = signal(false);
  favorite = signal(false);

  toggleCart() { this.inCart.set(!this.inCart()); }
  toggleFavorite() { this.favorite.set(!this.favorite()); }
}
