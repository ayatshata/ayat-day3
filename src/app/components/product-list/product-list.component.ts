import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card.component';
import { SearchPipe } from '../../pipes/search.pipe';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, SearchPipe],
  template: `
    <input
      type="text"
      [value]="search()"
      (input)="onSearch($event)"
      placeholder="Search..."
      class="border p-2 w-full mb-4"
    />

    <div *ngIf="!productSignals().length" class="text-center py-8">
      Loading products...
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <app-product-card
        *ngFor="let pSignal of productSignals()"
        [product]="pSignal"
      ></app-product-card>
    </div>
  `
})
export class ProductListComponent implements OnInit {
  private service = inject(ProductService);

  products = signal<Product[]>([]);
  search = signal('');

  filteredProducts = computed(() => {
    const keys: Array<keyof Product> = ['title', 'description', 'category'];
    return this.products().filter(p =>
      keys.some(key => ((p[key] ?? '') as string).toLowerCase().includes(this.search().toLowerCase()))
    );
  });

  productSignals = computed(() =>
    this.filteredProducts().map(p => signal(p))
  );

  async ngOnInit() {
    const prods = await this.service.fetchProducts();
    this.products.set(prods);
  }

  onSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.search.set(target.value);
  }
}
