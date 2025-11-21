import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  thumbnail?: string;
  rating?: number;
  stock?: number;
  brand?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'https://dummyjson.com/products?limit=10&skip=20';

  async fetchProducts(): Promise<Product[]> {
    const res = await fetch(this.apiUrl);
    const data = await res.json();
    return data.products || [];
  }

  async fetchProductById(id: number): Promise<Product | null> {
    const products = await this.fetchProducts();
    return products.find(p => p.id === id) || null;
  }
}
