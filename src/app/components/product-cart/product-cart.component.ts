import { Component, Input, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Product } from '../../services/product.service';
import { SliceDescriptionPipe } from '../../pipes/slice-description.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, SliceDescriptionPipe],
  template: `
    <div class="border p-4 rounded-lg hover:shadow-md transition-all">
      <img [src]="product().images?.[0] || 'assets/placeholder.jpg'" [alt]="product().title" class="w-full h-48 object-cover rounded-lg"/>
      <h3 class="text-lg font-semibold mt-2 text-blue-600">{{ product().title }}</h3>
      <p class="text-sm text-gray-600">{{ product().description | sliceDescription:30 }}</p>
      <p class="text-sm text-gray-500">Category: {{ product().category }}</p>
      <p class="font-bold mt-1">{{ product().price | currency:'USD' }}</p>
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
}
