import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../services/product.service';

@Pipe({ name: 'search', standalone: true })
export class SearchPipe implements PipeTransform {
  transform(items: Product[], searchText: string, keys: Array<keyof Product>): Product[] {
    if (!searchText) return items;
    const lower = searchText.toLowerCase();
    return items.filter(item =>
      keys.some(key => (item[key] ?? '').toString().toLowerCase().includes(lower))
    );
  }
}
